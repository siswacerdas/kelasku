import { describe, expect, it } from "vitest";
import { navGroups, visibleGroups } from "./nav";

describe("menu (AI-5)", () => {
  const labels = (admin: boolean) => visibleGroups(admin).flatMap((g) => g.items.map((i) => i.label));
  it("Akses AI hanya muncul untuk admin; grup Admin hilang seluruhnya bagi guru", () => {
    expect(labels(true)).toContain("Akses premium");
    expect(labels(false)).not.toContain("Akses premium");
    expect(visibleGroups(false).some((g) => g.title === "Admin")).toBe(false);
  });
  it("menu guru tidak berubah: semua butir non-admin tetap ada dan tidak ada grup kosong", () => {
    const guru = navGroups.flatMap((g) => g.items).filter((i) => !i.adminOnly).map((i) => i.label);
    expect(labels(false)).toEqual(guru);
    expect(visibleGroups(true).every((g) => g.items.length > 0)).toBe(true);
  });
});
