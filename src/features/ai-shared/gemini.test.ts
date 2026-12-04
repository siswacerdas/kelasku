import { describe, expect, it } from "vitest";
import { TOOLS as MODUL_TOOLS } from "../modul-ai/schemas";
import * as RPM_SCHEMAS from "../rpm-ai/schemas";
import type { ModelReq } from "../rpm-ai/types";
import { buildGeminiParams, GEMINI_MAX_OUTPUT, makeGeminiCallModel, normalizeThinking, parseGeminiResponse, type GeminiLikeClient } from "./gemini";

const req: ModelReq = { system: [{ text: "S1" }, { text: "S2", cache: true }], user: "U", tool: { name: "susun_x", description: "desk", schema: { type: "object", properties: {} } }, maxTokens: 8000 };

describe("penghubung Gemini (AI-4)", () => {
  it("permintaan: instruksi sistem digabung berurutan, skema JSON dilampirkan, anggaran keluaran dibatasi", () => {
    const p = buildGeminiParams(req, "gemini-3.8-flash", "LOW");
    expect(p.model).toBe("gemini-3.8-flash");
    expect(p.contents).toBe("U");
    const c = p.config as Record<string, unknown>;
    expect(String(c.systemInstruction).indexOf("S1")).toBeLessThan(String(c.systemInstruction).indexOf("S2"));
    expect(String(c.systemInstruction)).toContain("susun_x");
    expect(c.responseMimeType).toBe("application/json");
    expect(c.responseJsonSchema).toBe(req.tool.schema);
    expect(c.maxOutputTokens).toBe(16000);
    expect(c.thinkingConfig).toEqual({ thinkingLevel: "LOW" });
    expect((buildGeminiParams({ ...req, maxTokens: 90000 }, "m", "LOW").config as Record<string, unknown>).maxOutputTokens).toBe(GEMINI_MAX_OUTPUT);
  });
  it("tingkat berpikir: hanya low, medium, high; selain itu low", () => {
    expect(normalizeThinking("HIGH")).toBe("high");
    expect(normalizeThinking("medium")).toBe("medium");
    expect(normalizeThinking("ngawur")).toBe("low");
    expect(normalizeThinking(undefined)).toBe("low");
  });
  it("respons: JSON dibaca (pagar kode dibuang), pemakaian token dipetakan termasuk cache dan token berpikir", () => {
    const r = parseGeminiResponse({ text: "```json\n{\"a\":1}\n```", usageMetadata: { promptTokenCount: 1000, cachedContentTokenCount: 800, candidatesTokenCount: 50, thoughtsTokenCount: 25 } });
    expect(r.input).toEqual({ a: 1 });
    expect(r.usage).toEqual({ input: 200, output: 75, cacheRead: 800, cacheWrite: 0 });
  });
  it("respons rusak ditolak dengan pesan jelas (tidak ada hasil setengah jadi)", () => {
    expect(() => parseGeminiResponse({ text: "{\"a\":", candidates: [{ finishReason: "STOP" }] })).toThrow(/bukan JSON/);
    expect(() => parseGeminiResponse({ text: "[1]" })).toThrow(/bukan objek/);
    expect(() => parseGeminiResponse({ text: "", candidates: [{ finishReason: "SAFETY" }] })).toThrow(/SAFETY/);
    expect(() => parseGeminiResponse({ text: "{\"a\":1}", candidates: [{ finishReason: "MAX_TOKENS" }] })).toThrow(/terpotong/);
  });
  it("galat sesaat (429/503) diulang dengan jeda; galat lain langsung disebarkan; menyerah setelah 3 percobaan", async () => {
    const sleeps: number[] = [];
    const sleep = async (ms: number) => { sleeps.push(ms); };
    let n = 0;
    const flaky: GeminiLikeClient = { models: { generateContent: async () => { n++; if (n < 3) throw Object.assign(new Error("RESOURCE_EXHAUSTED"), { status: 429 }); return { text: "{\"ok\":true}" }; } } };
    expect((await makeGeminiCallModel(flaky, "m", "LOW", sleep)(req)).input).toEqual({ ok: true });
    expect(n).toBe(3);
    expect(sleeps).toEqual([4000, 8000]);
    let k = 0;
    const bad: GeminiLikeClient = { models: { generateContent: async () => { k++; throw Object.assign(new Error("API key not valid"), { status: 400 }); } } };
    await expect(makeGeminiCallModel(bad, "m", "LOW", sleep)(req)).rejects.toThrow(/API key/);
    expect(k).toBe(1);
    let j = 0;
    const down: GeminiLikeClient = { models: { generateContent: async () => { j++; throw Object.assign(new Error("x"), { status: 503 }); } } };
    await expect(makeGeminiCallModel(down, "m", "LOW", sleep)(req)).rejects.toThrow("x");
    expect(j).toBe(3);
  });
  it("skema keluaran hanya memakai kata kunci JSON Schema yang didukung Gemini (AI-4)", () => {
    const ok = new Set(["type", "properties", "required", "items", "enum", "description", "minItems", "maxItems", "minimum", "maximum"]);
    const found = new Set<string>();
    const walk = (o: unknown): void => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { found.add(k); if (k === "properties") Object.values(v as object).forEach(walk); else walk(v); }
    };
    const rpm = Object.values((RPM_SCHEMAS as unknown as { TOOLS: Record<string, { schema: unknown }> }).TOOLS).map((t) => t.schema);
    [...Object.values(MODUL_TOOLS).map((t) => t.schema), ...rpm].forEach(walk);
    expect([...found].filter((k) => !ok.has(k))).toEqual([]);
  });
});
