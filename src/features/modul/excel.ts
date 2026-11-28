/** Template dan pembaca Excel untuk modul siswa. Memakai penulis/pembaca lembar kerja bersama dari modul RPM. */
import { readSheets, writeSheets } from "../rpm/excel";
import { modulTemplateSheets, type Sheets } from "./template";

const WIDTHS: Record<string, number[]> = {
  Isi: [8, 20, 70, 50], Dimensi: [34, 70], Subunit: [6, 34, 50, 40, 36, 30], Aktivitas: [10, 14, 22, 34, 10, 40, 50, 40, 12, 30], "Isi Subunit": [16, 22, 100], Soal: [20, 26, 60, 36, 36, 18, 8],
};
export const PETUNJUK = [
  "Petunjuk pengisian template Modul Siswa Kelasku",
  "1. Lembar Isi: isi kolom Isi (kolom C). Kolom Kode (A) JANGAN diubah; label dan petunjuk boleh disesuaikan.",
  "2. Lembar Subunit: satu baris per subunit (No 1, 2, 3, ...). Jumlah subunit mengikuti jumlah tangga scaffolding Anda. Lembar Aktivitas: satu baris per aktivitas (mis. 1.1.A dan 1.1.B) dengan nomor subunit, durasi, dan langkah (satu per baris dalam sel).",
  "3. Lembar Isi Subunit: satu baris per butir. Kolom pertama diisi nomor subunit; jenisnya Pemantik, Bacaan (satu baris satu paragraf), Langkah, Refleksi, atau Islami. Untuk seluruh unit tulis 'unit' lalu jenis Refleksi akhir atau Glosarium (glosarium ditulis: istilah = arti).",
  "4. Lembar Soal: Bagian diisi Asesmen awal, Subunit N, atau Asesmen akhir. Jenis soal: Pilihan ganda, Benar/salah dengan alasan, Isian singkat, Uraian, Penerapan kontekstual, atau Mencocokkan/mengurutkan. Pilihan ditulis satu per baris dalam satu sel. Kolom Tingkat (lower, middle, higher) untuk pembelajaran berdiferensiasi dan kolom Poin boleh dikosongkan.",
  "5. Teks siswa tidak boleh memuat istilah CP, TP, RPP, RPM, atau Modul Ajar. Kunci jawaban dan catatan PAK hanya untuk guru dan tidak tercetak untuk siswa.",
  "6. Baris yang diawali (contoh) akan dilewati. Setelah diunggah, modul dibuka di editor agar Anda memeriksanya sebelum disimpan.",
];
export const buildModulTemplate = () => writeSheets(modulTemplateSheets(), PETUNJUK, WIDTHS);
export const writeModulSheets = (s: Sheets) => writeSheets(s, PETUNJUK, WIDTHS);
export { readSheets };
