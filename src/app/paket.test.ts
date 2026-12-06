import { describe, expect, it } from "vitest";
import { labelHarga, labelTombol, PAKET } from "./paket";

describe("paket di halaman depan (UI-9)", () => {
  it("premium belum bisa dipesan dan belum berharga: tampil Segera, tidak ada angka karangan", () => {
    const p = PAKET.find((x) => x.id === "premium")!;
    expect(p.tersedia).toBe(false);
    expect(p.harga).toBeNull();
    expect(labelHarga(p)).toBe("Segera diumumkan");
    expect(labelTombol(p)).toBe("Segera dibuka");
  });
  it("gratis tersedia dan tidak menjanjikan AI", () => {
    const g = PAKET.find((x) => x.id === "gratis")!;
    expect(g.tersedia).toBe(true);
    expect(labelHarga(g)).toBe("Rp0");
    expect(g.fitur.join(" ").toLowerCase()).not.toContain("ai");
  });
  it("id unik dan setiap paket punya fitur", () => {
    expect(new Set(PAKET.map((p) => p.id)).size).toBe(PAKET.length);
    for (const p of PAKET) expect(p.fitur.length).toBeGreaterThan(0);
  });
});
