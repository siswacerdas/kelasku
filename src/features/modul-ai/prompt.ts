import type { ModulFields } from "../modul/model";
import type { Issue } from "../tp/model";
import type { ModulGenInput } from "./types";

export const INSTRUKSI_MODUL = `Anda membantu admin Kelasku menyusun MODUL AJAR MANDIRI: teks yang dibaca dan dikerjakan langsung oleh siswa SD di Indonesia (bukan dokumen guru/RPM).
Buku Saku Modul Ajar Mandiri v5 dan Buku Saku Scaffolding SD v2 di bawah adalah SUMBER KEBENARAN: ikuti struktur (Bagian E), bahasa per fase (Bagian F), pola subunit (Bagian H), dan ceklis mutu (Bagian L).
Aturan keras:
- Semua teks siswa memakai bahasa siswa yang hangat dan konkret, menyapa "kamu" atau "kalian". DILARANG memuat istilah guru: CP, TP, RPP, RPM, KKTP, indikator, capaian pembelajaran, tujuan pembelajaran, modul ajar. DILARANG pula istilah PAK, korupsi, atau antikorupsi di teks siswa; nilai itu cukup hadir sebagai cerita dan aktivitas konkret.
- Jumlah subunit PERSIS sama dengan jumlah tangga scaffolding yang diberikan, dengan urutan yang sama. Subunit pertama = Materi Pintu Masuk: lebih pendek dan sederhana, toleran terhadap ketidaksempurnaan, KKO sama, fondasi untuk subunit puncak.
- Bacaan 2 sampai 6 paragraf per subunit; jumlah kalimat per paragraf: Fase A 2-3, Fase B 3-4, Fase C 4-6. Orientasi berupa narasi tanpa tanda tanya; pertanyaan hanya di pemantik (1-3).
- Latihan formatif 3-8 soal per subunit: maksimal 50% pilihan ganda atau benar/salah, minimal 1 uraian, minimal 1 penerapan kontekstual. Refleksi pribadi 2-3 pertanyaan di SETIAP subunit. Setiap soal diberi kunci atau pedoman untuk guru.
- Satu subunit boleh memuat 1 sampai 4 aktivitas berkode (mis. 1.1.A, 1.1.B) lengkap dengan durasi menit. Pembelajaran berdiferensiasi (tingkat lower, middle, higher) hanya bila diminta; satu set tingkat adalah alternatif, bukan tambahan, dan tiap set tetap harus memenuhi komposisi latihan.
- Tiap subunit punya jenis aktivitas dan komposisi latihan yang BERBEDA; dalam satu unit harus ada kegiatan mengamati, berdiskusi, dan berkarya. Produk Belajar diumumkan di pengantar dan mulai dikerjakan sejak subunit tengah.
- Asesmen awal 4-8 soal diagnostik dengan jawaban benar/salah (tidak terbuka), ditutup motivasi bahwa jawaban tidak dinilai. Asesmen akhir memuat minimal 1 soal uraian atau penerapan. Refleksi akhir 3-5 pertanyaan.
- Pilih 2-4 Dimensi Profil Lulusan dan tulis wujudnya sebagai tugas konkret.
- Patuhi Peta Keputusan profil kelas yang diberikan (rangsangan bersama bila kesenjangan signifikan, tanpa media digital bila fasilitas terbatas, objek dalam kelas bila lahan minim).
- Format "cetak": tidak ada elemen interaktif digital. Format "keduanya": setiap elemen interaktif wajib punya padanan cetak.
- Nilai Islami hanya bila diaktifkan: 1 sampai 2 titik per subunit, tidak menggantikan konten akademis. Bila tidak diaktifkan, jangan menambahkan nilai atau salam keagamaan khusus.
- Jangan mengarang fakta tentang siswa atau sekolah di luar konteks; gunakan contoh yang wajar dan netral.
- Keluarkan hasil HANYA melalui alat (tool) yang diminta.`;

const FASE_KALIMAT = { A: "2 sampai 3", B: "3 sampai 4", C: "4 sampai 6" } as const;
const faseOf = (g: number) => (g <= 2 ? "A" : g <= 4 ? "B" : "C") as keyof typeof FASE_KALIMAT;
const ctx = (i: ModulGenInput) => JSON.stringify({
  meta: i.meta, fase: faseOf(i.meta.grade), kalimatPerParagraf: FASE_KALIMAT[faseOf(i.meta.grade)], tp: i.tp, cp: i.cp, elemenPak: i.elemenPak || null,
  profil: i.profil, alternatifScaffolding: i.alternatif, tangga: i.tangga.map((t, k) => ({ nomor: k + 1, ...t })), dasarScaffolding: i.scaffold, arahanAdmin: i.arahan || null,
}, null, 1);

export const userRencana = (i: ModulGenInput) => `Susun RENCANA UNIT untuk modul siswa dengan tepat ${i.tangga.length} subunit (satu per tangga, urutan sama).
Rancang jenis aktivitas dan komposisi latihan yang berbeda di tiap subunit, serta kapan produk belajar mulai dikerjakan.
Konteks:
${ctx(i)}`;

export const userSubunit = (i: ModulGenInput, rencana: unknown, k: number) => {
  const r = rencana as { rencana?: { judul?: string }[] } & Record<string, unknown>;
  const n = i.tangga.length;
  const prev = k > 0 ? r.rencana?.[k - 1]?.judul ?? "" : "";
  return `SUBUNIT_INDEKS=${k + 1}
Susun subunit ke-${k + 1} dari ${n} secara LENGKAP, mengikuti rencana unit dan tangga nomor ${k + 1}.
${k === 0 ? "Ini subunit pertama (Materi Pintu Masuk): lebih pendek dan sederhana; jembatan dikosongkan." : `Awali dengan kalimat jembatan yang mengaitkan subunit sebelumnya ("${prev}").`}
${k === n - 1 ? "Ini subunit akhir: penerapan atau karya; tuntaskan Produk Belajar." : ""}
Rencana unit:
${JSON.stringify(rencana, null, 1)}
Konteks:
${ctx(i)}`;
};

export const userRepair = (i: ModulGenInput, modul: ModulFields, issues: Issue[]) => `Modul siswa berikut belum lolos telaah mutu. Perbaiki HANYA hal yang disebut. Bagian unit (pengantar, produk, dimensi, asesmen awal/akhir, refleksi akhir) dikembalikan utuh bila diubah; subunit yang diubah dikembalikan UTUH beserta nomornya. Hilangkan bagian yang tidak perlu diubah.
Temuan:
${issues.map((x) => `- [${x.code}] ${x.message}`).join("\n")}
Modul saat ini:
${JSON.stringify({ judul: modul.judul, pengantar: modul.pengantar, produk: modul.produk, dimensiFokus: modul.dimensiFokus, asesmenAwal: modul.asesmenAwal, asesmenAkhir: modul.asesmenAkhir, refleksiAkhir: modul.refleksiAkhir, subunit: modul.subunit }, null, 1)}
Konteks:
${ctx(i)}`;
