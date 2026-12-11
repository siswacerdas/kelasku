import { describe, expect, it } from "vitest";
import { loadCp } from "../cp/data";
import { faseForGrade } from "../kelas/types";
import { faseOfGrade, lintTp } from "../tp/model";
import { CONTOH_KELAS, CONTOH_SISWA, CONTOH_TP } from "./contoh";

describe("data contoh akun baru (UI-14)", () => {
  it("TP contoh lolos telaah mutu tanpa galat, sehingga pantas berstatus siap", () => {
    const galat = lintTp(CONTOH_TP).filter((i) => i.level === "error");
    expect(galat, JSON.stringify(galat)).toEqual([]);
  });
  it("kelas dan TP sepakat soal tingkat dan fase; elemen CP benar-benar ada di Bank CP", async () => {
    expect(CONTOH_TP.grade).toBe(CONTOH_KELAS.grade);
    expect(faseOfGrade(CONTOH_TP.grade)).toBe(faseForGrade(CONTOH_KELAS.grade));
    const cp = await loadCp();
    const m = cp.mapel.find((x) => x.id === CONTOH_TP.mapelId);
    expect(m?.elemen.some((e) => e.nama === CONTOH_TP.cpElemen)).toBe(true);
  });
  it("siswa contoh: delapan, NIS unik, nama jelas rekaan, jenis kelamin sah", () => {
    expect(CONTOH_SISWA).toHaveLength(8);
    expect(new Set(CONTOH_SISWA.map((s) => s.nis)).size).toBe(8);
    for (const s of CONTOH_SISWA) { expect(s.name).toMatch(/^Siswa Contoh \d$/); expect(["L", "P"]).toContain(s.gender); }
  });
  it("kelas contoh bertanda (contoh) agar mudah dikenali dan dihapus", () => {
    expect(CONTOH_KELAS.name).toContain("(contoh)");
  });
});
