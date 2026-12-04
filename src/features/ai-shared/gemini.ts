/**
 * Penghubung Gemini untuk Cloud Function (RPM dan modul). Murni: klien disuntikkan, jadi teruji tanpa kunci API.
 * Keluaran terstruktur memakai mode JSON dengan skema (responseJsonSchema), menggantikan "tool use". Kontrak ke pemanggil tetap
 * `Deps["callModel"]`, sehingga perakit, validator, dan penjaga kebijakan tidak berubah.
 */
import type { ModelReq, ModelRes } from "../rpm-ai/types";

export type GeminiLikeParams = { model: string; contents: string; config: Record<string, unknown> };
export type GeminiLikeResponse = {
  text?: string;
  candidates?: { finishReason?: string }[];
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number; cachedContentTokenCount?: number };
};
export type GeminiLikeClient = { models: { generateContent: (p: GeminiLikeParams) => Promise<GeminiLikeResponse> } };

/** Batas keluaran Gemini 3.8 Flash. Token "berpikir" dihitung ke batas keluaran, maka anggaran dilonggarkan dua kali lipat. */
export const GEMINI_MAX_OUTPUT = 65536;
export const THINKING_LEVELS = ["low", "medium", "high"] as const;
export type ThinkingLevelName = (typeof THINKING_LEVELS)[number];
export const normalizeThinking = (v: string | undefined): ThinkingLevelName => ((THINKING_LEVELS as readonly string[]).includes((v ?? "").toLowerCase()) ? ((v as string).toLowerCase() as ThinkingLevelName) : "low");

export function buildGeminiParams(req: ModelReq, model: string, thinkingLevel: unknown): GeminiLikeParams {
  const format = `FORMAT KELUARAN: keluarkan HANYA satu objek JSON yang sesuai skema yang dilampirkan, tanpa teks lain dan tanpa pagar kode. Anggap skema itu sebagai "alat" yang diminta (${req.tool.name}: ${req.tool.description}).`;
  return {
    model,
    contents: req.user,
    config: {
      systemInstruction: [...req.system.map((b) => b.text), format].join("\n\n"),
      responseMimeType: "application/json",
      responseJsonSchema: req.tool.schema,
      maxOutputTokens: Math.min(GEMINI_MAX_OUTPUT, req.maxTokens * 2),
      thinkingConfig: { thinkingLevel },
    },
  };
}

export function parseGeminiResponse(res: GeminiLikeResponse): ModelRes {
  const reason = res.candidates?.[0]?.finishReason;
  if (reason === "MAX_TOKENS") throw new Error("Keluaran model terpotong (melebihi batas token).");
  const raw = (res.text ?? "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  if (!raw) throw new Error(`Model tidak mengembalikan keluaran${reason ? ` (alasan: ${reason})` : ""}.`);
  let input: unknown;
  try { input = JSON.parse(raw); } catch { throw new Error("Keluaran model bukan JSON yang sah."); }
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("Keluaran model bukan objek JSON.");
  const u = res.usageMetadata ?? {};
  const cached = u.cachedContentTokenCount ?? 0;
  return { input, usage: { input: Math.max(0, (u.promptTokenCount ?? 0) - cached), output: (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0), cacheRead: cached, cacheWrite: 0 } };
}

const transient = (e: unknown) => {
  const s = (e as { status?: number })?.status;
  const m = e instanceof Error ? e.message : "";
  return s === 429 || s === 500 || s === 503 || s === 504 || /RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded/i.test(m);
};

/** Pemanggilan paralel per subunit rawan kena batas laju (429) atau 503 sesaat: ulangi dengan jeda bertambah (maks. 3 percobaan). */
export function makeGeminiCallModel(client: GeminiLikeClient, model: string, thinkingLevel: unknown, sleep: (ms: number) => Promise<void> = (ms) => new Promise((r) => setTimeout(r, ms))) {
  return async (req: ModelReq): Promise<ModelRes> => {
    for (let attempt = 1; ; attempt++) {
      try {
        return parseGeminiResponse(await client.models.generateContent(buildGeminiParams(req, model, thinkingLevel)));
      } catch (e) {
        if (attempt >= 3 || !transient(e)) throw e;
        await sleep(attempt * 4000);
      }
    }
  };
}
