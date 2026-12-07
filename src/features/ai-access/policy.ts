/**
 * Kebijakan akses dan kuota AI. Murni (tanpa Firebase) agar teruji; dipakai Cloud Function (penegakan di server)
 * dan halaman admin Akses AI (tampilan). Klien TIDAK PERNAH menjadi penentu: semua keputusan diulang di fungsi.
 *
 * Aturan sekarang:
 *  - Pemilik (surel terverifikasi di daftar pemilik) selalu diizinkan, dengan batas pemilik.
 *  - Akun lain hanya jika admin memberi akses (dokumen aiAccess/{uid}) untuk fitur itu, dengan batas harian dan bulanan sendiri.
 *  - Hasil disimpan ke pustaka bersama, yang hanya dikelola admin; maka untuk saat ini penyusunan juga mensyaratkan peran admin.
 *    Akun premium non-admin baru dapat menyusun dokumen setelah tujuan simpan ke ruang kerja pribadi dibuka (tahap berikutnya).
 */
import { DAILY_LIMIT } from "../rpm-ai/config";

export const AI_FEATURES = ["rpm", "modul"] as const; // penyusun dokumen dengan AI ("materi" menyusul)
export type AiFeature = (typeof AI_FEATURES)[number];
/** Fitur LMS untuk guru Premium (belum dibangun; akses sudah dapat diberikan dan ditampilkan). */
export const LMS_FEATURES = ["tugas", "kuis"] as const;
export type LmsFeature = (typeof LMS_FEATURES)[number];
/** Semua fitur yang dapat diberikan admin lewat aiAccess/{uid}.fitur. Hanya AI_FEATURES yang diperiksa fungsi AI. */
export const AKSES_FEATURES = [...AI_FEATURES, ...LMS_FEATURES] as const;
export type AksesFitur = (typeof AKSES_FEATURES)[number];
export const FEATURE_LABEL: Record<AksesFitur, string> = { rpm: "RPM", modul: "Modul siswa", tugas: "Tugas", kuis: "Kuis" };

