/**
 * Menu Asesmen: satu bank soal menjadi sumber bagi lembar kerja (cetak), tugas, dan kuis (daring, Premium).
 * Satu sumber untuk menu, halaman ringkasan, dan halaman anak. Semua masih berstatus "segera".
 */
import type { AksesFitur } from "../features/ai-access/policy";

export type AsesmenKey = "bank-soal" | "lembar-kerja" | "tugas" | "kuis";
export type AsesmenItem = {
  key: AsesmenKey; label: string; to: string; premium: boolean; fitur?: AksesFitur;
  meta: string; ringkas: string; deskripsi: string; akanBerisi: string[]; terhubung: string;
};

export const ASESMEN_ITEMS: AsesmenItem[] = [
  {
    key: "bank-soal", label: "Bank soal", to: "/app/asesmen/bank-soal", premium: false, meta: "Sumber soal",
    ringkas: "Tulis soal sekali, pakai di mana saja.",
    deskripsi: "Soal yang Anda tulis sekali, dipakai di lembar kerja, tugas, dan kuis. Setiap soal terhubung ke tujuan pembelajaran.",
    akanBerisi: ["Soal pilihan ganda, isian, dan uraian", "Tiap soal ditautkan ke tujuan pembelajaran", "Kunci jawaban dan rubrik penilaian", "Cari dan saring soal per mata pelajaran dan tujuan"],
    terhubung: "Dari Tujuan pembelajaran",
  },
  {
    key: "lembar-kerja", label: "Lembar kerja", to: "/app/asesmen/lembar-kerja", premium: false, meta: "Cetak",
    ringkas: "Pilih soal, atur urutan, cetak.",
    deskripsi: "Lembar kerja siap cetak yang disusun dari bank soal, lengkap dengan kunci jawaban untuk guru.",
    akanBerisi: ["Pilih soal dari bank soal dan atur urutannya", "Pratinjau siap cetak seperti pada modul siswa", "Kunci jawaban pada lembar terpisah untuk guru", "Kop sekolah terisi dari Pengaturan"],
    terhubung: "Dari Bank soal",
  },
  {
    key: "tugas", label: "Tugas", to: "/app/asesmen/tugas", premium: true, fitur: "tugas", meta: "Daring, Premium",
    ringkas: "Bagikan ke kelas, kumpulkan, nilai.",
    deskripsi: "Tugas yang dikerjakan siswa secara daring: Anda membagikan, siswa mengumpulkan, Anda menilai dan memberi umpan balik.",
    akanBerisi: ["Bagikan tugas ke satu atau beberapa kelas", "Batas waktu dan pengumpulan oleh siswa", "Penilaian dan umpan balik per siswa", "Nilai langsung masuk ke rekap"],
    terhubung: "Dari Bank soal dan Kelas & siswa",
  },
  {
    key: "kuis", label: "Kuis", to: "/app/asesmen/kuis", premium: true, fitur: "kuis", meta: "Daring, Premium",
    ringkas: "Kuis dari bank soal, dinilai otomatis.",
    deskripsi: "Kuis daring dari bank soal dengan penilaian otomatis untuk soal pilihan ganda dan isian singkat.",
    akanBerisi: ["Susun kuis dari bank soal", "Pengaturan waktu dan urutan soal", "Penilaian otomatis", "Hasil per siswa dan per tujuan pembelajaran"],
    terhubung: "Dari Bank soal; hasilnya ke Nilai",
  },
];

export const asesmenItem = (key: AsesmenKey): AsesmenItem => ASESMEN_ITEMS.find((i) => i.key === key)!;
