import { httpsCallable } from "firebase/functions";
import { functions } from "../../lib/firebase";
import type { Usage } from "../rpm-ai/types";
import { FUNCTION_NAME } from "./config";
import type { ModulGenInput } from "./types";

export type ModulGenResponse = { id: string; judul: string; remaining: string[]; repaired: boolean; usage: Usage };

/** Memanggil fungsi AI modul (khusus admin). Batas waktu klien disamakan dengan batas fungsi (callable bawaan hanya 70 detik). */
export async function generateModulAi(input: ModulGenInput): Promise<ModulGenResponse> {
  const fn = httpsCallable<ModulGenInput, ModulGenResponse>(functions, FUNCTION_NAME, { timeout: 560_000 });
  return (await fn(input)).data;
}
export { explainAiError } from "../rpm-ai/client";
