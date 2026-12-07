import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "../../lib/firebase";
import type { AccessInput, AksesFitur } from "./policy";

export type AiAccessRow = { uid: string; email: string; nama: string; enabled: boolean; dailyLimit: number; monthlyLimit: number; fitur: AksesFitur[]; catatan: string };
export type AiUsageRow = { uid: string; count: number; tokensIn: number; tokensOut: number };

/** Hanya admin yang lolos aturan baca (aiAccess dan aiUsage); bagi akun lain langganan ini berakhir dengan galat. */
export function subscribeAiAccess(cb: (rows: AiAccessRow[]) => void, onError: (e: Error) => void) {
  return onSnapshot(collection(db, "aiAccess"), (snap) => {
    cb(snap.docs.map((d) => ({ uid: d.id, ...(d.data() as Omit<AiAccessRow, "uid">) })).sort((a, b) => a.email.localeCompare(b.email)));
  }, onError);
}

export function subscribeAiUsage(month: string, cb: (rows: AiUsageRow[]) => void, onError: (e: Error) => void) {
  return onSnapshot(query(collection(db, "aiUsage"), where("kind", "==", "month"), where("period", "==", month)), (snap) => {
    cb(snap.docs.map((d) => { const x = d.data(); return { uid: String(x.uid), count: Number(x.count ?? 0), tokensIn: Number(x.tokensIn ?? 0), tokensOut: Number(x.tokensOut ?? 0) }; }));
  }, onError);
}

/** Penulisan hanya lewat Cloud Function (klien tidak dapat menulis aiAccess). */
export async function saveAiAccess(input: Partial<AccessInput> & { email: string }): Promise<{ uid: string; email: string; hapus: boolean }> {
  const fn = httpsCallable<typeof input, { uid: string; email: string; hapus: boolean }>(functions, "setAiAccess");
  return (await fn(input)).data;
}

/** Dokumen akses milik akun sendiri (boleh dibaca pemiliknya menurut rules); null bila belum ada. Dipakai tampilan Premium. */
export function subscribeOwnAccess(uid: string, cb: (a: { enabled?: boolean; fitur?: string[] } | null) => void, onError: (e: Error) => void) {
  return onSnapshot(doc(db, "aiAccess", uid), (snap) => cb(snap.exists() ? (snap.data() as { enabled?: boolean; fitur?: string[] }) : null), onError);
}
