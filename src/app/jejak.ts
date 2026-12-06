/**
 * "Jejak": rantai dokumen Kelasku. Urutannya adalah urutan kerja yang sebenarnya (kelas, CP, TP, ATP, tangga, lalu RPM dan modul),
 * sehingga penomoran dan garis jahitan pada tampilan memang menandai urutan, bukan hiasan. Logika murni agar teruji.
 */
export type JejakKey = "kelas" | "cp" | "tp" | "atp" | "tangga" | "rpm" | "modul";
export type JejakStatus = "kosong" | "proses" | "siap" | "acuan";
export type JejakCounts = { kelas: number; tp: number; tpSiap: number; atp: number; tangga: number; rpm: number; modul: number };

export type JejakStep = { key: JejakKey; label: string; to: string; kerja: string; hasil: string };

/** `kerja` = apa yang dilakukan guru di langkah itu; `hasil` = apa yang diteruskan ke langkah berikutnya. Dipakai beranda dan halaman depan. */
export const JEJAK_STEPS: JejakStep[] = [
  { key: "kelas", label: "Kelas & siswa", to: "/app/kelas", kerja: "Isi kelas dan daftar siswa sekali, termasuk dari Excel.", hasil: "Dipakai semua dokumen sebagai data induk." },
  { key: "cp", label: "Bank CP", to: "/app/perencanaan/cp", kerja: "Pilih capaian pembelajaran per mata pelajaran dan fase.", hasil: "Menjadi dasar perumusan tujuan pembelajaran." },
  { key: "tp", label: "Tujuan", to: "/app/perencanaan/tujuan", kerja: "Rumuskan tujuan pembelajaran beserta tahapan proses dan cara asesmennya.", hasil: "Diteruskan ke alur, tangga, RPM, dan modul." },
  { key: "atp", label: "Alur (ATP)", to: "/app/perencanaan/alur", kerja: "Urutkan tujuan pembelajaran sepanjang fase dan tandai prasyaratnya.", hasil: "Menentukan urutan tujuan yang diajarkan." },
  { key: "tangga", label: "Tangga", to: "/app/perencanaan/tangga", kerja: "Pecah satu tujuan menjadi anak tangga pertemuan dengan tanda berhasil.", hasil: "Jumlah anak tangga menjadi jumlah subunit modul." },
  { key: "rpm", label: "RPM", to: "/app/perencanaan/rpm", kerja: "Susun rencana pembelajaran mendalam per pertemuan dari data di atas.", hasil: "Siap diunduh sebagai Excel." },
  { key: "modul", label: "Modul siswa", to: "/app/perencanaan/modul", kerja: "Susun modul belajar mandiri untuk siswa dari tangga yang sama.", hasil: "Pratinjau siap cetak." },
];

export function statusOf(key: JejakKey, c: JejakCounts): JejakStatus {
  switch (key) {
    case "cp": return "acuan";
    case "kelas": return c.kelas > 0 ? "siap" : "kosong";
    case "tp": return c.tp === 0 ? "kosong" : c.tpSiap === c.tp ? "siap" : "proses";
    case "atp": return c.atp === 0 ? "kosong" : c.tp > 0 && c.atp >= c.tp ? "siap" : "proses";
    case "tangga": return c.tangga > 0 ? "siap" : "kosong";
    case "rpm": return c.rpm > 0 ? "siap" : "kosong";
    case "modul": return c.modul > 0 ? "siap" : "kosong";
  }
}

export function ringkasan(key: JejakKey, c: JejakCounts): string {
  switch (key) {
    case "cp": return "Acuan kurikulum";
    case "kelas": return c.kelas ? `${c.kelas} kelas` : "Belum ada";
    case "tp": return c.tp ? `${c.tp} TP, ${c.tpSiap} siap` : "Belum ada";
    case "atp": return c.atp ? `${c.atp} TP diurutkan` : "Belum diurutkan";
    case "tangga": return c.tangga ? `${c.tangga} tangga` : "Belum ada";
    case "rpm": return c.rpm ? `${c.rpm} dokumen` : "Belum ada";
    case "modul": return c.modul ? `${c.modul} dokumen` : "Belum ada";
  }
}

export type NextStep = { key: JejakKey; to: string; label: string; aksi: string; kalimat: string };

/** Langkah berikutnya yang paling berguna: rantai dibaca dari awal, langkah pertama yang masih kosong menang. */
export function nextStep(c: JejakCounts): NextStep {
  if (c.kelas === 0) return { key: "kelas", to: "/app/kelas", label: "Tambahkan kelas pertama", aksi: "Tambah kelas", kalimat: "Kelas dan siswa adalah data induk; semua dokumen berikutnya memakainya." };
  if (c.tp === 0) return { key: "tp", to: "/app/perencanaan/tujuan", label: "Susun tujuan pembelajaran pertama", aksi: "Susun tujuan", kalimat: "Mulai dari satu tujuan pembelajaran. Alur, tangga, RPM, dan modul akan mengambil dari sini." };
  if (c.atp === 0) return { key: "atp", to: "/app/perencanaan/alur", label: "Urutkan tujuan menjadi alur (ATP)", aksi: "Buka alur", kalimat: "Tujuan sudah ada. Urutkan agar jelas mana yang diajarkan lebih dulu." };
  if (c.tangga === 0) return { key: "tangga", to: "/app/perencanaan/tangga", label: "Susun tangga pertemuan", aksi: "Susun tangga", kalimat: "Pecah tujuan menjadi anak tangga; jumlahnya menjadi jumlah subunit modul." };
  if (c.rpm === 0) return { key: "rpm", to: "/app/perencanaan/rpm", label: "Susun RPM pertama", aksi: "Susun RPM", kalimat: "Semua bahan sudah ada. RPM akan terisi dari tujuan dan tangga Anda." };
  if (c.modul === 0) return { key: "modul", to: "/app/perencanaan/modul", label: "Susun modul siswa", aksi: "Susun modul", kalimat: "RPM sudah ada. Modul belajar mandiri memakai tangga yang sama." };
  return { key: "rpm", to: "/app/perencanaan/rpm", label: "Tambah RPM berikutnya", aksi: "Tambah RPM", kalimat: "Seluruh rantai sudah terisi. Lanjutkan dengan pertemuan atau tujuan berikutnya." };
}

export type JejakTpItem = { key: "atp" | "tangga" | "rpm" | "modul"; label: string; to: string; jumlah: number; ringkas: string };

/** Jejak satu TP ke hilir: sudah masuk alur (nomor urutan), punya tangga, dipakai RPM, dipakai modul. Murni agar teruji. */
export function jejakTp(p: { urutan?: number; tangga: number; rpm: number; modul: number }): JejakTpItem[] {
  const urutan = p.urutan ?? 0;
  return [
    { key: "atp", label: "Alur", to: "/app/perencanaan/alur", jumlah: urutan > 0 ? 1 : 0, ringkas: urutan > 0 ? `no. ${urutan}` : "" },
    { key: "tangga", label: "Tangga", to: "/app/perencanaan/tangga", jumlah: p.tangga, ringkas: p.tangga ? `${p.tangga}` : "" },
    { key: "rpm", label: "RPM", to: "/app/perencanaan/rpm", jumlah: p.rpm, ringkas: p.rpm ? `${p.rpm}` : "" },
    { key: "modul", label: "Modul", to: "/app/perencanaan/modul", jumlah: p.modul, ringkas: p.modul ? `${p.modul}` : "" },
  ];
}
