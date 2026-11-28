/**
 * Pembuat modul siswa dengan AI (khusus admin). Murni: klien model disuntikkan, jadi alur teruji tanpa kunci API.
 * Alur: rencana unit -> tiap subunit paralel -> rakit -> penjaga kebijakan -> telaah (lintModul yang sama) -> satu perbaikan -> telaah ulang.
 * Hasil TIDAK PERNAH langsung terbit; audit mandiri pintu masuk selalu dibiarkan kosong (AI-1).
 */
import {
  DIMENSI_NAMA, emptyAktivitas, emptyModul, emptySoal, emptySubunit, lintModul, normalizeModul, toStoredModul, SOAL_LABEL,
  type Aktivitas, type ModulFields, type Soal, type SoalJenis, type Subunit, type Tingkat,
} from "../modul/model";
import type { Issue } from "../tp/model";
import type { Deps, ModelRes, Usage } from "../rpm-ai/types";
import { TOOLS } from "./schemas";
import { userRencana, userRepair, userSubunit } from "./prompt";
import type { ModulGenInput, ModulGenResult } from "./types";

const obj = (x: unknown): Record<string, unknown> => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
const str = (x: unknown) => (typeof x === "string" ? x : x == null ? "" : String(x));
const strs = (x: unknown) => (Array.isArray(x) ? x.map(str) : []);
const JENIS = new Set(Object.keys(SOAL_LABEL));
const AKT = new Set(["membaca", "menulis", "mengamati", "menyimak", "berdiskusi", "mencari-tahu", "berlatih", "berhitung", "berkarya"]);
const TINGKAT = new Set(["lower", "middle", "higher"]);

export function soalOf(x: unknown): Soal {
  const o = obj(x);
  const opsi = Array.isArray(o.opsi) ? (o.opsi as unknown[]).map(str).join("\n") : str(o.opsi);
  const poin = Math.round(Number(o.poin));
  return { ...emptySoal(JENIS.has(str(o.jenis)) ? (str(o.jenis) as SoalJenis) : "isian"), teks: str(o.teks), opsi, kunci: str(o.kunci), poin: Number.isFinite(poin) && poin > 0 ? poin : 0, tingkat: (TINGKAT.has(str(o.tingkat)) ? str(o.tingkat) : "") as Tingkat };
}
export function aktivitasOf(x: unknown): Aktivitas {
  const a = obj(x), d = Math.round(Number(a.durasi));
  return { ...emptyAktivitas(), kode: str(a.kode), jenis: (AKT.has(str(a.jenis)) ? str(a.jenis) : "") as Aktivitas["jenis"], judul: str(a.judul), durasi: Number.isFinite(d) && d > 0 ? d : 0, tujuan: str(a.tujuan), langkah: strs(a.langkah), tugas: str(a.tugas), interaktif: a.interaktif === true, padananCetak: str(a.padananCetak) };
}
export function subunitOf(x: unknown): Subunit {
  const o = obj(x), b = emptySubunit();
  const aktRaw = Array.isArray(o.aktivitas) ? o.aktivitas : o.aktivitas && typeof o.aktivitas === "object" ? [o.aktivitas] : [];
  return {
    ...b, judul: str(o.judul), orientasi: str(o.orientasi), jembatan: str(o.jembatan), pemantik: strs(o.pemantik), bacaan: strs(o.bacaan),
    aktivitas: aktRaw.length ? aktRaw.map(aktivitasOf) : [emptyAktivitas()],
    formatif: (Array.isArray(o.formatif) ? o.formatif : []).map(soalOf), refleksi: strs(o.refleksi), tugasRumah: str(o.tugasRumah), nilaiIslami: strs(o.nilaiIslami), pakWujud: str(o.pakWujud),
  };
}

/** Penjaga kebijakan: aturan yang bersumber dari masukan admin ditegakkan secara deterministik, tidak bergantung kepatuhan model. */
export function enforcePolicy(m: ModulFields, i: ModulGenInput): ModulFields {
  const r = structuredClone(m);
  r.format = i.meta.format;
  r.elemenPak = i.elemenPak;
  r.jumlahTangga = i.tangga.length;
  r.pintuMasuk = { sederhana: false, toleran: false, kkoSama: false, fondasi: false }; // audit manusia
  r.subunit.forEach((s) => {
    if (!i.elemenPak.trim()) s.pakWujud = "";
    if (!i.meta.islami) s.nilaiIslami = [];
    if (i.meta.format === "cetak") s.aktivitas.forEach((a) => { a.interaktif = false; a.padananCetak = ""; });
  });
  // Halaman informasi guru disusun dari masukan, bukan dari model: CP salinan sumber, TP dari TP admin, materi dari judul subunit.
  const t = i.tp;
  r.halamanGuru = {
    cp: i.cp,
    tp: [{ kode: "TP-01", teks: `Peserta didik dapat ${t.kko.toLowerCase()} ${t.objek} tentang ${t.konten} yang dibuktikan dengan ${t.bukti}.`.replace(/\s+/g, " ").trim(), asesmen: t.caraAsesmen }],
    materi: [...r.subunit.map((s) => s.judul).filter((x) => x.trim()), ...(r.produk.jenis.trim() ? ["Projek"] : [])],
  };
  return r;
}

