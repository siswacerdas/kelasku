export type NavItem = { to: string; label: string; end?: boolean; prefix?: string; adminOnly?: boolean; premium?: boolean };
export type NavGroup = { title?: string; to?: string; items: NavItem[]; rantai?: boolean }; // rantai: butir berurutan sebagai langkah kerja (garis jahitan di sidebar)

/** Menu PC (sidebar). Urutannya mengikuti alur kerja guru, bukan daftar fitur teknis. */
export const navGroups: NavGroup[] = [
  { items: [{ to: "/app", label: "Beranda", end: true }] },
  { items: [{ to: "/app/kelas", label: "Kelas & siswa" }] },
  {
    title: "Perencanaan",
    rantai: true,
    items: [
      { to: "/app/perencanaan/cp", label: "Bank CP" },
      { to: "/app/perencanaan/tujuan", label: "Tujuan pembelajaran" },
      { to: "/app/perencanaan/alur", label: "Alur (ATP)" },
      { to: "/app/perencanaan/tangga", label: "Tangga pertemuan" },
      { to: "/app/perencanaan/rpm", label: "RPM" },
      { to: "/app/perencanaan/modul", label: "Modul siswa" },
    ],
  },
  {
    title: "Asesmen",
    to: "/app/asesmen", // judul grup menaut ke halaman ringkasan
    items: [
      { to: "/app/asesmen/bank-soal", label: "Bank soal" },
      { to: "/app/asesmen/lembar-kerja", label: "Lembar kerja" },
      { to: "/app/asesmen/tugas", label: "Tugas", premium: true },
      { to: "/app/asesmen/kuis", label: "Kuis", premium: true },
    ],
  },
  {
    items: [
      { to: "/app/nilai", label: "Nilai" },
      { to: "/app/dokumen", label: "Dokumen" },
    ],
  },
  { items: [{ to: "/app/pengaturan", label: "Pengaturan" }] },
  { title: "Admin", items: [{ to: "/app/akses-ai", label: "Akses premium", adminOnly: true }] },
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
