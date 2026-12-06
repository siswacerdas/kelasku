/**
 * Paket yang ditampilkan di halaman depan: satu sumber untuk teks, harga, dan status. Harga `null` berarti belum diumumkan
 * (tampil "Segera diumumkan"), jangan diisi angka sebelum diputuskan. `tersedia: false` berarti belum bisa dipesan.
 * Klaim fitur tidak boleh melebihi yang sungguh ada: AI untuk akun non-admin belum dibuka (lihat AI-5 dan UI-9).
 */
export type Paket = { id: "gratis" | "premium"; nama: string; ringkas: string; harga: string | null; periode: string; tersedia: boolean; fitur: string[] };

export const PAKET: Paket[] = [
  {
    id: "gratis", nama: "Gratis", ringkas: "Seluruh alur kerja, Anda isi sendiri.", harga: "Rp0", periode: "", tersedia: true,
    fitur: ["Kelas dan siswa, daftar siswa dari Excel", "Bank CP per mata pelajaran dan fase", "Tujuan, alur (ATP), dan tangga pertemuan", "RPM dan modul siswa, diisi sendiri atau lewat template Excel", "Pratinjau modul siap cetak"],
  },
  {
    id: "premium", nama: "Premium", ringkas: "Alur yang sama, ditambah penyusun dokumen dengan AI.", harga: null, periode: "per bulan", tersedia: false,
    fitur: ["Semua yang ada di paket Gratis", "Penyusun RPM dan modul siswa dengan AI", "Kuota pembuatan dokumen tiap bulan", "Hasil selalu berstatus draf: Anda yang memeriksa dan mengubahnya"],
  },
];

export const labelHarga = (p: Paket) => p.harga ?? "Segera diumumkan";
export const labelTombol = (p: Paket) => (p.tersedia ? "Mulai gratis" : "Segera dibuka");
