import { describe, expect, it } from "vitest";
import { navGroups } from "../app/nav";
import { IKON_KEYS } from "./Ikon";

describe("ikon menu (UI-12)", () => {
  it("setiap butir menu punya ikon yang terdaftar", () => {
    for (const i of navGroups.flatMap((g) => g.items)) {
      expect(i.ikon, i.label).toBeTruthy();
      expect(IKON_KEYS, i.label).toContain(i.ikon);
    }
  });
});
