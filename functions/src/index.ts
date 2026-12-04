/**
 * Cloud Function generateRpm dan generateModul: pembuat RPM dan modul siswa dengan AI, KHUSUS ADMIN.
 * - Hanya akun ber-custom-claim admin yang dapat memanggil (diperiksa di sini, bukan di klien).
 * - Kunci API Gemini (GEMINI_API_KEY) disimpan sebagai secret fungsi; tidak pernah sampai ke klien.
 * - Hasil disimpan ke rpmLibrary / modulLibrary dengan status "draf"; penerbitan tetap oleh admin.
 * - Dibatasi DAILY_LIMIT pembuatan per admin per hari (dibagi bersama oleh kedua fungsi).
 */
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { defineSecret } from "firebase-functions/params";
import { logger } from "firebase-functions";
import { HttpsError, onCall, type CallableRequest } from "firebase-functions/v2/https";
import { makeGeminiCallModel, normalizeThinking, type GeminiLikeClient } from "../../src/features/ai-shared/gemini";
import { DAILY_LIMIT, DEFAULT_MODEL, PROMPT_VERSION, REGION } from "../../src/features/rpm-ai/config";
import { buildLibraryPayload, generateRpmCore } from "../../src/features/rpm-ai/generate";
import { INSTRUKSI } from "../../src/features/rpm-ai/prompt";
import type { Deps } from "../../src/features/rpm-ai/types";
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

/** Kuota harian per admin (dihitung per percobaan karena biaya sudah timbul). Koleksi aiUsage tertutup bagi klien. */
async function takeQuota(uid: string) {
  const day = new Date().toISOString().slice(0, 10);
  const ref = db.doc(`aiUsage/${uid}_${day}`);
  await db.runTransaction(async (tx) => {
    const n = ((await tx.get(ref)).data()?.count as number | undefined) ?? 0;
    if (n >= DAILY_LIMIT) throw new HttpsError("resource-exhausted", `Batas ${DAILY_LIMIT} pembuatan per hari tercapai. Coba lagi besok.`);
    tx.set(ref, { uid, day, count: n + 1, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  });
}

/** Pemeriksaan di server (bukan di klien): harus masuk dan ber-claim admin. Mengembalikan uid. */
function requireAdmin(req: CallableRequest<unknown>): string {
  if (!req.auth) throw new HttpsError("unauthenticated", "Masuk terlebih dahulu.");
  if (req.auth.token.admin !== true) throw new HttpsError("permission-denied", "Fitur ini hanya untuk admin.");
  return req.auth.uid;
}

export const generateRpm = onCall(
  { region: REGION, secrets: [GEMINI_API_KEY], timeoutSeconds: 540, memory: "1GiB", maxInstances: 3 },
  async (req) => {
    const uid = requireAdmin(req);

    let input;
    try { input = validateGenInput(req.data); } catch (e) { throw new HttpsError("invalid-argument", e instanceof Error ? e.message : "Masukan tidak sah."); }

    await takeQuota(uid);
    const model = MODEL();
    let res;
    try {
      res = await generateRpmCore(input, { callModel: makeCallModel(model), system: SYSTEM });
    } catch (e) {
      logger.error("generateRpm gagal", { uid, error: e instanceof Error ? e.message : String(e) });
      throw new HttpsError("internal", `Penyusunan gagal: ${e instanceof Error ? e.message : "kesalahan tak dikenal"}`);
    }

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
    const uid = requireAdmin(req);

    let input;
    try { input = validateModulGenInput(req.data); } catch (e) { throw new HttpsError("invalid-argument", e instanceof Error ? e.message : "Masukan tidak sah."); }

    await takeQuota(uid);
    const model = MODEL();
    let res;
    try {
      res = await generateModulCore(input, { callModel: makeCallModel(model), system: SYSTEM_MODUL });
    } catch (e) {
      logger.error("generateModul gagal", { uid, error: e instanceof Error ? e.message : String(e) });
      throw new HttpsError("internal", `Penyusunan gagal: ${e instanceof Error ? e.message : "kesalahan tak dikenal"}`);
    }

    const built = buildModulLibraryPayload(res, { uid, model, promptVersion: MODUL_PROMPT_VERSION });
    const judul = built.judul.trim() || `${input.meta.mapelNama} kelas ${input.meta.grade}: ${input.tp.konten}`.slice(0, 200);
    const ref = await db.collection("modulLibrary").add({ ...built, judul, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    logger.info("generateModul selesai", { uid, id: ref.id, usage: res.usage, remaining: built.ai.remaining });
    return { id: ref.id, judul, remaining: built.ai.remaining, repaired: res.repaired, usage: res.usage };
  },
);
