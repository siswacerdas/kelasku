import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import type { JejakCounts } from "../../app/jejak";
import { subscribeClasses } from "../kelas/api";
import { subscribeModul } from "../modul/api";
import type { ModulDoc } from "../modul/model";
import { subscribeRpm } from "../rpm/api";
import type { RpmDoc } from "../rpm/model";
import { subscribeScaffolds } from "../scaffold/api";
import type { ScaffoldDoc } from "../scaffold/model";
import { subscribeTp } from "../tp/api";
import type { TpDoc } from "../tp/model";

export type JejakData = { counts: JejakCounts; tp: TpDoc[]; scaffolds: ScaffoldDoc[]; rpm: RpmDoc[]; modul: ModulDoc[] };
type Raw = { kelas?: number; tp?: TpDoc[]; scaffolds?: ScaffoldDoc[]; rpm?: RpmDoc[]; modul?: ModulDoc[] };

const Ctx = createContext<JejakData | null>(null);

/**
 * Satu set langganan data untuk seluruh aplikasi (dipasang di AppShell): beranda, kepala halaman kerja, dan daftar TP membaca dari sini,
 * jadi tidak ada langganan ganda. null selama belum semua sumber menjawab; galat baca dihitung kosong agar tidak menggantung.
 */
export function JejakProvider({ ws, children }: { ws: string; children: ReactNode }) {
  const [raw, setRaw] = useState<Raw>({});
  useEffect(() => {
    if (!ws) return;
    const off = [
      subscribeClasses(ws, (c) => setRaw((x) => ({ ...x, kelas: c.length })), () => setRaw((x) => ({ ...x, kelas: x.kelas ?? 0 }))),
      subscribeTp(ws, (t) => setRaw((x) => ({ ...x, tp: t })), () => setRaw((x) => ({ ...x, tp: x.tp ?? [] }))),
      subscribeScaffolds(ws, (s) => setRaw((x) => ({ ...x, scaffolds: s })), () => setRaw((x) => ({ ...x, scaffolds: x.scaffolds ?? [] }))),
      subscribeRpm(ws, (r) => setRaw((x) => ({ ...x, rpm: r })), () => setRaw((x) => ({ ...x, rpm: x.rpm ?? [] }))),
      subscribeModul(ws, (m) => setRaw((x) => ({ ...x, modul: m })), () => setRaw((x) => ({ ...x, modul: x.modul ?? [] }))),
    ];
    return () => off.forEach((f) => f());
  }, [ws]);
  let value: JejakData | null = null;
  if (raw.kelas !== undefined && raw.tp && raw.scaffolds && raw.rpm && raw.modul) {
    value = {
      tp: raw.tp, scaffolds: raw.scaffolds, rpm: raw.rpm, modul: raw.modul,
      counts: { kelas: raw.kelas, tp: raw.tp.length, tpSiap: raw.tp.filter((t) => t.status === "siap").length, atp: raw.tp.filter((t) => (t.atp?.urutan ?? 0) > 0).length, tangga: raw.scaffolds.length, rpm: raw.rpm.length, modul: raw.modul.length },
    };
  }
  return createElement(Ctx.Provider, { value }, children);
}

/** Seluruh data jejak, atau null selama memuat (atau di luar AppShell). */
export const useJejak = (): JejakData | null => useContext(Ctx);
/** Hitungan jejak untuk beranda dan kepala halaman. */
export const useJejakCounts = (): JejakCounts | null => useContext(Ctx)?.counts ?? null;
