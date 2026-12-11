/**
 * Data contoh untuk akun baru: satu kelas, delapan siswa rekaan, dan satu TP IPAS yang lolos telaah mutu.
 * Tujuannya membuat pengguna pertama langsung melihat alur bekerja (jejak, alur, tangga, RPM) tanpa mengetik apa pun.
 * Semuanya nyata di ruang kerja (bukan tampilan palsu) dan dapat dihapus kapan saja dari halaman Kelas dan Tujuan.
 */
import { currentYearLabel } from "../kelas/types";
import type { StudentInput } from "../kelas/importParser";
import type { TpFields } from "../tp/model";

export const CONTOH_KELAS = { name: "5A (contoh)", grade: 5 } as const;

/** Nama sengaja jelas rekaan agar tidak menyerupai siswa sungguhan. */
export const CONTOH_SISWA: StudentInput[] = Array.from({ length: 8 }, (_, i) => ({
  name: `Siswa Contoh ${i + 1}`, nis: `C${String(i + 1).padStart(3, "0")}`, nisn: "", gender: i % 2 === 0 ? "L" : "P",
}));

export const CONTOH_TP: TpFields = {
  mapelId: "ipas", grade: 5, cpElemen: "Pemahaman IPAS", semester: 1,
  kko: "menjelaskan",
  objek: "perubahan wujud benda (membeku, mencair, menguap, mengembun)",
  konten: "wujud zat dan perubahannya",
  bukti: "penjelasan lisan dan tulisan yang menghubungkan hasil pengamatan dengan peristiwa sehari-hari",
  jp: 4,
  tahapan: [
    "Mengamati benda sehari-hari dalam tiga wujud dan menuliskan ciri yang terlihat",
    "Melakukan percobaan sederhana mencairkan es dan menguapkan air, lalu mencatat perubahannya",
    "Membandingkan hasil pengamatan antarkelompok dan memperbaiki catatan yang kurang tepat",
    "Menjelaskan perubahan wujud benda dengan kata sendiri dan mengaitkannya dengan peristiwa di rumah",
  ],
  caraAsesmen: "Unjuk kerja percobaan dengan rubrik empat level dan lembar pengamatan.",
  tidakDipakai: "Hafalan istilah tanpa pengamatan.",
  uji: { kerangka: "", jenjang: "", caraUkur: "", genre: "" },
};

export const CONTOH_TAHUN = () => currentYearLabel();
