import type { IkonKey } from "../components/Ikon";

export type NavItem = { ikon?: IkonKey; to: string; label: string; end?: boolean; prefix?: string; adminOnly?: boolean; premium?: boolean };
export type NavGroup = { title?: string; to?: string; items: NavItem[]; rantai?: boolean }; // rantai: butir berurutan sebagai langkah kerja (garis jahitan di sidebar)

/** Menu PC (sidebar). Urutannya mengikuti alur kerja guru, bukan daftar fitur teknis. */
export const navGroups: NavGroup[] = [
  { items: [{ to: "/app", label: "Beranda", end: true, ikon: "beranda" }] },
  { items: [{ to: "/app/kelas", label: "Kelas & siswa", ikon: "kelas" }] },
  {
    title: "Perencanaan",
    rantai: true,
    items: [
      { to: "/app/perencanaan/cp", label: "Bank CP", ikon: "cp" },
      { to: "/app/perencanaan/tujuan", label: "Tujuan pembelajaran", ikon: "tujuan" },
      { to: "/app/perencanaan/alur", label: "Alur (ATP)", ikon: "alur" },
      { to: "/app/perencanaan/tangga", label: "Tangga pertemuan", ikon: "tangga" },
      { to: "/app/perencanaan/rpm", label: "RPM", ikon: "rpm" },
      { to: "/app/perencanaan/modul", label: "Modul siswa", ikon: "modul" },
    ],
  },
  {
    title: "Asesmen",
    to: "/app/asesmen", // judul grup menaut ke halaman ringkasan
    items: [
      { to: "/app/asesmen/bank-soal", label: "Bank soal", ikon: "bank-soal" },
      { to: "/app/asesmen/lembar-kerja", label: "Lembar kerja", ikon: "lembar-kerja" },
      { to: "/app/asesmen/tugas", label: "Tugas", premium: true, ikon: "tugas" },
      { to: "/app/asesmen/kuis", label: "Kuis", premium: true, ikon: "kuis" },
    ],
  },
  {
    items: [
      { to: "/app/nilai", label: "Nilai", ikon: "nilai" },
      { to: "/app/dokumen", label: "Dokumen", ikon: "dokumen" },
    ],
  },
  { items: [{ to: "/app/pengaturan", label: "Pengaturan", ikon: "pengaturan" }] },
  { title: "Admin", items: [{ to: "/app/akses-ai", label: "Akses premium", adminOnly: true, ikon: "admin" }] },
];

/** Menu yang terlihat: butir adminOnly hanya untuk admin (tampilan saja; penegakan ada di rules dan fungsi). Grup kosong dibuang. */
export const visibleGroups = (isAdmin: boolean): NavGroup[] =>
  navGroups.map((g) => ({ ...g, items: g.items.filter((i) => !i.adminOnly || isAdmin) })).filter((g) => g.items.length > 0);

/** Menu HP (bottom bar). Maksimal 5 item; sisanya ada di menu akun. */
export const mobileTabs: NavItem[] = [
  { to: "/app", label: "Beranda", end: true },
  { to: "/app/kelas", label: "Kelas" },
  { to: "/app/perencanaan/rpm", label: "RPM", prefix: "/app/perencanaan" },
  { to: "/app/asesmen", label: "Asesmen" },
  { to: "/app/nilai", label: "Nilai" },
];

export function isActive(pathname: string, item: NavItem): boolean {
  if (item.prefix) return pathname.startsWith(item.prefix);
  if (item.end) return pathname === item.to;
  return pathname === item.to || pathname.startsWith(item.to + "/");
}
