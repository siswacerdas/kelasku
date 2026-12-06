import { describe, expect, it } from "vitest";
import { GAMBAR } from "./gambar";

describe("slot gambar halaman depan (UI-10)", () => {
  const slot = Object.entries(GAMBAR);
  it("setiap slot punya alt, label, ukuran, dan nama berkas yang rapi", () => {
    for (const [id, g] of slot) {
      expect(g.alt.length, id).toBeGreaterThan(20);
      expect(g.label, id).toBeTruthy();
      expect(g.ukuran, id).toBeTruthy();
      expect(g.berkas, id).toMatch(/^[a-z0-9-]+\.(webp|png|jpg)$/);
    }
  });
  it("gambar yang ditunjuk benar-benar ada di public/gambar", () => {
    const ada = new Set(Object.keys(import.meta.glob("/public/gambar/*")));
    for (const [id, g] of slot) {
      if (!g.src) continue;
      expect(g.src, id).toBe(`/gambar/${g.berkas}`);
      expect(ada.has(`/public${g.src}`), `${id}: ${g.src} tidak ada`).toBe(true);
    }
  });
  it("tidak ada dua slot yang memakai berkas yang sama", () => {
    const berkas = slot.map(([, g]) => g.berkas);
    expect(new Set(berkas).size).toBe(berkas.length);
  });
});
