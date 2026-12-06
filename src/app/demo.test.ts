import { describe, expect, it } from "vitest";
import { barisAlur, bersihkan, CONTOH, judulTangga, KOSONG, MAKS_DEMO, tujuanModul, tujuanRpm } from "./demo";

describe("peragaan ketik sekali (UI-3)", () => {
  it("satu kalimat dipakai ulang di empat dokumen, dengan bahasa tiap dokumen", () => {
    const tp = bersihkan("  Menjelaskan   perubahan wujud benda.  ");
    expect(tp).toBe("Menjelaskan perubahan wujud benda");
    expect(barisAlur(tp)).toBe("Menjelaskan perubahan wujud benda.");
    expect(judulTangga(tp)).toBe("Menjelaskan perubahan wujud benda.");
    expect(tujuanRpm(tp)).toBe("Peserta didik mampu menjelaskan perubahan wujud benda.");
    expect(tujuanModul(tp)).toBe("Kamu akan dapat menjelaskan perubahan wujud benda.");
  });
  it("kosong tidak menghasilkan kalimat patah", () => {
    expect(bersihkan("   ...  ")).toBe("");
    for (const f of [barisAlur, judulTangga, tujuanRpm, tujuanModul]) expect(f("")).toBe(KOSONG);
  });
  it("masukan dibatasi panjangnya", () => {
    expect(bersihkan("a".repeat(500)).length).toBe(MAKS_DEMO);
  });
  it("contoh bawaan: semua berawalan kata kerja berhuruf kapital dan menghasilkan kalimat utuh", () => {
    for (const c of CONTOH) {
      expect(c.tp).toMatch(/^[A-Z]/);
      expect(tujuanRpm(bersihkan(c.tp))).toMatch(/^Peserta didik mampu [a-z].+\.$/);
    }
    expect(new Set(CONTOH.map((c) => c.id)).size).toBe(CONTOH.length);
  });
});
