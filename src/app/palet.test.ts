import { describe, expect, it } from "vitest";
import { buatPerintah, saring } from "./palet";

describe("palet perintah (UI-13)", () => {
  const guru = buatPerintah(false);
  const admin = buatPerintah(true);
  it("memuat setiap butir menu; butir admin hanya untuk admin", () => {
    expect(guru.map((p) => p.to)).toContain("/app/perencanaan/rpm");
    expect(guru.some((p) => p.to === "/app/akses-ai")).toBe(false);
    expect(admin.some((p) => p.to === "/app/akses-ai")).toBe(true);
  });
  it("istilah guru menemukan halaman yang benar", () => {
    expect(saring(guru, "atp")[0].to).toBe("/app/perencanaan/alur");
    expect(saring(guru, "cp")[0].to).toBe("/app/perencanaan/cp");
    expect(saring(guru, "ulangan")[0].to).toBe("/app/asesmen/kuis");
    expect(saring(guru, "rapor")[0].to).toBe("/app/nilai");
  });
  it("urutan: label diawali kata lebih dulu daripada sekadar memuatnya", () => {
    const r = saring(guru, "modul");
    expect(r[0].to).toBe("/app/perencanaan/modul");
  });
  it("tanpa hasil: kosong; pencarian kosong: semua; huruf besar dan spasi ganda tidak masalah", () => {
    expect(saring(guru, "zzzz")).toEqual([]);
    expect(saring(guru, "").length).toBe(guru.length);
    expect(saring(guru, "  TUJUAN  pembelajaran ")[0].to).toBe("/app/perencanaan/tujuan");
  });
  it("setiap halaman punya kata kunci (butir menu baru wajib didaftarkan di KATA)", () => {
    for (const p of admin) expect(p.kata.trim(), p.to).toBeTruthy();
  });
  it("semua rute unik", () => {
    expect(new Set(admin.map((p) => p.to)).size).toBe(admin.length);
  });
});
