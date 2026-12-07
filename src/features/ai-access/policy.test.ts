import { describe, expect, it } from "vitest";
import { AKSES_FEATURES, checkQuota, GRANT_DEFAULTS, GRANT_MAX, OWNER_EMAILS_DEFAULT, OWNER_LIMITS, parseOwnerEmails, periodKeys, punyaFitur, resolveEntitlement, validateAccessInput } from "./policy";

const owners = ["arif.azwar79@gmail.com"];
const base = { emailVerified: true, admin: true, ownerEmails: owners, access: null, feature: "modul" as const };

describe("akses AI (AI-5)", () => {
  it("pemilik terverifikasi diizinkan dengan batas pemilik; huruf besar surel tidak berpengaruh", () => {
    expect(resolveEntitlement({ ...base, email: "Arif.Azwar79@Gmail.com" })).toEqual({ ok: true, via: "owner", dailyLimit: OWNER_LIMITS.daily, monthlyLimit: OWNER_LIMITS.monthly });
  });
  it("surel pemilik yang belum terverifikasi ditolak (tidak dapat menyamar)", () => {
    const r = resolveEntitlement({ ...base, email: owners[0], emailVerified: false });
    expect(r.ok).toBe(false);
  });
  it("admin lain tanpa pemberian akses ditolak; sementara hanya pemilik", () => {
    const r = resolveEntitlement({ ...base, email: "admin.lain@sekolah.id" });
    expect(r).toMatchObject({ ok: false, code: "permission-denied" });
  });
  it("pemilik tanpa peran admin pada sesi ditolak dengan petunjuk masuk ulang", () => {
    expect(resolveEntitlement({ ...base, email: owners[0], admin: false })).toMatchObject({ ok: false, code: "permission-denied", message: expect.stringContaining("masuk lagi") });
  });
  it("pemberian akses: aktif, fitur sesuai, batas dari dokumen (dibatasi maksimum) atau bawaan", () => {
    const access = { enabled: true, fitur: ["modul"], dailyLimit: 5, monthlyLimit: 40 };
    expect(resolveEntitlement({ ...base, email: "guru@x.id", access })).toEqual({ ok: true, via: "granted", dailyLimit: 5, monthlyLimit: 40 });
    expect(resolveEntitlement({ ...base, email: "guru@x.id", access: { enabled: true, fitur: ["modul"], dailyLimit: 9999, monthlyLimit: 99999 } })).toMatchObject({ dailyLimit: GRANT_MAX.daily, monthlyLimit: GRANT_MAX.monthly });
    expect(resolveEntitlement({ ...base, email: "guru@x.id", access: { enabled: true, fitur: ["modul"] } })).toMatchObject({ dailyLimit: GRANT_DEFAULTS.daily, monthlyLimit: GRANT_DEFAULTS.monthly });
  });
  it("dinonaktifkan atau fitur tidak termasuk: ditolak dengan pesan yang membedakan", () => {
    expect(resolveEntitlement({ ...base, email: "g@x.id", access: { enabled: false, fitur: ["modul"] } })).toMatchObject({ ok: false, message: expect.stringContaining("belum diaktifkan") });
    expect(resolveEntitlement({ ...base, email: "g@x.id", access: { enabled: true, fitur: ["rpm"] } })).toMatchObject({ ok: false, message: expect.stringContaining("belum mencakup") });
  });
  it("akun premium non-admin: tercatat tetapi belum dapat menyusun (tujuan simpan pribadi menyusul)", () => {
    expect(resolveEntitlement({ ...base, admin: false, email: "g@x.id", access: { enabled: true, fitur: ["modul"] } })).toMatchObject({ ok: false, code: "failed-precondition" });
  });
  it("kuota: bulanan diperiksa lebih dulu, lalu harian; jatah tersisa menghasilkan null", () => {
    expect(checkQuota(0, 0, 3, 30)).toBeNull();
    expect(checkQuota(2, 29, 3, 30)).toBeNull();
    expect(checkQuota(3, 5, 3, 30)).toMatch(/per hari/);
    expect(checkQuota(1, 30, 3, 30)).toMatch(/per bulan/);
    expect(checkQuota(3, 30, 3, 30)).toMatch(/per bulan/);
  });
  it("periode memakai hari WIB: 23.30 UTC sudah hari berikutnya di WIB; pergantian bulan ikut", () => {
    expect(periodKeys(new Date("2026-12-04T16:59:00Z"))).toEqual({ day: "2026-12-04", month: "2026-12" });
    expect(periodKeys(new Date("2026-12-04T17:00:00Z"))).toEqual({ day: "2026-12-05", month: "2026-12" });
    expect(periodKeys(new Date("2026-12-31T17:30:00Z"))).toEqual({ day: "2027-01-01", month: "2027-01" });
  });
  it("daftar pemilik dari lingkungan: dipisah koma, diabaikan bila tidak sah", () => {
    expect(parseOwnerEmails(" A@x.id , b@y.id ,rusak")).toEqual(["a@x.id", "b@y.id"]);
    expect(parseOwnerEmails("")).toEqual(OWNER_EMAILS_DEFAULT);
    expect(parseOwnerEmails(undefined)).toEqual(OWNER_EMAILS_DEFAULT);
    expect(parseOwnerEmails("rusak")).toEqual(OWNER_EMAILS_DEFAULT);
  });
  it("validasi masukan admin: normalisasi, batas, fitur, dan pemilik tidak dapat diatur", () => {
    const ok = validateAccessInput({ email: " Guru@Sekolah.ID ", dailyLimit: 3, monthlyLimit: 30, fitur: ["rpm", "modul", "rpm", "ngawur"], catatan: " premium " }, owners);
    expect(ok).toEqual({ email: "guru@sekolah.id", hapus: false, enabled: true, dailyLimit: 3, monthlyLimit: 30, fitur: ["rpm", "modul"], catatan: "premium" });
    expect(validateAccessInput({ email: "g@x.id", enabled: false, dailyLimit: 1, monthlyLimit: 1, fitur: ["rpm"] }, owners).enabled).toBe(false);
    expect(validateAccessInput({ email: "g@x.id", hapus: true }, owners)).toMatchObject({ hapus: true });
    expect(() => validateAccessInput(null, owners)).toThrow(/Surel/);
    expect(() => validateAccessInput({ email: "bukan-surel" }, owners)).toThrow(/Surel/);
    expect(() => validateAccessInput({ email: owners[0], dailyLimit: 3, monthlyLimit: 30, fitur: ["rpm"] }, owners)).toThrow(/pemilik/);
    expect(() => validateAccessInput({ email: "g@x.id", dailyLimit: 0, monthlyLimit: 30, fitur: ["rpm"] }, owners)).toThrow(/harian/);
    expect(() => validateAccessInput({ email: "g@x.id", dailyLimit: 3, monthlyLimit: 5000, fitur: ["rpm"] }, owners)).toThrow(/bulanan/);
    expect(() => validateAccessInput({ email: "g@x.id", dailyLimit: 10, monthlyLimit: 5, fitur: ["rpm"] }, owners)).toThrow(/lebih kecil/);
    expect(() => validateAccessInput({ email: "g@x.id", dailyLimit: 3, monthlyLimit: 30, fitur: [] }, owners)).toThrow(/fitur/);
    expect(() => validateAccessInput({ email: "g@x.id", dailyLimit: 3, monthlyLimit: 30, fitur: ["rpm"], catatan: "x".repeat(301) }, owners)).toThrow(/Catatan/);
  });
  it("fitur LMS (tugas, kuis) dapat diberikan bersama fitur AI; hanya fitur dikenal yang diterima", () => {
    const r = validateAccessInput({ email: "g@x.id", dailyLimit: 3, monthlyLimit: 30, fitur: ["tugas", "kuis", "rpm", "lain"] }, owners);
    expect(r.fitur).toEqual(["tugas", "kuis", "rpm"]);
    expect([...AKSES_FEATURES]).toEqual(["rpm", "modul", "tugas", "kuis"]);
  });
  it("punyaFitur: aktif dan tercantum; dinonaktifkan atau tidak tercantum berarti tidak", () => {
    expect(punyaFitur({ enabled: true, fitur: ["tugas"] }, "tugas")).toBe(true);
    expect(punyaFitur({ enabled: true, fitur: ["tugas"] }, "kuis")).toBe(false);
    expect(punyaFitur({ enabled: false, fitur: ["tugas"] }, "tugas")).toBe(false);
    expect(punyaFitur(null, "tugas")).toBe(false);
  });
});
