/**
 * Palet perintah (Ctrl+K atau Cmd+K): loncat ke halaman mana pun dengan mengetik. Logika murni agar teruji.
 * Sumbernya menu itu sendiri (nav.ts), jadi butir baru otomatis ikut; kata kunci tambahan membantu istilah guru (ATP, CP, soal, nilai).
 */
import { navGroups } from "./nav";

export type Perintah = { to: string; label: string; grup: string; kata: string };

const KATA: Record<string, string> = {
  "/app": "beranda rumah dashboard mulai",
  "/app/kelas": "kelas siswa murid daftar rombel",
  "/app/perencanaan/cp": "cp capaian pembelajaran kurikulum",
  "/app/perencanaan/tujuan": "tp tujuan pembelajaran rumusan",
  "/app/perencanaan/alur": "atp alur urutan prasyarat",
  "/app/perencanaan/tangga": "tangga scaffolding pertemuan anak tangga",
  "/app/perencanaan/rpm": "rpm rencana pembelajaran mendalam pertemuan",
  "/app/perencanaan/modul": "modul siswa ajar mandiri cetak",
  "/app/asesmen/bank-soal": "soal bank asesmen pilihan ganda uraian",
  "/app/asesmen/lembar-kerja": "lembar kerja lks cetak soal",
  "/app/asesmen/tugas": "tugas pr daring premium lms",
  "/app/asesmen/kuis": "kuis ulangan daring premium lms",
  "/app/nilai": "nilai rekap rapor capaian",
  "/app/dokumen": "dokumen berkas arsip",
  "/app/pengaturan": "pengaturan sekolah guru profil kop nip",
  "/app/akses-ai": "akses premium ai admin pengguna kuota",
};

export function buatPerintah(isAdmin: boolean): Perintah[] {
  const out: Perintah[] = [];
  for (const g of navGroups) {
    for (const i of g.items) {
      if (i.adminOnly && !isAdmin) continue;
      out.push({ to: i.to, label: i.label, grup: g.title ?? (i.to === "/app" ? "Utama" : "Lainnya"), kata: `${KATA[i.to] ?? ""}${i.premium ? " premium" : ""}` });
    }
  }
  return out;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Cocokkan semua kata pada pencarian; urutan: label diawali kata pertama, label memuat kata, lalu sisanya. Kosong = semua. */
export function saring(daftar: Perintah[], q: string): Perintah[] {
  const kata = norm(q).split(/\s+/).filter(Boolean);
  if (!kata.length) return daftar;
  const skor = (p: Perintah): number => {
    const label = norm(p.label), semua = `${label} ${norm(p.grup)} ${norm(p.kata)}`;
    if (!kata.every((k) => semua.includes(k))) return -1;
    return label.startsWith(kata[0]) ? 3 : kata.every((k) => label.includes(k)) ? 2 : 1;
  };
  return daftar.map((p) => ({ p, s: skor(p) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.p);
}
