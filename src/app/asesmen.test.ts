import { describe, expect, it } from "vitest";
import { ASESMEN_ITEMS } from "./asesmen";
import { navGroups } from "./nav";

describe("menu Asesmen (UI-11)", () => {
  it("urutan: bank soal sebagai sumber, lalu lembar kerja, tugas, kuis", () => {
    expect(ASESMEN_ITEMS.map((i) => i.key)).toEqual(["bank-soal", "lembar-kerja", "tugas", "kuis"]);
  });
  it("tugas dan kuis Premium dan punya fitur akses; bank soal dan lembar kerja tidak Premium", () => {
    for (const i of ASESMEN_ITEMS) {
      expect(i.premium, i.key).toBe(i.key === "tugas" || i.key === "kuis");
      if (i.premium) expect(i.fitur, i.key).toBe(i.key);
      else expect(i.fitur, i.key).toBeUndefined();
    }
  });
  it("setiap butir ada di menu dengan label dan tanda Premium yang sama", () => {
    const menu = navGroups.flatMap((g) => g.items);
    for (const i of ASESMEN_ITEMS) {
      const m = menu.find((x) => x.to === i.to);
      expect(m, i.to).toBeTruthy();
      expect(m!.label).toBe(i.label);
      expect(Boolean(m!.premium)).toBe(i.premium);
    }
  });
  it("isi lengkap: deskripsi, daftar akan berisi, dan asal data", () => {
    for (const i of ASESMEN_ITEMS) {
      expect(i.deskripsi.length).toBeGreaterThan(30);
      expect(i.akanBerisi.length).toBeGreaterThanOrEqual(3);
      expect(i.terhubung).toBeTruthy();
    }
  });
});
