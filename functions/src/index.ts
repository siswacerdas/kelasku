/**
 * Cloud Function generateRpm dan generateModul (pembuat RPM dan modul siswa dengan AI) serta setAiAccess (admin mengatur siapa boleh memakai AI).
 * - Akses diputuskan di sini, bukan di klien (src/features/ai-access/policy.ts): pemilik, atau akun yang diberi akses oleh admin.
 *   Untuk saat ini hasil disimpan ke pustaka bersama, jadi penyusunan juga mensyaratkan custom claim admin.
 * - Kunci API Gemini (GEMINI_API_KEY) disimpan sebagai secret fungsi; tidak pernah sampai ke klien.
 * - Hasil disimpan ke rpmLibrary / modulLibrary dengan status "draf"; penerbitan tetap oleh admin.
 * - Dibatasi per akun: batas harian dan bulanan (hari kalender WIB), dibagi bersama oleh kedua fungsi pembuat.
 */
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { defineSecret } from "firebase-functions/params";
import { logger } from "firebase-functions";
import { HttpsError, onCall, type CallableRequest } from "firebase-functions/v2/https";
import { checkQuota, parseOwnerEmails, periodKeys, resolveEntitlement, validateAccessInput, type AiFeature } from "../../src/features/ai-access/policy";
import { makeGeminiCallModel, normalizeThinking, type GeminiLikeClient } from "../../src/features/ai-shared/gemini";
import { DEFAULT_MODEL, PROMPT_VERSION, REGION } from "../../src/features/rpm-ai/config";
import { buildLibraryPayload, generateRpmCore } from "../../src/features/rpm-ai/generate";
import { INSTRUKSI } from "../../src/features/rpm-ai/prompt";
import type { Deps, Usage } from "../../src/features/rpm-ai/types";
import { validateGenInput } from "../../src/features/rpm-ai/validate";
import { PROMPT_VERSION as MODUL_PROMPT_VERSION } from "../../src/features/modul-ai/config";
import { buildModulLibraryPayload, generateModulCore } from "../../src/features/modul-ai/generate";
import { INSTRUKSI_MODUL } from "../../src/features/modul-ai/prompt";
import { validateModulGenInput } from "../../src/features/modul-ai/validate";
import bukuRpm from "../prompts/buku-saku-rpm-v3.md";
import bukuScaffolding from "../prompts/buku-saku-scaffolding-sd-v2.md";
import bukuCpAtpTp from "../prompts/buku-saku-cp-atp-tp-v1.1.md";
import bukuModul from "../prompts/buku-saku-modul-v5.md";

initializeApp();
const db = getFirestore();
const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");
// Opsional lewat functions/.env: GEMINI_MODEL dan GEMINI_THINKING (low | medium | high). Tanpa defineString agar deploy tidak menanyakannya.
const MODEL = () => process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
const THINKING = () => ({ low: ThinkingLevel.LOW, medium: ThinkingLevel.MEDIUM, high: ThinkingLevel.HIGH })[normalizeThinking(process.env.GEMINI_THINKING)];

const SYSTEM: Deps["system"] = [
  { text: INSTRUKSI },
  // Blok besar yang stabil: di-cache agar panggilan berikutnya jauh lebih murah dan cepat.
  { text: `# BUKU SAKU RPM v3\n\n${bukuRpm}\n\n# BUKU SAKU SCAFFOLDING SD v2\n\n${bukuScaffolding}\n\n# BUKU SAKU CP-ATP-TP v1.1\n\n${bukuCpAtpTp}`, cache: true },
];

// Modul siswa memakai Buku Saku Modul v5 dan Scaffolding v2 saja (tanpa RPM dan CP-ATP-TP) agar instruksi sistem lebih ringkas.
const SYSTEM_MODUL: Deps["system"] = [
  { text: INSTRUKSI_MODUL },
  { text: `# BUKU SAKU MODUL AJAR MANDIRI v5\n\n${bukuModul}\n\n# BUKU SAKU SCAFFOLDING SD v2\n\n${bukuScaffolding}`, cache: true },
];

/** Satu-satunya tempat klien Gemini dibuat; logika pemanggilan, ulang, dan pembacaan keluaran ada di src/features/ai-shared/gemini.ts (teruji). */
const makeCallModel = (model: string): Deps["callModel"] =>
  makeGeminiCallModel(new GoogleGenAI({ apiKey: GEMINI_API_KEY.value() }) as unknown as GeminiLikeClient, model, THINKING());