export const OWNER_EMAILS_DEFAULT = ["arif.azwar79@gmail.com"];
export const OWNER_LIMITS = { daily: DAILY_LIMIT, monthly: 300 };
export const GRANT_DEFAULTS = { daily: 3, monthly: 30 };
export const GRANT_MAX = { daily: 50, monthly: 1000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const norm = (s: unknown) => String(s ?? "").trim().toLowerCase();

/** Daftar pemilik dari AI_OWNER_EMAILS (dipisah koma) di functions/.env; kosong atau tidak sah berarti bawaan. */
export function parseOwnerEmails(env?: string): string[] {
  const list = (env ?? "").split(",").map(norm).filter((e) => EMAIL.test(e));
  return list.length ? list : OWNER_EMAILS_DEFAULT;
}

/** Kunci periode memakai hari kalender WIB (UTC+7), bukan UTC, agar "per hari" sesuai hari guru. */
export function periodKeys(now: Date): { day: string; month: string } {
  const wib = new Date(now.getTime() + 7 * 3600_000).toISOString();
  return { day: wib.slice(0, 10), month: wib.slice(0, 7) };
}

export type AccessLike = { enabled?: boolean; dailyLimit?: number; monthlyLimit?: number; fitur?: string[] } | null | undefined;
export type Entitlement =
  | { ok: true; via: "owner" | "granted"; dailyLimit: number; monthlyLimit: number }
  | { ok: false; code: "permission-denied" | "failed-precondition"; message: string };

const clamp = (v: unknown, def: number, max: number) => { const n = Number(v); return Number.isInteger(n) && n >= 1 ? Math.min(n, max) : def; };

export function resolveEntitlement(p: { email?: string | null; emailVerified?: boolean; admin: boolean; ownerEmails: string[]; access: AccessLike; feature: AiFeature }): Entitlement {
  const owner = p.emailVerified === true && p.ownerEmails.map(norm).includes(norm(p.email));
  const enabled = p.access?.enabled === true;
  const granted = enabled && (p.access?.fitur ?? []).includes(p.feature);
  if (!owner && !granted) {
    return { ok: false, code: "permission-denied", message: enabled ? "Akses AI akun Anda belum mencakup fitur ini. Hubungi admin." : "Akses AI belum diaktifkan untuk akun Anda. Hubungi admin." };
  }
  if (!p.admin) {
    return owner
      ? { ok: false, code: "permission-denied", message: "Peran admin belum aktif pada sesi ini. Keluar lalu masuk lagi." }
      : { ok: false, code: "failed-precondition", message: "Akses AI Anda sudah tercatat, tetapi penyusunan dokumen untuk akun non-admin belum dibuka. Fitur ini menyusul." };
  }
  return owner
    ? { ok: true, via: "owner", dailyLimit: OWNER_LIMITS.daily, monthlyLimit: OWNER_LIMITS.monthly }
    : { ok: true, via: "granted", dailyLimit: clamp(p.access?.dailyLimit, GRANT_DEFAULTS.daily, GRANT_MAX.daily), monthlyLimit: clamp(p.access?.monthlyLimit, GRANT_DEFAULTS.monthly, GRANT_MAX.monthly) };
}

/** Null bila masih ada jatah; selain itu pesan untuk pengguna. Batas bulanan diperiksa lebih dulu. */
export function checkQuota(day: number, month: number, dailyLimit: number, monthlyLimit: number): string | null {
  if (month >= monthlyLimit) return `Batas ${monthlyLimit} pembuatan per bulan tercapai. Hubungi admin untuk menambah.`;
  if (day >= dailyLimit) return `Batas ${dailyLimit} pembuatan per hari tercapai. Coba lagi besok.`;
  return null;
}

export type AccessInput = { email: string; hapus: boolean; enabled: boolean; dailyLimit: number; monthlyLimit: number; fitur: AksesFitur[]; catatan: string };

/** Memvalidasi masukan admin (tidak dipercaya, walau pemanggilnya admin). Melempar Error berpesan jelas. */
export function validateAccessInput(raw: unknown, ownerEmails: string[]): AccessInput {
  const o = (raw ?? {}) as Record<string, unknown>;
  const email = norm(o.email);
  if (!email || email.length > 200 || !EMAIL.test(email)) throw new Error("Surel pengguna tidak sah");
  if (ownerEmails.map(norm).includes(email)) throw new Error("Akun pemilik selalu diizinkan dan tidak perlu diatur");
  if (o.hapus === true) return { email, hapus: true, enabled: false, dailyLimit: 0, monthlyLimit: 0, fitur: [], catatan: "" };
  const int = (v: unknown, name: string, max: number) => {
    const n = Number(v);
    if (!Number.isInteger(n) || n < 1 || n > max) throw new Error(`${name} harus bilangan bulat 1 sampai ${max}`);
    return n;
  };
  const dailyLimit = int(o.dailyLimit, "Batas harian", GRANT_MAX.daily);
  const monthlyLimit = int(o.monthlyLimit, "Batas bulanan", GRANT_MAX.monthly);
  if (monthlyLimit < dailyLimit) throw new Error("Batas bulanan tidak boleh lebih kecil dari batas harian");
  const fitur = [...new Set((Array.isArray(o.fitur) ? o.fitur : []).filter((f): f is AksesFitur => (AKSES_FEATURES as readonly unknown[]).includes(f)))];
  if (!fitur.length) throw new Error("Pilih minimal satu fitur");
  const catatan = o.catatan === undefined || o.catatan === null ? "" : String(o.catatan).trim();
  if (catatan.length > 300) throw new Error("Catatan terlalu panjang (maksimal 300 karakter)");
  return { email, hapus: false, enabled: o.enabled !== false, dailyLimit, monthlyLimit, fitur, catatan };
}

/** Apakah dokumen akses memberi fitur ini (aktif dan fiturnya tercantum). Dipakai tampilan; penegakan tetap di server. */
export const punyaFitur = (access: AccessLike, fitur: AksesFitur): boolean => access?.enabled === true && (access.fitur ?? []).includes(fitur);
