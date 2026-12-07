# Struktur Kelasku (target awal: guru SD)

## Rute
```
/                      → diarahkan ke /app (landing publik menyusul)
/login
/app                   Beranda
/app/kelas             Kelas & siswa
/app/perencanaan/tujuan | rencana | modul
/app/asesmen
/app/nilai
/app/dokumen
/app/pengaturan
(kelak) /siswa/...     portal siswa untuk LMS
```

## Model data (Firestore)
Semua di bawah `workspaces/{ws}`; `ws` = uid guru untuk ruang kerja pribadi.
```
workspaces/{ws}            name, ownerId, plan, school{nama, alamat, kepalaSekolah}, activeYear{label, semester}
  members/{uid}            role: owner | teacher | student
  classes/{id}             name ("5A"), grade (5), fase ("C"), yearLabel
  students/{id}            classId, name, nis, nisn, gender (L/P)  ← data minimal; data anak dijaga ketat (DATA-3)
  subjects/{id}            name                          ← guru kelas SD: banyak mapel per kelas
  objectives/{id}          subjectId, grade, semester, text (tujuan pembelajaran)
  plans/{id}               classId, subjectId, objectiveIds[], isi rencana, status: draft | final
  modules/{id}             planId, isi modul
  assessments/{id}         moduleId, objectiveIds[], jenis, butir
  scores/{id}              assessmentId, studentId, objectiveId, nilai
```
Prinsip: dokumen menyimpan **ID rujukan** ke induknya, bukan salinan teks.
Setiap koleksi baru wajib masuk `firestore.rules` (RULES-2).

## Kekhasan guru SD
- Satu guru kelas mengajar banyak mata pelajaran pada satu rombel; mata pelajaran dipilih di dalam kelas, bukan sebaliknya.
- Fase dan kelas menentukan daftar tujuan pembelajaran yang ditawarkan.
- Data siswa adalah data anak: simpan seperlunya (nama, NIS), jangan menambah kolom pribadi tanpa alasan kuat.

## Jalur ke LMS
Kelas dan siswa yang sama dipakai LMS: siswa punya akun yang ditautkan ke `students/{id}`; modul "diterbitkan" ke kelas;
asesmen dikerjakan siswa dan hasilnya langsung masuk `scores`.

## Revisi 0.4.0: model perencanaan (setelah mempelajari Buku Saku)
Model awal (`objectives` berisi teks) terlalu sederhana. Arah berikutnya, dibangun bertahap dan tiap koleksi baru wajib masuk `firestore.rules` (RULES-2):
```
src/data/cp.json              Bank CP (statis, bukan Firestore)
workspaces/{ws}               + school{...}, teacher{...}, profile{lokasi, digital}     [sudah ada, 0.4.0]
classes/{id}                  + profile{kemampuan, kesenjangan, percayaDiri}            [sudah ada, 0.4.0]
cpAnalyses/{id}               bedah CP per elemen: temuan, risiko template, usulan pemisahan
tp/{id}                       kompetensi operasional (KKO, objek, konten), JP, tahapan proses (>=4),
                              cara asesmen + yang dihindari, rujukan elemen CP, kelas, status
atp/{id}                      urutan TP per kelas + relasi (prasyarat, pengulangan lintas kelas)
scaffolds/{id}                tangga pertemuan per TP, minimal 2 alternatif, berbasis profil
rpm/{id}                      satu RPM per pertemuan: A-D terstruktur (bukan teks bebas) agar dapat divalidasi
```
Prinsip: RPM disimpan sebagai data terstruktur (baris kegiatan dengan waktu, tabel adaptasi, kriteria tiga tingkat, rubrik), sehingga ceklis mutu dapat dijalankan otomatis dan dokumen resmi (Word) dibuat dari data, bukan sebaliknya.

## Revisi 0.6.0: ATP
ATP tidak dibuat sebagai koleksi terpisah. Datanya melekat pada dokumen TP agar relasi (prasyarat, urutan) tidak bisa yatim dari TP-nya:
```
tp/{id}.atp = { urutan, alasan, prasyarat[tp id], kontinuitas: tuntas | diperdalam, catatan }
```
Alur satu fase = semua TP dengan `mapelId` yang sama dan `grade` dalam fase itu. Koleksi `atp/{id}` pada rencana 0.4.0 tidak dipakai.

## Revisi 0.7.0: tangga pertemuan
```
scaffolds/{tpId}_{classId}   analisis{kkoMakna, buktiTercapai, bukanTermasuk, prasyarat, materiTerpilih, alasanMateri, konten[]},
                             diagnostik{tugas, caraMembaca, keputusanAwal},
                             alternatif[{nama, jenis, rasional, uji{sederhana,fondasi,cukup}, tangga[{kompetensi, materi, mengapa,
                               tandaBerhasil, bobot, bantuan, skala, media, persiapanGuru, kalimatPembuka, diamati, jikaBelum}]}],
                             inti{kompetensi, materiPuncak, bentukAsesmen, instrumen}, rangsangan, objekPengamatan,
                             jpPerPertemuan, profilHash, status
```
`profilHash` menyimpan ringkasan jawaban profil saat tangga terakhir disimpan; bila profil berubah, telaah memberi peringatan SC-07. Koleksi `rpm` (berikutnya) akan merujuk satu tangga (`scaffoldId`) dan satu pertemuan di dalamnya.