// Daftar pemilik: bawaan di kode; dapat diganti lewat AI_OWNER_EMAILS (dipisah koma) di functions/.env.
const OWNER_EMAILS = () => parseOwnerEmails(process.env.AI_OWNER_EMAILS);

/** Pemeriksaan di server (bukan di klien): harus masuk dan ber-claim admin. Mengembalikan uid. */
function requireAdmin(req: CallableRequest<unknown>): string {
  if (!req.auth) throw new HttpsError("unauthenticated", "Masuk terlebih dahulu.");
  if (req.auth.token.admin !== true) throw new HttpsError("permission-denied", "Fitur ini hanya untuk admin.");
  return req.auth.uid;
}

/** Memutuskan boleh atau tidaknya pemanggil memakai fitur AI tertentu, beserta batasnya. Aturan ada di ai-access/policy.ts. */
async function requireAiAccess(req: CallableRequest<unknown>, feature: AiFeature) {
  if (!req.auth) throw new HttpsError("unauthenticated", "Masuk terlebih dahulu.");
  const { uid, token } = req.auth;
  const snap = await db.doc(`aiAccess/${uid}`).get();
  const d = resolveEntitlement({ email: token.email, emailVerified: token.email_verified === true, admin: token.admin === true, ownerEmails: OWNER_EMAILS(), access: snap.exists ? snap.data() : null, feature });
  if (!d.ok) {
    logger.warn("akses AI ditolak", { uid, feature, code: d.code });
    throw new HttpsError(d.code, d.message);
  }
  return { uid, dailyLimit: d.dailyLimit, monthlyLimit: d.monthlyLimit };
}

