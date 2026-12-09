import { BarChart3, BookOpen, BookText, ClipboardCheck, ClipboardList, FileText, Folder, GitBranch, Home, Layers, Library, ListChecks, Settings, ShieldCheck, Target, Users, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

/** Ikon menu: satu tempat memetakan kunci ke gambar, jadi nav.ts tetap data murni. */
export type IkonKey = "beranda" | "kelas" | "cp" | "tujuan" | "alur" | "tangga" | "rpm" | "modul" | "bank-soal" | "lembar-kerja" | "tugas" | "kuis" | "nilai" | "dokumen" | "pengaturan" | "admin";

const PETA: Record<IkonKey, ComponentType<LucideProps>> = {
  beranda: Home, kelas: Users, cp: BookOpen, tujuan: Target, alur: GitBranch, tangga: Layers, rpm: FileText, modul: BookText,
  "bank-soal": Library, "lembar-kerja": ClipboardList, tugas: ClipboardCheck, kuis: ListChecks, nilai: BarChart3, dokumen: Folder, pengaturan: Settings, admin: ShieldCheck,
};
export const IKON_KEYS = Object.keys(PETA) as IkonKey[];

export default function Ikon({ nama, className = "" }: { nama: IkonKey; className?: string }) {
  const Komponen = PETA[nama];
  return <Komponen aria-hidden="true" strokeWidth={1.9} className={`h-[1.05rem] w-[1.05rem] shrink-0 ${className}`} />;
}