## Revisi 0.8.0: RPM, pustaka, admin
```
workspaces/{ws}/rpm/{id}     RpmFields + status (draf|siap) + sumber{libraryId}?   (milik guru)
rpmLibrary/{id}              RpmFields + status (draf|terbit) + judul + updatedBy   (global; admin menulis, guru membaca yang terbit)
RpmFields                    identitas, a{peserta didik, materi}, b{CP, TP tahunan/harian, indikator, 8 dimensi, praktik, kemitraan, lingkungan},
                             c{5 tabel kegiatan (waktu, kegiatan, catatan), adaptasi 3 kategori x 3 tahap inti, catatan PAK},
                             d{diagnostik, formatif 3 tingkat, sumatif, rubrik pengetahuan/kinerja, observasi, KKTP}, konfirmasi (audit mandiri)
```
Peran: custom claim `admin: true` pada token Auth (bukan dokumen Firestore). AI (0.9.0) berjalan di Cloud Functions, hanya dapat dipanggil admin, menulis ke `rpmLibrary` berstatus draf, dan keluarannya wajib lolos `lintRpm` sebelum bisa diterbitkan.

## Revisi 0.9.0: AI
```
functions/                   Cloud Function generateRpm (Node 22), dibundel esbuild dari ../src (rpm, rpm-ai, tp, profil)
functions/prompts/           tiga Buku Saku sebagai instruksi sistem berversi
rpmLibrary/{id}.ai           { model, promptVersion, repaired, adjustedTime, remaining[kode temuan], usage } + createdBy
aiUsage/{uid}_{yyyy-mm-dd}   { count } kuota harian; hanya ditulis fungsi (Admin SDK), tertutup bagi klien oleh rules
```
Alur: klien admin -> `generateRpm` (cek claim, validasi, kuota) -> A+B -> C dan D paralel -> rakit -> `lintRpm` -> satu perbaikan -> simpan draf pustaka -> admin meninjau dan menerbitkan.

## Revisi 0.10.0: modul siswa
```
workspaces/{ws}/modul/{id}   ModulFields + status (draf|siap) + sumber{libraryId}?   (milik guru)
modulLibrary/{id}            ModulFields + status (draf|terbit)                      (global; admin menulis, guru membaca yang terbit)
ModulFields                  mapelId, grade, semester, judul, format (cetak|digital|keduanya), tpId, jumlahTangga, elemenPak (catatan guru),
                             dimensiFokus[{nama, wujud}], pengantar{6 bagian}, asesmenAwal{soal[], motivasi},
                             subunit[{judul, orientasi, jembatan, pemantik[], bacaan[], aktivitas{...}, formatif[Soal], refleksi[], tugasRumah, nilaiIslami[], pakWujud}],
                             asesmenAkhir[Soal], produk{jenis, deskripsi, mulaiSubunit}, refleksiAkhir[], glosarium[], pintuMasuk{4 centang}
Soal                         { jenis: pg|bs|isian|uraian|penerapan|cocok, teks, opsi, kunci(hanya guru) }
workspaces/{ws}.school.islami  boolean (bawaan true): menyalakan integrasi nilai Islami pada modul
```
Pipeline akhir: CP -> TP -> ATP -> tangga scaffolding -> (RPM untuk guru) dan modul siswa. Modul siswa mengambil jumlah subunit dari alternatif tangga yang dipilih.

## Revisi 0.11.0: AI modul
```
functions/generateModul      rencana unit -> subunit paralel -> rakit -> enforcePolicy -> lintModul -> 1 perbaikan -> modulLibrary (draf)
modulLibrary/{id}.ai         { model, promptVersion, repaired, remaining[kode temuan], usage } + createdBy
Template modul               lembar Isi (kode), Dimensi, Subunit (nomor), Isi Subunit (satu baris per butir), Soal (bagian + jenis)
```
Kuota `aiUsage/{uid}_{tanggal}` dibagi bersama RPM dan modul.

## Revisi 0.13.0: akses AI per akun
```
ai-access/policy.ts          resolveEntitlement, checkQuota, periodKeys (WIB), validateAccessInput (murni, teruji)
functions/requireAiAccess    pemilik terverifikasi atau aiAccess/{uid} aktif untuk fitur; kuota harian+bulanan dalam satu transaksi
functions/setAiAccess        admin memberi/mengubah/mencabut akses lewat surel (Auth -> uid)
aiAccess/{uid}               { email, nama, enabled, dailyLimit, monthlyLimit, fitur[rpm|modul|tugas|kuis], catatan }  (tulis hanya fungsi)
aiUsage/{uid}_{hari|bulan}   { kind, period, count, n_rpm, n_modul, tokensIn, tokensOut }       (tulis hanya fungsi; admin baca)
/app/akses-ai                halaman admin (menu Admin > Akses AI; hanya tampilan, penegakan di rules dan fungsi)
```

## Revisi 0.12.0: modul diselaraskan dengan modul acuan
```
Subunit.aktivitas   Aktivitas[] { kode, jenis, judul, durasi(menit), tujuan, langkah[], tugas, interaktif, padananCetak }   (dokumen lama: objek tunggal, dimigrasi)
Soal                + poin, tingkat ("" | lower | middle | higher); jenis: pg, pgk, bs, isian, rumpang, label, uraian, penerapan, cocok
produk              + rincian[{ judul, isi }]      halaman Projek
halamanGuru         { cp, tp[{ kode, teks, asesmen }], materi[] }   halaman untuk guru/pengawas; bukan teks siswa
```
