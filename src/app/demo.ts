/**
 * Peragaan "ketik sekali" di halaman depan. Murni dan hanya contoh: tidak menyimpan apa pun dan tidak memanggil server.
 * Satu kalimat tujuan dipakai ulang di empat dokumen, persis janji produk: isi sekali, dokumen berikutnya mengambilnya.
 */
export type ContohTp = { id: string; label: string; mapel: string; kelas: string; topik: string; tp: string };

export const CONTOH: ContohTp[] = [
  { id: "ipas", label: "IPAS, kelas 5", mapel: "IPAS", kelas: "5A", topik: "Perubahan wujud benda", tp: "Menjelaskan perubahan wujud benda melalui percobaan sederhana." },
  { id: "mtk", label: "Matematika, kelas 4", mapel: "Matematika", kelas: "4B", topik: "Pecahan senilai", tp: "Menentukan pecahan senilai dengan bantuan gambar dan garis bilangan." },
  { id: "bind", label: "Bahasa Indonesia, kelas 6", mapel: "Bahasa Indonesia", kelas: "6A", topik: "Teks berita", tp: "Menyusun teks berita pendek dari peristiwa di sekolah." },
];

export const MAKS_DEMO = 160;
export const KOSONG = "(tujuan belum diisi)";

/** Rapikan masukan: spasi ganda dibuang, titik akhir dibuang (ditambahkan kembali per dokumen), panjang dibatasi. */
export function bersihkan(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "").slice(0, MAKS_DEMO);
}
const awalKecil = (s: string) => (s ? s[0].toLowerCase() + s.slice(1) : s);
const akhir = (s: string) => `${s}.`;

/** Dokumen 1, Alur (ATP): satu baris TP. */
export const barisAlur = (tp: string) => (tp ? akhir(tp) : KOSONG);
/** Dokumen 2, Tangga: tujuan sebagai judul tangga. */
export const judulTangga = (tp: string) => (tp ? akhir(tp) : KOSONG);
/** Dokumen 3, RPM: tujuan pembelajaran dalam bahasa dokumen guru. */
export const tujuanRpm = (tp: string) => (tp ? akhir(`Peserta didik mampu ${awalKecil(tp)}`) : KOSONG);
/** Dokumen 4, modul siswa: kotak "Tujuan kita" dalam bahasa yang dibaca siswa. */
export const tujuanModul = (tp: string) => (tp ? akhir(`Kamu akan dapat ${awalKecil(tp)}`) : KOSONG);
