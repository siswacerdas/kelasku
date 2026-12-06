/**
 * Slot gambar halaman depan. Setiap slot menunjuk satu berkas di `public/gambar/`: untuk mengganti gambar, simpan berkas baru
 * dengan NAMA YANG SAMA (atau ubah `src`). `src: null` menampilkan bingkai kosong berpetunjuk, bukan gambar rusak.
 * Tangkapan layar harus dari tampilan guru biasa (tanpa menu admin, nama, atau surel asli) dan berdata contoh.
 */
export type SlotId = "hero" | "terisi" | "langkah" | "cetak" | "hp1" | "hp2";
export type Gambar = { src: string | null; berkas: string; alt: string; label: string; ukuran: string };

const UKURAN_LAYAR = "1440 × 860 piksel (WebP, PNG, atau JPG; maksimal 200 KB)";
const UKURAN_HP = "780 × 1688 piksel (layar HP 390 × 844 dengan skala 2; maksimal 200 KB)";

export const GAMBAR: Record<SlotId, Gambar> = {
  hero: { src: "/gambar/hero.webp", berkas: "hero.webp", label: "Gambar utama (daftar Tujuan dengan jejaknya)", ukuran: UKURAN_LAYAR, alt: "Daftar tujuan pembelajaran di Kelasku; tiap tujuan menunjukkan jejaknya ke alur, tangga, RPM, dan modul" },
  terisi: { src: "/gambar/terisi.webp", berkas: "terisi.webp", label: "Editor RPM yang terisi dari tujuan", ukuran: UKURAN_LAYAR, alt: "Editor RPM di Kelasku dengan identitas pembelajaran dan analisis peserta didik yang sudah terisi" },
  langkah: { src: "/gambar/langkah.webp", berkas: "langkah.webp", label: "Beranda dengan langkah berikutnya", ukuran: UKURAN_LAYAR, alt: "Beranda Kelasku: jejak dokumen dengan status tiap langkah dan satu langkah berikutnya" },
  cetak: { src: "/gambar/cetak.webp", berkas: "cetak.webp", label: "Pratinjau modul siap cetak", ukuran: UKURAN_LAYAR, alt: "Pratinjau modul siswa di Kelasku berupa selembar kertas siap cetak" },
  hp1: { src: "/gambar/hp1.webp", berkas: "hp1.webp", label: "Beranda di HP", ukuran: UKURAN_HP, alt: "Beranda Kelasku di layar HP" },
  hp2: { src: "/gambar/hp2.webp", berkas: "hp2.webp", label: "Daftar Tujuan di HP", ukuran: UKURAN_HP, alt: "Daftar tujuan pembelajaran Kelasku di layar HP" },
};