/** Kuota per akun, harian dan bulanan (dihitung per percobaan karena biaya sudah timbul). aiUsage tertutup bagi klien. */
async function takeQuota(a: { uid: string; dailyLimit: number; monthlyLimit: number }, feature: AiFeature): Promise<string> {
  const { day, month } = periodKeys(new Date());
  const dRef = db.doc(`aiUsage/${a.uid}_${day}`);
  const mRef = db.doc(`aiUsage/${a.uid}_${month}`);
  await db.runTransaction(async (tx) => {
    const [d, m] = await Promise.all([tx.get(dRef), tx.get(mRef)]);
    const nd = (d.data()?.count as number | undefined) ?? 0;
    const nm = (m.data()?.count as number | undefined) ?? 0;
    const msg = checkQuota(nd, nm, a.dailyLimit, a.monthlyLimit);
    if (msg) throw new HttpsError("resource-exhausted", msg);
    tx.set(dRef, { uid: a.uid, kind: "day", period: day, count: nd + 1, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    tx.set(mRef, { uid: a.uid, kind: "month", period: month, count: nm + 1, [`n_${feature}`]: FieldValue.increment(1), updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  });
  return month;
}

/** Mencatat token ke dokumen bulanan untuk pemantauan biaya. Kegagalan pencatatan tidak boleh menggagalkan hasil yang sudah jadi. */
async function recordUsage(uid: string, month: string, usage: Usage) {
  try {
    await db.doc(`aiUsage/${uid}_${month}`).set({ tokensIn: FieldValue.increment(usage.input + usage.cacheRead), tokensOut: FieldValue.increment(usage.output) }, { merge: true });
  } catch (e) {
    logger.warn("pencatatan token gagal", { uid, error: e instanceof Error ? e.message : String(e) });
  }
}

export const generateRpm = onCall(
  { region: REGION, secrets: [GEMINI_API_KEY], timeoutSeconds: 540, memory: "1GiB", maxInstances: 3 },
  async (req) => {
    const access = await requireAiAccess(req, "rpm");
    const uid = access.uid;

    let input;
    try { input = validateGenInput(req.data); } catch (e) { throw new HttpsError("invalid-argument", e instanceof Error ? e.message : "Masukan tidak sah."); }

    const month = await takeQuota(access, "rpm");
    const model = MODEL();
    let res;
    try {
      res = await generateRpmCore(input, { callModel: makeCallModel(model), system: SYSTEM });
    } catch (e) {
      logger.error("generateRpm gagal", { uid, error: e instanceof Error ? e.message : String(e) });
      throw new HttpsError("internal", `Penyusunan gagal: ${e instanceof Error ? e.message : "kesalahan tak dikenal"}`);
    }

    await recordUsage(uid, month, res.usage);
    const judul = `${input.meta.mapelNama} kelas ${input.meta.grade}: ${input.meta.topik} (pertemuan ${input.meta.pertemuanKe}/${input.meta.dariPertemuan})`;
    const payload = buildLibraryPayload(res, { judul, uid, model, promptVersion: PROMPT_VERSION });
    const ref = await db.collection("rpmLibrary").add({ ...payload, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    logger.info("generateRpm selesai", { uid, id: ref.id, usage: res.usage, remaining: payload.ai.remaining });
    return { id: ref.id, judul, remaining: payload.ai.remaining, repaired: res.repaired, adjustedTime: res.adjustedTime, usage: res.usage };
  },
);

export const generateModul = onCall(
  { region: REGION, secrets: [GEMINI_API_KEY], timeoutSeconds: 540, memory: "1GiB", maxInstances: 3 },
  async (req) => {
    const access = await requireAiAccess(req, "modul");
    const uid = access.uid;

    let input;
    try { input = validateModulGenInput(req.data); } catch (e) { throw new HttpsError("invalid-argument", e instanceof Error ? e.message : "Masukan tidak sah."); }

    const month = await takeQuota(access, "modul");
    const model = MODEL();
    let res;
    try {
      res = await generateModulCore(input, { callModel: makeCallModel(model), system: SYSTEM_MODUL });
    } catch (e) {
      logger.error("generateModul gagal", { uid, error: e instanceof Error ? e.message : String(e) });
      throw new HttpsError("internal", `Penyusunan gagal: ${e instanceof Error ? e.message : "kesalahan tak dikenal"}`);
    }

    await recordUsage(uid, month, res.usage);
    const built = buildModulLibraryPayload(res, { uid, model, promptVersion: MODUL_PROMPT_VERSION });
    const judul = built.judul.trim() || `${input.meta.mapelNama} kelas ${input.meta.grade}: ${input.tp.konten}`.slice(0, 200);
    const ref = await db.collection("modulLibrary").add({ ...built, judul, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    logger.info("generateModul selesai", { uid, id: ref.id, usage: res.usage, remaining: built.ai.remaining });
    return { id: ref.id, judul, remaining: built.ai.remaining, repaired: res.repaired, usage: res.usage };
  },
);

/** Admin memberi, mengubah, atau mencabut akses AI sebuah akun (dicari lewat surel Google yang pernah masuk). Klien tidak dapat menulis aiAccess. */
export const setAiAccess = onCall(
  { region: REGION, timeoutSeconds: 60, memory: "256MiB", maxInstances: 2 },
  async (req) => {
    const adminUid = requireAdmin(req);

    let input;
    try { input = validateAccessInput(req.data, OWNER_EMAILS()); } catch (e) { throw new HttpsError("invalid-argument", e instanceof Error ? e.message : "Masukan tidak sah."); }

    let user;
    try {
      user = await getAuth().getUserByEmail(input.email);
    } catch (e) {
      if ((e as { code?: string })?.code === "auth/user-not-found") throw new HttpsError("not-found", "Belum ada pengguna dengan surel itu. Minta ia masuk ke Kelasku sekali dengan Google, lalu ulangi.");
      logger.error("setAiAccess: pencarian pengguna gagal", { adminUid, error: e instanceof Error ? e.message : String(e) });
      throw new HttpsError("internal", `Pencarian pengguna gagal: ${e instanceof Error ? e.message : "kesalahan tak dikenal"}`);
    }

    const ref = db.doc(`aiAccess/${user.uid}`);
    if (input.hapus) {
      await ref.delete();
      logger.info("setAiAccess: dicabut", { adminUid, uid: user.uid });
      return { uid: user.uid, email: input.email, hapus: true };
    }
    const exists = (await ref.get()).exists;
    await ref.set({
      email: (user.email ?? input.email).toLowerCase(), nama: user.displayName ?? "", enabled: input.enabled, dailyLimit: input.dailyLimit, monthlyLimit: input.monthlyLimit,
      fitur: input.fitur, catatan: input.catatan, updatedBy: adminUid, updatedAt: FieldValue.serverTimestamp(), ...(exists ? {} : { createdAt: FieldValue.serverTimestamp() }),
    }, { merge: true });
    logger.info("setAiAccess: disimpan", { adminUid, uid: user.uid, enabled: input.enabled, fitur: input.fitur });
    return { uid: user.uid, email: input.email, hapus: false };
  },
);
