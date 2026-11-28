import type { Bantuan, Bobot, JenisAlt, Media, Skala } from "../scaffold/model";
import type { FormatModul } from "../modul/model";
import type { ModulGenInput, ModulTangga } from "./types";

export const MAKS_TANGGA = 8;

const fail = (m: string): never => { throw new Error(m); };
const str = (v: unknown, name: string, max: number, required = false): string => {
  if (v === undefined || v === null || v === "") { if (required) fail(`${name} wajib diisi`); return ""; }
  if (typeof v !== "string") fail(`${name} harus berupa teks`);
  const t = (v as string).trim();
  if (required && !t) fail(`${name} wajib diisi`);
  if (t.length > max) fail(`${name} terlalu panjang (maksimal ${max} karakter)`);
  return t;
};
const int = (v: unknown, name: string, min: number, max: number): number => {
  const n = Number(v);
  if (!Number.isInteger(n) || n < min || n > max) fail(`${name} harus bilangan bulat ${min} sampai ${max}`);
  return n;
};
const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T => (allowed as readonly string[]).includes(v as string) ? (v as T) : fallback;

const FORMAT: readonly FormatModul[] = ["cetak", "digital", "keduanya"];
const BOBOT: readonly Bobot[] = ["wajib", "ideal", "pengayaan"];
const BANTUAN: readonly Bantuan[] = ["", "penuh", "sedang", "sedikit", "tanpa"];
const SKALA: readonly Skala[] = ["", "individu", "kelompok-kecil", "kelompok-sedang", "kelas"];
const MEDIA: readonly Media[] = ["", "cetak", "benda", "lisan", "digital"];
const JENIS_ALT: readonly JenisAlt[] = ["bertahap-tunggal", "kontras-berpasangan", "lain"];

/** Memvalidasi masukan dari klien (tidak dipercaya, walau pemanggilnya admin). Melempar Error berpesan jelas. */
export function validateModulGenInput(raw: unknown): ModulGenInput {
  if (JSON.stringify(raw ?? null).length > 60000) fail("Masukan terlalu besar");
  const o = (raw ?? {}) as Record<string, any>;
  const m = (o.meta ?? {}) as Record<string, unknown>;
  const t = (o.tp ?? {}) as Record<string, unknown>;
  const a = (o.alternatif ?? {}) as Record<string, unknown>;
  const meta: ModulGenInput["meta"] = {
    mapelId: str(m.mapelId, "Mata pelajaran", 40, true), mapelNama: str(m.mapelNama, "Nama mata pelajaran", 80, true),
    grade: int(m.grade, "Kelas", 1, 6), semester: int(m.semester ?? 0, "Semester", 0, 2) as 0 | 1 | 2,
    judulUnit: str(m.judulUnit, "Judul unit", 200), format: pick(m.format, FORMAT, "cetak"), islami: m.islami === true,
  };
  const rawTangga: unknown[] = Array.isArray(o.tangga) ? o.tangga : [];
  if (rawTangga.length < 1) fail("Minimal satu tangga scaffolding diperlukan");
  if (rawTangga.length > MAKS_TANGGA) fail(`Jumlah tangga terlalu banyak (maksimal ${MAKS_TANGGA})`);
  const tangga: ModulTangga[] = rawTangga.map((x, k) => {
    const r = (x ?? {}) as Record<string, unknown>;
    return {
      kompetensi: str(r.kompetensi, `Kompetensi tangga ${k + 1}`, 600, true), materi: str(r.materi, `Materi tangga ${k + 1}`, 800), mengapa: str(r.mengapa, `Alasan tangga ${k + 1}`, 800), tandaBerhasil: str(r.tandaBerhasil, `Tanda berhasil tangga ${k + 1}`, 800),
      bobot: pick(r.bobot, BOBOT, "wajib"), bantuan: pick(r.bantuan, BANTUAN, ""), skala: pick(r.skala, SKALA, ""), media: pick(r.media, MEDIA, ""),
    };
  });
  const profil = (Array.isArray(o.profil) ? o.profil : []).slice(0, 10).map((p: Record<string, unknown>) => ({
    key: str(p.key, "Profil", 30, true), answer: (p.answer === "A" ? "A" : "B") as "A" | "B", source: (p.source === "guru" ? "guru" : "default") as "guru" | "default", decision: str(p.decision, "Keputusan profil", 400),
  }));
  let scaffold: Record<string, unknown> = {};
  if (o.scaffold !== undefined && o.scaffold !== null) {
    if (typeof o.scaffold !== "object" || Array.isArray(o.scaffold)) fail("Dasar scaffolding tidak sah");
    if (JSON.stringify(o.scaffold).length > 30000) fail("Dasar scaffolding terlalu besar");
    scaffold = o.scaffold as Record<string, unknown>;
  }
  return {
    meta,
    tp: { kko: str(t.kko, "KKO", 60, true), objek: str(t.objek, "Objek", 300), konten: str(t.konten, "Konten", 300), bukti: str(t.bukti, "Bukti", 300), caraAsesmen: str(t.caraAsesmen, "Cara asesmen", 1000), tidakDipakai: str(t.tidakDipakai, "Yang tidak dipakai", 600) },
    cp: str(o.cp, "CP", 4000), elemenPak: str(o.elemenPak, "Elemen PAK", 600), profil,
    alternatif: { nama: str(a.nama, "Nama alternatif", 120), jenis: pick(a.jenis, JENIS_ALT, "lain"), rasional: str(a.rasional, "Rasional alternatif", 800) },
    tangga, scaffold, arahan: str(o.arahan, "Arahan", 2000),
  };
}
