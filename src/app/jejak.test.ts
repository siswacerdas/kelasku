import { describe, expect, it } from "vitest";
import { JEJAK_STEPS, nextStep, ringkasan, statusOf, type JejakCounts } from "./jejak";
import { navGroups } from "./nav";

const nol: JejakCounts = { kelas: 0, tp: 0, tpSiap: 0, atp: 0, tangga: 0, rpm: 0, modul: 0 };

describe("jejak (UI-1)", () => {
  it("urutan rantai adalah urutan kerja: kelas, CP, TP, ATP, tangga, RPM, modul", () => {
    expect(JEJAK_STEPS.map((s) => s.key)).toEqual(["kelas", "cp", "tp", "atp", "tangga", "rpm", "modul"]);
  });
  it("setiap langkah menaut ke halaman yang benar-benar ada di menu", () => {
    const menu = new Set(navGroups.flatMap((g) => g.items.map((i) => i.to)));
    for (const s of JEJAK_STEPS) expect(menu.has(s.to), s.to).toBe(true);
  });
  it("langkah berikutnya: langkah pertama yang masih kosong menang", () => {
    expect(nextStep(nol).key).toBe("kelas");
    expect(nextStep(nol).aksi).toBe("Tambah kelas");
    expect(nextStep({ ...nol, kelas: 1 }).key).toBe("tp");
    expect(nextStep({ ...nol, kelas: 1, tp: 2, tpSiap: 1 }).key).toBe("atp");
    expect(nextStep({ ...nol, kelas: 1, tp: 2, tpSiap: 1, atp: 2 }).key).toBe("tangga");
    expect(nextStep({ ...nol, kelas: 1, tp: 2, tpSiap: 1, atp: 2, tangga: 3 }).key).toBe("rpm");
    expect(nextStep({ ...nol, kelas: 1, tp: 2, tpSiap: 1, atp: 2, tangga: 3, rpm: 1 }).key).toBe("modul");
    expect(nextStep({ kelas: 2, tp: 2, tpSiap: 2, atp: 2, tangga: 3, rpm: 1, modul: 1 }).label).toMatch(/berikutnya/);
  });
  it("status: kosong, proses (TP belum semua siap, ATP belum semua urut), siap; CP selalu acuan", () => {
    expect(statusOf("tp", nol)).toBe("kosong");
    expect(statusOf("tp", { ...nol, tp: 3, tpSiap: 1 })).toBe("proses");
    expect(statusOf("tp", { ...nol, tp: 3, tpSiap: 3 })).toBe("siap");
    expect(statusOf("atp", { ...nol, tp: 3, atp: 2 })).toBe("proses");
    expect(statusOf("atp", { ...nol, tp: 3, atp: 3 })).toBe("siap");
    expect(statusOf("cp", nol)).toBe("acuan");
    expect(ringkasan("tp", { ...nol, tp: 3, tpSiap: 1 })).toBe("3 TP, 1 siap");
    expect(ringkasan("rpm", nol)).toBe("Belum ada");
  });
});

import { jejakTp } from "./jejak";
describe("jejak per TP (UI-1)", () => {
  it("TP baru: semua hilir belum ada", () => {
    expect(jejakTp({ tangga: 0, rpm: 0, modul: 0 }).map((i) => [i.key, i.jumlah, i.ringkas])).toEqual([["atp", 0, ""], ["tangga", 0, ""], ["rpm", 0, ""], ["modul", 0, ""]]);
  });
  it("TP yang sudah berjalan: nomor urutan dan jumlah dokumen turunan", () => {
    const r = jejakTp({ urutan: 2, tangga: 1, rpm: 3, modul: 0 });
    expect(r.map((i) => i.ringkas)).toEqual(["no. 2", "1", "3", ""]);
    expect(r.every((i) => i.to.startsWith("/app/perencanaan/"))).toBe(true);
  });
});