/** Menerapkan bagian unit dan subunit hasil model ke modul. */
export function applyParts(base: ModulFields, p: Record<string, unknown>): ModulFields {
  const r = structuredClone(base);
  if (typeof p.judul === "string" && p.judul.trim()) r.judul = p.judul;
  if (p.pengantar) r.pengantar = { ...r.pengantar, ...Object.fromEntries(Object.entries(obj(p.pengantar)).map(([k, v]) => [k, str(v)])) } as ModulFields["pengantar"];
  if (p.produk) {
    const o = obj(p.produk);
    r.produk = {
      jenis: o.jenis !== undefined ? str(o.jenis) : r.produk.jenis, deskripsi: o.deskripsi !== undefined ? str(o.deskripsi) : r.produk.deskripsi,
      mulaiSubunit: Number.isInteger(Number(o.mulaiSubunit)) && Number(o.mulaiSubunit) > 0 ? Number(o.mulaiSubunit) : r.produk.mulaiSubunit,
      rincian: Array.isArray(o.rincian) ? o.rincian.map((x) => ({ judul: str(obj(x).judul), isi: str(obj(x).isi) })) : r.produk.rincian,
    };
  }
  if (Array.isArray(p.dimensiFokus)) r.dimensiFokus = p.dimensiFokus.map((d) => ({ nama: str(obj(d).nama), wujud: str(obj(d).wujud) })).filter((d) => DIMENSI_NAMA.includes(d.nama));
  if (p.asesmenAwal) { const o = obj(p.asesmenAwal); r.asesmenAwal = { soal: Array.isArray(o.soal) ? o.soal.map(soalOf) : r.asesmenAwal.soal, motivasi: o.motivasi !== undefined ? str(o.motivasi) : r.asesmenAwal.motivasi }; }
  if (Array.isArray(p.asesmenAkhir)) r.asesmenAkhir = p.asesmenAkhir.map(soalOf);
  if (Array.isArray(p.refleksiAkhir)) r.refleksiAkhir = strs(p.refleksiAkhir);
  if (Array.isArray(p.glosarium)) r.glosarium = p.glosarium.map((g) => ({ istilah: str(obj(g).istilah), arti: str(obj(g).arti) }));
  if (Array.isArray(p.subunit)) for (const sp of p.subunit) {
    const idx = Math.round(Number(obj(sp).index)) - 1;
    if (idx >= 0 && idx < r.subunit.length) r.subunit[idx] = subunitOf(sp);
  }
  return r;
}

export const repairable = (issues: Issue[]): Issue[] => issues.filter((x) => (x.level === "error" || x.level === "warn") && !(x.code === "MOD-05" && /^Konfirmasi/.test(x.message)));
export const lintForAi = (m: ModulFields, i: ModulGenInput) => lintModul(m, { islami: i.meta.islami }).filter((x) => x.level !== "info" && !(x.code === "MOD-05" && /^Konfirmasi/.test(x.message)));

function addUsage(u: Usage, res: ModelRes) {
  u.calls += 1;
  u.input += res.usage?.input ?? 0; u.output += res.usage?.output ?? 0; u.cacheRead += res.usage?.cacheRead ?? 0; u.cacheWrite += res.usage?.cacheWrite ?? 0;
}

export async function generateModulCore(input: ModulGenInput, deps: Deps): Promise<ModulGenResult> {
  const usage: Usage = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, calls: 0 };
  const call = async (tool: (typeof TOOLS)[keyof typeof TOOLS], user: string, maxTokens: number) => {
    const res = await deps.callModel({ system: deps.system, user, tool: { name: tool.name, description: tool.description, schema: tool.schema as Record<string, unknown> }, maxTokens });
    addUsage(usage, res);
    return obj(res.input);
  };
  const n = input.tangga.length;

  // Tahap 1 berjalan sendiri lebih dulu agar instruksi sistem tersimpan di cache sebelum panggilan paralel.
  const rencana = await call(TOOLS.rencana, userRencana(input), 8000);
  const subs = await Promise.all(Array.from({ length: n }, (_, k) => call(TOOLS.subunit, userSubunit(input, rencana, k), 8000)));

  const base = emptyModul();
  Object.assign(base, { mapelId: input.meta.mapelId, grade: input.meta.grade, semester: input.meta.semester, judul: input.meta.judulUnit });
  base.subunit = subs.map(subunitOf);
  let modul = enforcePolicy(applyParts(base, rencana), input);

  let issues = lintForAi(modul, input);
  let repaired = false;
  const todo = repairable(issues);
  if (todo.length) {
    const patch = await call(TOOLS.patch, userRepair(input, modul, todo), 12000);
    modul = enforcePolicy(applyParts(modul, patch), input);
    issues = lintForAi(modul, input);
    repaired = true;
  }
  return { modul: normalizeModul(modul), issues, repaired, usage };
}

/** Dokumen pustaka dari hasil AI: SELALU berstatus draf, tanpa tautan TP; metadata asal-usul disertakan. */
export function buildModulLibraryPayload(res: ModulGenResult, meta: { uid: string; model: string; promptVersion: string }) {
  return {
    ...toStoredModul({ ...res.modul, tpId: "" }),
    status: "draf" as const,
    createdBy: meta.uid,
    ai: { model: meta.model, promptVersion: meta.promptVersion, repaired: res.repaired, remaining: res.issues.map((x) => x.code), usage: res.usage },
  };
}
