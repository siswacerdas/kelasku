/** Menyusun masukan AI modul dari data admin sendiri: TP, CP, profil, dan satu alternatif tangga scaffolding. */
import type { FormatModul } from "../modul/model";
import type { Resolved } from "../profil/profile";
import type { ScaffoldDoc } from "../scaffold/model";
import type { TpDoc } from "../tp/model";
import type { ModulGenInput } from "./types";

export function buildModulGenInput(p: {
  tp: TpDoc; scaffold: ScaffoldDoc; altIdx: number; mapelNama: string; cpText: string; profile: Resolved[];
  judulUnit: string; format: FormatModul; islami: boolean; elemenPak: string; arahan: string;
}): ModulGenInput {
  const { tp, scaffold: sc } = p;
  const alt = sc.alternatif[p.altIdx];
  if (!alt) throw new Error("Alternatif scaffolding tidak ditemukan");
  return {
    meta: { mapelId: tp.mapelId, mapelNama: p.mapelNama, grade: tp.grade, semester: tp.semester, judulUnit: p.judulUnit, format: p.format, islami: p.islami },
    tp: { kko: tp.kko, objek: tp.objek, konten: tp.konten, bukti: tp.bukti, caraAsesmen: tp.caraAsesmen, tidakDipakai: tp.tidakDipakai },
    cp: p.cpText,
    elemenPak: p.elemenPak,
    profil: p.profile.map((r) => ({ key: r.key, answer: r.answer, source: r.source, decision: r.decision })),
    alternatif: { nama: alt.nama, jenis: alt.jenis, rasional: alt.rasional },
    tangga: alt.tangga.map((t) => ({ kompetensi: t.kompetensi, materi: t.materi, mengapa: t.mengapa, tandaBerhasil: t.tandaBerhasil, bobot: t.bobot, bantuan: t.bantuan, skala: t.skala, media: t.media })),
    scaffold: { analisis: sc.analisis, diagnostik: sc.diagnostik, inti: sc.inti, rangsangan: sc.rangsangan, objekPengamatan: sc.objekPengamatan },
    arahan: p.arahan,
  };
}
