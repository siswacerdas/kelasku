/** Skema keluaran per tahap (input_schema untuk tool use) agar model selalu mengembalikan JSON terstruktur. */
import { DIMENSI_NAMA, SOAL_LABEL, type SoalJenis } from "../modul/model";

type J = Record<string, unknown>;
const s = (description: string): J => ({ type: "string", description });
const arr = (items: J, description: string, minItems?: number, maxItems?: number): J => ({ type: "array", items, description, ...(minItems ? { minItems } : {}), ...(maxItems ? { maxItems } : {}) });
const obj = (properties: Record<string, J>, required: string[] = Object.keys(properties)): J => ({ type: "object", properties, required });
const JENIS = Object.keys(SOAL_LABEL) as SoalJenis[];
const AKT = ["membaca", "menulis", "mengamati", "menyimak", "berdiskusi", "mencari-tahu", "berlatih", "berhitung", "berkarya"];

const soal = obj({
  jenis: { type: "string", enum: JENIS, description: "pg, bs, isian, uraian, penerapan, atau cocok" },
  teks: s("Teks soal untuk siswa, bahasa siswa"),
  opsi: s("Pilihan jawaban satu per baris (untuk pg atau cocok); kosong bila tidak ada"),
  kunci: s("Kunci atau pedoman jawaban untuk guru"),
  poin: { type: "integer", minimum: 0, description: "Poin soal; 0 bila tidak diberi poin" },
  tingkat: { type: "string", enum: ["", "lower", "middle", "higher"], description: "Kosong untuk semua siswa; isi hanya bila soal bagian dari set berdiferensiasi (alternatif per tingkat)" },
});

export const SUBUNIT_PROPS: Record<string, J> = {
  judul: s("Judul subunit yang ramah siswa"),
  orientasi: s("Narasi singkat 'Di bagian ini kamu akan belajar ... Ini bermanfaat agar ...'; TANPA tanda tanya"),
  jembatan: s("Kalimat jembatan dari subunit sebelumnya; kosong untuk subunit pertama"),
  pemantik: arr({ type: "string" }, "1 sampai 3 pertanyaan konkret sebelum membaca", 1, 3),
  bacaan: arr({ type: "string" }, "2 sampai 6 paragraf bacaan; jumlah kalimat per paragraf sesuai fase", 2, 6),
  aktivitas: arr(obj({
    kode: s("Kode aktivitas, mis. 1.1.A"), jenis: { type: "string", enum: AKT, description: "Jenis aktivitas" }, judul: s("Judul ramah, mis. Yuk, Mengamati"), durasi: { type: "integer", minimum: 0, description: "Durasi dalam menit" },
    tujuan: s("Tujuan 1 sampai 2 kalimat"), langkah: arr({ type: "string" }, "Langkah terurut", 1), tugas: s("Tugas yang jelas"),
    interaktif: { type: "boolean", description: "true bila memakai elemen interaktif digital" }, padananCetak: s("Padanan cetak bila interaktif; kosong bila tidak"),
  }), "1 sampai 4 aktivitas dalam subunit ini (mis. 1.1.A dan 1.1.B); minimal satu lengkap", 1, 4),
  formatif: arr(soal, "Latihan formatif 3 sampai 8 soal: maks 50% pg/bs, min 1 uraian, min 1 penerapan", 3, 8),
  refleksi: arr({ type: "string" }, "Refleksi pribadi 2 sampai 3 pertanyaan", 2, 3),
  tugasRumah: s("Tugas rumah; boleh kosong (subunit pertama boleh tanpa)"),
  nilaiIslami: arr({ type: "string" }, "Titik integrasi nilai Islami (0 sampai 2), catatan penyusun"),
  pakWujud: s("Catatan penyusun: di mana nilai PAK muncul; kosong bila Elemen PAK kosong"),
};
export const SCHEMA_SUBUNIT = obj(SUBUNIT_PROPS);

export const SCHEMA_RENCANA = obj({
  judul: s("Judul unit yang ramah siswa"),
  pengantar: obj({ salam: s("Salam dan sapaan hangat"), tentang: s("Unit ini membahas apa"), mengapa: s("Mengapa penting"), caraPakai: s("Cara menggunakan modul"), tujuan: s("Tujuan unit dalam bahasa siswa"), produk: s("Pengumuman Produk Belajar: 'Di akhir unit ini, kamu akan membuat ...'") }),
  produk: obj({ jenis: s("Jenis produk belajar"), deskripsi: s("Deskripsi karya untuk siswa"), mulaiSubunit: { type: "integer", minimum: 2, description: "Subunit tempat produk mulai dikerjakan (bukan yang pertama)" }, rincian: arr(obj({ judul: s("Mis. Gambaran Umum, Tujuan dan Sasaran, Strategi"), isi: s("Isi bagian") }), "Halaman Projek; boleh kosong") }),
  dimensiFokus: arr(obj({ nama: { type: "string", enum: DIMENSI_NAMA, description: "Nama dimensi" }, wujud: s("Tugas atau aktivitas konkret yang mewujudkannya") }), "2 sampai 4 dimensi", 2, 4),
  asesmenAwal: obj({ soal: arr(soal, "4 sampai 8 soal diagnostik dengan jawaban benar/salah; tidak terbuka", 4, 8), motivasi: s("Paragraf penutup yang menyatakan jawaban tidak dinilai") }),
  asesmenAkhir: arr(soal, "Latihan akhir unit; minimal 1 soal uraian atau penerapan", 3, 6),
  refleksiAkhir: arr({ type: "string" }, "3 sampai 5 pertanyaan refleksi akhir unit", 3, 5),
  glosarium: arr(obj({ istilah: s("Istilah"), arti: s("Penjelasan sederhana") }), "Glosarium; boleh kosong"),
  rencana: arr(obj({
    judul: s("Judul subunit"), peran: { type: "string", enum: ["pengenalan", "pendalaman", "penerapan"], description: "Peran subunit dalam unit" },
    aktivitasJenis: { type: "string", enum: AKT, description: "Jenis aktivitas utama; BERBEDA antar-subunit" },
    komposisiFormatif: arr({ type: "string", enum: JENIS }, "Jenis-jenis soal formatif subunit ini; komposisi berbeda antar-subunit", 3, 8), ide: s("Gagasan isi subunit dan hubungannya dengan tangga"),
  }), "Satu entri per tangga, persis sebanyak tangga", 1, 8),
});

const R = SCHEMA_RENCANA.properties as Record<string, J>;
const partial = (o: J) => ({ type: "object", properties: (o as { properties: Record<string, J> }).properties, required: [] as string[] });
export const SCHEMA_PATCH = obj({
  pengantar: partial(R.pengantar), produk: partial(R.produk), dimensiFokus: R.dimensiFokus, asesmenAwal: R.asesmenAwal, asesmenAkhir: R.asesmenAkhir, refleksiAkhir: R.refleksiAkhir,
  subunit: arr(obj({ index: { type: "integer", minimum: 1, description: "Nomor subunit (mulai 1) yang diganti UTUH" }, ...SUBUNIT_PROPS }, ["index"]), "Subunit yang diperbaiki; tiap entri menggantikan subunit itu secara utuh"),
}, []);

export const TOOLS = {
  rencana: { name: "susun_rencana_unit", description: "Menyerahkan rencana unit: pengantar, produk, dimensi, asesmen awal dan akhir, refleksi akhir, glosarium, dan rencana tiap subunit.", schema: SCHEMA_RENCANA },
  subunit: { name: "susun_subunit", description: "Menyerahkan satu subunit lengkap untuk modul siswa.", schema: SCHEMA_SUBUNIT },
  patch: { name: "perbaiki_modul", description: "Menyerahkan bagian modul yang diperbaiki; subunit yang diganti diserahkan utuh beserta nomornya.", schema: SCHEMA_PATCH },
} as const;
