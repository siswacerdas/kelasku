# Changelog Kelasku

Aturan: setiap fase penting atau perbaikan mencatat **Ditambah / Diubah / Diperbaiki** dan **Cek ulang**
(ID dari `docs/ANTI-REGRESI.md` yang harus diuji ulang setelah perubahan ini). Entri terbaru di atas.

## [0.23.0] – 2026-12-06 – Pengalaman pertama: tombol "Isi data contoh" untuk akun baru
**Latar**: pengguna baru melihat halaman kosong dan harus mengetik banyak sebelum merasakan manfaat Kelasku. Ini juga yang paling menentukan kesan pertama calon pelanggan.

**Ditambah**
- `features/beranda/contoh.ts` (data murni: kelas "5A (contoh)", delapan "Siswa Contoh N", satu TP IPAS kelas 5 tentang perubahan wujud benda), `isiContoh.ts` (membuat kelas, siswa, dan TP berstatus siap lewat jalur penyimpanan biasa), dan `contoh.test.ts` (4 uji: lolos telaah mutu tanpa galat, kelas dan fase sepakat, elemen CP ada di Bank CP, nama jelas rekaan).
- Tombol "Isi data contoh" di kartu Langkah berikutnya, hanya tampil saat kelas dan TP masih kosong, dengan keterangan dan penanganan galat.

**Cek ulang**: UI-14 (baru), alur setelah data contoh terisi (Beranda berpindah ke "Susun tangga", jejak berubah), hapus kelas contoh dan TP contoh, aturan Firestore untuk menulis kelas, siswa, dan TP (tidak berubah), dan perilaku jika tombol ditekan dua kali (tombol dinonaktifkan selama mengisi).

**Teruji**: `tsc`, `npm test` (209 uji), `npm run build`; tangkapan layar nyata Beranda akun baru (PC dan HP).

**Belum teruji**: penulisan ke Firestore sungguhan oleh tombol ini (di lingkungan pengembangan Firestore diganti data contoh), tampilan setelah data terisi dengan data nyata, dan kasus gagal di tengah (kelas jadi tetapi TP belum).

**Belum dikerjakan**: dialog konfirmasi hapus sebagai lembar, mode gelap, halaman Nilai dan Dokumen sungguhan, Bank soal.

## [0.22.0] – 2026-12-06 – Tema meja tahap 2: Pengaturan, editor, Kelas, dan palet perintah (Ctrl+K)
**Latar**: lanjutan overhaul 0.21.0 setelah pemilik menilai hasilnya "jauh lebih baik". Tahap ini menyelesaikan halaman tempat guru paling lama bekerja, dan menambah pintasan keyboard.

**Ide visual**: Pengaturan sebagai Pengaturan Sistem macOS (kartu dan sakelar); editor dengan band bagian; palet pencarian bergaya Spotlight.

**Ditambah**
- `components/PaletPerintah.tsx` dan `app/palet.ts` (5 uji): Ctrl+K atau Cmd+K membuka pencarian halaman dengan istilah guru (atp, cp, rapor, ulangan); tombol "Cari halaman" di sidebar dan ikon cari di bar atas HP.
- `components/Sakelar.tsx` (peran `switch`).

**Diubah**
- `PengaturanPage`: dua kartu, sakelar untuk "Integrasikan nilai Islami".
- `RpmEditor`, `ModulEditor`, `ScaffoldEditor`: tombol Kembali berikon, band bagian, judul dan catatan segar, ceklis mutu dengan garis halus.
- Seluruh pilihan bersegmen (RPM, modul, tangga, ATP, TP, profil) memakai keadaan terpilih hijau dan bingkai tipis (5 berkas).
- `KelasPage`, `StudentList`, `AddStudentsPanel`: daftar kelas kelompok berpil, keadaan kosong siswa dengan `EmptyState`, panel tambah siswa berupa kartu.

**Diperbaiki**: aturan fokus tema berada di luar lapisan CSS sehingga `outline-none` tidak bisa menimpanya (tampak kotak hijau di kolom cari). Kini di `@layer base`.

**Cek ulang**: UI-12, UI-13 (baru), LAYOUT-1 sampai LAYOUT-6 untuk Pengaturan, Kelas, dan editor (360, 1440, 1920, 2560 px), navigasi keyboard penuh pada palet (panah, Enter, Esc), fokus kembali ke tombol asal setelah palet ditutup, sakelar dengan keyboard (Spasi), simpan Pengaturan (isian dan sakelar), pilihan bersegmen pada semua editor.

**Teruji**: `tsc`, `npm test` (205 uji), `npm run build`; tangkapan layar nyata palet (pencarian "atp"), Pengaturan, editor RPM dan modul, Kelas (kosong dan penuh), dan Tujuan pada 2560 px.

**Belum teruji**: palet dengan pembaca layar, Ctrl+K pada peramban yang memakainya untuk fokus bilah cari (Firefox: dicegat dengan `preventDefault`, perlu dicoba), editor tangga dan halaman Alur secara visual setelah perubahan, serta penyimpanan Pengaturan di Firestore sungguhan.

**Belum dikerjakan**: dialog konfirmasi sebagai lembar, mode gelap, tabel siswa dengan baris berselang, halaman Nilai dan Dokumen sesungguhnya, dan Bank soal.

## [0.21.0] – 2026-12-06 – Tema meja: overhaul tampilan seluruh aplikasi (referensi macOS)
**Latar**: pemilik menilai isi aplikasi sangat generik, tidak profesional, dan membuat malas mengurusinya; meminta overhaul seluruh desain dengan tampilan macOS sebagai referensi. Rincian prinsip dan diagnosis di `docs/DESAIN.md` (Revisi 0.21.0).

**Ide visual**: aplikasi sebagai jendela macOS di atas meja: sidebar terang berikon, toolbar lengket, kartu dan daftar berkelompok, tombol beraksen hijau; jahitan jejak dan kuning kapur dipertahankan sebagai ciri Kelasku.

**Ditambah**
- Lapisan desain bersama di `index.css`: token (`meja`, `sisi`, `aksen`, `garis`), `.tema-meja`, dan kelas komponen `.btn`, `.isian`, `.kartu`, `.lencana`.
- `components/Ikon.tsx` (lucide-react), `components/tata.ts` (padding bersama), data `ikon` pada setiap butir menu (`nav.ts`), uji `Ikon.test.ts`.
- **Dependensi baru: `lucide-react`** (tertulis di `package.json`). Jalankan `npm install` setelah menyalin; commit `package-lock.json` yang berubah.
- Huruf Inter ditambahkan di `index.html`.

**Diubah**
- `AppShell` ditulis ulang: jendela membulat setinggi layar (PC), isi bergulir di dalam jendela, sidebar terang berikon dengan pil aktif hijau dan grup Perencanaan berjahit, blok pengguna, bar atas dan menu bawah berikon (HP).
- `PageHeader` menjadi toolbar lengket berlatar kabut; `BarisDokumen` dan daftar TP, RPM, modul, dan asesmen menjadi daftar berkelompok dalam kartu; status Siap/Draf/Terbit menjadi lencana; tab RPM dan Modul menjadi kontrol bersegmen; pilihan profil memakai aksen hijau; Beranda dirancang ulang sebagai tiga kartu.
- 61 pemakaian gaya lama (22 tombol utama, 20 tombol bingkai, 19 isian) dimigrasikan secara terprogram ke kelas komponen; aturan tebal 2 sampai 4 px diganti garis halus.
- `ModulPreview` mempertahankan huruf dokumen (Public Sans dan Bricolage) walau memakai tema baru.

**Cek ulang**: UI-12 (baru), UI-2, UI-4, UI-6, UI-7, LAYOUT-1 sampai LAYOUT-6 pada semua halaman aplikasi (360, 1440, 1920 px), **cetak dan simpan PDF modul**, perilaku tombol Buka, Gunakan, Ubah, Terbitkan, Hapus (RPM dan Modul), tab RPM dan Modul, pindah halaman mengembalikan isi ke atas, tautan jangkar `#ceklis-modul`, sidebar dengan banyak butir (admin).

**Teruji**: `tsc`, `npm test` (199 uji), `npm run build`; tangkapan layar nyata Beranda, Tujuan, Pengaturan, RPM (PC) dan Beranda (HP); uji PDF pratinjau modul: 16 halaman, tanpa sidebar atau toolbar, sampul putih polos.

**Belum teruji**: editor RPM, modul, dan tangga dengan tema baru (isian padat), halaman Kelas dan Alur setelah migrasi, dialog dan konfirmasi hapus, tampilan 1920 dan 2560 px, serta pemakaian lama di peramban Safari dan Firefox.

**Belum dikerjakan (tahap berikutnya)**: Pengaturan bergaya Pengaturan Sistem dengan sakelar; editor padat; dialog sebagai lembar; palet perintah Ctrl+K; mode gelap; keadaan kosong dan tabel yang disegarkan.

## [0.20.2] – 2026-12-06 – Catatan deploy: cara memberi izin tanpa memasang gcloud
**Latar**: pemilik menjalankan perintah pemeriksaan dan mendapat "gcloud is not recognized". Perintah pemberian peran di 0.20.1 ternyata tidak pernah berjalan, dan log Cloud Build menyatakan akun Compute Engine tidak boleh menulis log (`logging.logEntries.create`).

**Diperbaiki (dokumen)**: README langkah 3 menyebut Cloud Shell (terminal bawaan Console, `gcloud` sudah ada dan sudah masuk) dengan skrip bash, dan jalur IAM > Grant access; PowerShell hanya bila gcloud terpasang.

**Cek ulang**: DEPLOY-3. **Belum teruji**: pemberian peran dan deploy ulang di proyek pemilik.

## [0.20.1] – 2026-12-06 – Catatan deploy: izin pembangun fungsi dilengkapi
**Latar**: deploy fungsi gagal lagi dengan "missing permission on the build service account", tepat setelah `setAiAccess` ditambahkan dan `generateRpm` dan `generateModul` diperbarui. Build lokal dan unggah lolos; yang gagal Cloud Build di Google.

**Penyebab**: bukan kode. Akun Compute Engine bawaan (`236087174847-compute@developer.gserviceaccount.com`) yang dipakai Cloud Build proyek baru belum punya peran pembangun yang lengkap. Fungsi lama tampil "updating" karena pembuatan sebelumnya gagal dan meninggalkan fungsi berstatus gagal.

**Diperbaiki (dokumen)**: README langkah 3 memuat daftar peran lengkap (sesuai dokumentasi Google: `cloudbuild.builds.builder`, `logging.logWriter`, `artifactregistry.writer`, `run.builder`, ditambah `storage.objectViewer`, `datastore.user`, `firebaseauth.viewer`), perintah PowerShell, cara memeriksa, dan cara membaca log Cloud Build untuk menemukan izin yang masih kurang.

**Cek ulang**: DEPLOY-3. **Belum teruji**: pemberian peran dan deploy ulang di proyek pemilik (di luar jangkauan lingkungan pengembangan).

## [0.20.0] – 2026-12-06 – Halaman masuk, menu Asesmen (bank soal, lembar kerja, tugas, kuis), dan perbaikan Pengaturan
**Latar**: setelah halaman depan, pemilik meminta halaman masuk dan halaman lain dirapikan, serta menu Asesmen disusun: isinya lembar kerja, tugas, kuis, dan bank soal; tugas dan kuis kelak berfungsi seperti LMS untuk guru Premium. Audit tangkapan layar menemukan satu cacat nyata di Pengaturan.

**Ide visual**
- **Masuk**: papan tulis hijau, kartu krem berisi tombol, gambar aplikasi di atas papan kuning (selaras halaman depan).
- **Asesmen**: bank soal sebagai sumber dengan tiga turunan (lembar kerja, tugas, kuis); Premium bertanda kuning; `AsesmenMini` seperti jejak pada perencanaan.

**Ditambah**
- `app/asesmen.ts` (sumber tunggal menu, ringkasan, dan halaman anak; 4 uji), `pages/AsesmenPage.tsx` (ringkasan dan empat halaman anak), rute `/app/asesmen/bank-soal|lembar-kerja|tugas|kuis`, `components/AsesmenMini.tsx`, `components/Papan.tsx` (diekstrak dari halaman depan).
- Kerangka akses Premium untuk tampilan: `features/akses/useAkses.ts`, `subscribeOwnAccess`, panel Premium pada halaman Tugas dan Kuis (status akun: aktif atau belum). Fitur LMS `tugas` dan `kuis` ditambahkan ke `aiAccess/{uid}.fitur` (`AKSES_FEATURES`, `LMS_FEATURES`, `punyaFitur`; 2 uji baru).
- Sidebar: grup "Asesmen" (judulnya menaut ke ringkasan) dengan tanda Premium pada Tugas dan Kuis.

**Diubah**
- `LoginPage` dirancang ulang; `PlaceholderPage` ditulis ulang (label Segera, daftar isi, bayangan lembar, panel Premium) dan dipakai Asesmen, Nilai, Dokumen.
- Halaman "Akses AI" menjadi **"Akses premium"**: fitur dikelompokkan (penyusun AI, LMS); batas harian dan bulanan berlabel khusus AI. Beranda: "Menyusul" menaut ke ringkasan Asesmen.
- Sidebar dirapatkan agar menu bertambah empat butir tetap muat (guru sampai tinggi 800 px, admin 900 px).

**Diperbaiki**: Pengaturan > Profil sekolah: pilihan jawaban tergencet dan teks terpotong ("Pinggira") pada layar 1440 px; kini memakai container query.

**Cek ulang**: AI-5 (fitur LMS tidak memengaruhi fungsi AI), UI-4, UI-11 (baru), LAYOUT-1 sampai LAYOUT-6 untuk Masuk, Asesmen, Pengaturan, dan Kelas (360, 1440, 1920 px), ROLE-1.

**Deploy**: `functions/` bundel memuat kebijakan akses, jadi **`setAiAccess` harus di-deploy ulang** (`firebase deploy --only functions:setAiAccess,functions:generateRpm,functions:generateModul`) agar admin dapat memberi akses `tugas` dan `kuis`; tanpa itu fungsi lama menolak fitur tersebut. Aturan Firestore tidak berubah.

**Teruji**: `tsc`, `npm test`, `npm run build`, `npm --prefix functions run build`; tangkapan layar nyata Masuk (PC dan HP), Pengaturan, ringkasan Asesmen, halaman Tugas (akun guru), halaman Kuis (admin, tinggi 800 px).

**Belum teruji**: tampilan panel Premium untuk akun yang sudah diberi akses (hanya jalur admin dan jalur belum-Premium yang dipotret), tampilan HP halaman anak Asesmen, dan pemberian akses `tugas` dan `kuis` lewat halaman Akses premium setelah deploy ulang.

**Belum dikerjakan**: isi nyata Bank soal, Lembar kerja, Tugas, dan Kuis; Nilai dan Dokumen masih "Segera"; halaman Kelas (daftar siswa kosong) dan Alur belum memakai `EmptyState` penuh; kebijakan akses LMS di server dan model data kelas daring (tahap LMS).

## [0.19.0] – 2026-12-06 – Halaman depan sebagai halaman penjualan, dengan bingkai gambar
**Latar**: pemilik menilai perubahan 0.17.0 hanya menyentuh huruf, sedangkan warna dan tata letak belum cukup baik; yang seharusnya dijual adalah kalimat pembujuk dan tangkapan layar, bukan penjelasan rinci; dan meminta bingkai agar gambar dapat dipasang kemudian.

**Ide visual**: papan tulis hijau gelap dengan penekanan kuning kapur, lalu blok warna berganti (krem, kuning lembut, ink) dengan tangkapan layar besar berpapan warna ber-offset. Satu bujukan per bagian: catatan tangan, judul pendek, satu kalimat, satu gambar.

**Ditambah**
- `components/FrameGambar.tsx` (jendela peramban dan bingkai ponsel, rasio terkunci, petunjuk bila kosong atau gagal dimuat), `app/gambar.ts` (enam slot) dan `gambar.test.ts` (3 uji).
- Enam gambar di `public/gambar/` (`hero`, `terisi`, `langkah`, `cetak`, `hp1`, `hp2`; 44 sampai 71 KB), dari aplikasi sungguhan dengan data contoh, tampilan guru biasa.
- Token warna `krem` dan `kapur-muda`. README: cara mengganti gambar.

**Diubah**
- `LandingPage` ditulis ulang sebagai halaman penjualan (hero, empat bujukan bergambar, harga, ajakan akhir). Dibuang dari halaman depan: jejak tujuh langkah, daftar tersedia/menyusul, bagian masalah berkas, dan peragaan ketik sekali (peragaan tetap di halaman masuk). Kalimat "berhari-hari jadi sesore" tidak dipakai karena tidak terbukti.
- `PaketHarga`: kartu Gratis berlatar krem agar kontras di atas kertas.

**Dihapus**: folder `public/cuplikan/` (diganti `public/gambar/`). **Hapus folder itu di komputer Anda.**

**Cek ulang**: UI-9, UI-10 (baru), LAYOUT-1 sampai LAYOUT-6 untuk halaman depan (360, 1440, 1920, 2560 px), kontras teks kuning di atas ink dan ink di atas kuning, mengganti satu gambar lalu memuat ulang, DEV-6.

**Teruji**: `tsc`, `npm test`, `npm run build` (gambar masuk ke `dist/gambar`); tangkapan layar nyata halaman depan penuh (PC dan HP) dan hero (1440, 2560).

**Belum teruji**: kontras warna dengan alat otomatis, pemasangan gambar baru buatan pemilik, tampilan di perangkat sungguhan.

**Belum dikerjakan**: gambar Open Graph, FAQ, testimoni (menunggu pengguna nyata), Kebijakan Privasi dan Syarat, harga Premium (menunggu keputusan pemilik).

## [0.18.1] – 2026-12-06 – Paket kumulatif tampilan (perbaikan galat `Failed to resolve import ../app/demo`)
**Latar**: `npm run dev` gagal karena `src/app/demo.ts` tidak ada di komputer pemilik. Berkas itu dikirim di paket 0.17.0, sedangkan paket 0.18.0 (cuplikan, paket, masuk) bergantung padanya. Direproduksi dengan menghapus berkas itu: `tsc` melaporkan "Cannot find module './demo'".

**Penyebab akar**: paket tampilan dikirim bertingkat (0.14.0 sampai 0.18.0) dan masing-masing hanya memuat berkas yang berubah; satu paket yang terlewat memutus yang berikutnya. Dari sisi saya, paket-paket lama juga tidak lagi tersedia untuk diunduh ulang.

**Diperbaiki**: paket kumulatif memuat SEMUA berkas yang berubah sejak paket 0.13.0 (36 berkas: halaman, komponen, logika jejak dan peragaan, gaya, HTML, gambar cuplikan, dan dokumen), semuanya versi terbaru. Tidak ada perubahan perilaku dibanding 0.18.0.

**Dihapus (pastikan di komputer Anda)**: `src/components/ContohLembar.tsx` dan, bila ada, `src/components/` berkas lama yang tidak ada di daftar paket tidak perlu diubah.

**Cek ulang**: DEV-2, DEV-6 (baru). **Teruji**: `tsc`, `npm test` (189 uji), `npm run build` pada salinan lengkap; galat dikonfirmasi lewat penghapusan sementara `demo.ts`. **Belum teruji**: pemasangan di komputer pemilik.

## [0.18.0] – 2026-12-06 – Cuplikan aplikasi, paket, dan halaman masuk selaras
**Latar**: pemilik membagikan template Figma "Educate" sebagai referensi. Hasil telaah (ringkas, rincian di `docs/DESAIN.md`): bentuk tampilannya generik dan tidak ditiru; yang diambil hanya daftar bagian yang berguna untuk situs komersial. Pemilik memilih: cuplikan aplikasi, paket Gratis dan Premium, dan halaman masuk yang selaras.

**Ditambah**
- Bagian "Begini rupa ruang kerjanya" di halaman depan: dua tangkapan layar nyata (`public/cuplikan/beranda.webp` 57 KB, `tujuan.webp` 73 KB), diambil dari tampilan guru biasa dengan data contoh (tanpa menu admin, tanpa nama atau surel asli), dengan `alt` yang menjelaskan isinya dan `loading="lazy"`.
- Bagian "Mulai gratis. Tambah AI bila perlu." dengan `components/PaketHarga.tsx` dan `app/paket.ts` (3 uji). **Harga Premium dan kuota belum diisi** (tampil "Segera diumumkan"); paket Premium bertanda "Segera dibuka" tanpa tombol beli.
- Tautan menu "Di dalamnya" dan "Paket"; menu tautan halaman depan kini tampil mulai lebar 768 px agar tidak sesak.

**Diubah**
- `LoginPage`: sisi kanan memuat peragaan "ketik sekali" versi ringkas (prop `ringkas` pada `DemoIsiSekali`).

**Dihapus**: `src/components/ContohLembar.tsx` (tidak dipakai lagi). **Hapus berkas itu di komputer Anda** bila masih ada.

**Cek ulang**: UI-3, UI-8, UI-9 (baru), LAYOUT-1 sampai LAYOUT-6 untuk halaman depan dan masuk (360, 1440, 1920 px), ukuran dan kecepatan muat gambar, tautan jangkar menu.

**Teruji**: `tsc`, `npm test` (189 uji), `npm run build` (gambar masuk ke `dist/cuplikan`), tangkapan layar nyata halaman depan penuh dan halaman masuk (PC dan HP).

**Belum teruji**: tampilan bagian paket di HP secara rinci, dan kecepatan muat gambar pada koneksi lambat.

**Menunggu keputusan pemilik**: harga Premium, kuota per bulan, dan kapan Premium dibuka. Premium baru bisa dipakai guru setelah penyimpanan hasil AI ke ruang kerja pribadi dibuat (utang AI-5). **Belum dikerjakan**: FAQ, testimoni (menunggu pengguna nyata), Kebijakan Privasi dan Syarat, gambar Open Graph.

## [0.17.0] – 2026-12-06 – Halaman depan dibangun ulang: peragaan "ketik sekali"
**Latar**: pemilik menilai halaman depan 0.14.0 generik ("cukup membuat orang menutup halaman"). Penilaian saya setuju: komposisi SaaS standar, tanpa masalah yang dikenali guru, klaim hanya tertulis.

**Ide visual**: klaim produk dibuktikan di layar. Pengunjung mengetik satu tujuan pembelajaran dan melihat empat dokumen mengambilnya (ditandai stabilo). Lalu masalah yang dikenali guru (satu perubahan, enam berkas) dan jejak berjahit sebagai jawabannya. Rincian di `docs/DESAIN.md` (Revisi 0.17.0).

**Ditambah**: `components/DemoIsiSekali.tsx`; `app/demo.ts` (murni, 4 uji); kelas `.stabilo` dan `.stabilo-baru`; huruf tulisan tangan `font-tulisan` (Caveat, ditambahkan di `index.html`).

**Diubah**: `LandingPage` ditulis ulang (judul masalah, peragaan, bagian "Masalahnya", jejak, tersedia dan menyusul, penutup). Teks "wali kelas SD", "saat ini gratis dipakai", dan contoh nama berkas adalah draf yang perlu Anda setujui.

**Cek ulang**: UI-3, UI-8 (baru), LAYOUT-1 sampai LAYOUT-6 untuk halaman depan (360, 1440, 1920, 2560 px), uji mengetik di peragaan (huruf besar kecil, spasi ganda, kosong), gerak minimal.

**Teruji**: `tsc`, `npm test`, `npm run build`; tangkapan layar nyata (PC 1440 dan 2560, HP 390) dengan huruf sebenarnya.

**Belum teruji**: mengetik langsung di peramban sungguhan (pengujian hanya berupa tampilan awal dan uji logika), keterbacaan pada layar kecil sesungguhnya, dan reaksi pengunjung asli (sebaiknya tunjukkan ke 3 sampai 5 guru dan catat pada detik berapa mereka berhenti membaca).

**Belum dikerjakan**: halaman masuk masih memakai lembar contoh versi lama; gambar Open Graph; Kebijakan Privasi dan Syarat.

## [0.16.0] – 2026-12-06 – Baris dokumen seragam, pratinjau kertas, keadaan kosong menyeluruh
**Latar**: lanjutan penilaian halaman kerja inti. Temuan: baris RPM dan modul hanya teks dengan tautan kecil, pratinjau modul berupa kotak putih tanpa kesan dokumen, dan keadaan kosong di Alur, Tangga, RPM, Modul masih dua baris teks.

**Ide visual**: dokumen diperlakukan sebagai benda: baris daftar punya aksi utama yang jelas, dan pratinjau modul tampak seperti selembar kertas di atas meja.

**Ditambah**: `components/BarisDokumen.tsx` (slot: keterangan, judul, penanda, ringkasan, aksi utama, aksi lain).

**Diubah**
- `RpmPage` dan `ModulPage`: empat daftar (saya dan pustaka) memakai `BarisDokumen`; "Buka" dan "Gunakan" menjadi tombol berbingkai. Seluruh perilaku (buka, gunakan, ubah, terbitkan, konfirmasi hapus, status, ceklis mutu) dipertahankan karena potongan JSX aslinya dipindah ke slot, tidak ditulis ulang.
- `ModulPreview`: tampilan layar berupa kertas hangat di atas meja; saat cetak tetap putih polos (`print:` pada pembungkus dan lembar). Isi dan huruf dokumen tidak diubah.
- `EmptyState` dipasang di `AlurPage`, `TanggaPage` (dua keadaan, dengan aksi "Tambah kelas" dan "Susun TP"), `RpmPage`, dan `ModulPage`.

**Cek ulang**: UI-2, UI-7 (baru), cetak atau simpan PDF modul (isi tidak boleh bergeser, tidak ada latar abu-abu atau bayangan di hasil cetak), perilaku tombol Buka, Gunakan, Ubah, Terbitkan, Hapus di RPM dan Modul (admin dan guru), LAYOUT-1 sampai LAYOUT-6.

**Teruji**: `tsc`, `npm test` (182 uji), `npm run build`; tangkapan layar nyata daftar RPM, daftar Modul (PC), RPM kosong, dan pratinjau modul di layar.

**Belum teruji**: hasil cetak atau PDF sungguhan setelah perubahan pratinjau (hanya diperiksa lewat aturan `print:`), aksi admin pada pustaka (tidak ada data pustaka di data contoh), dan tampilan HP baris modul.

**Belum dikerjakan**: halaman Pengaturan, editor RPM dan modul, pratinjau RPM, serta halaman placeholder (Asesmen, Nilai, Dokumen).

## [0.15.0] – 2026-12-06 – Halaman kerja: jejak di kepala halaman dan jejak per TP
**Latar**: setelah beranda, halaman kerja inti dinilai dengan data contoh lengkap (TP, alur, tangga, RPM, modul). Temuan: tiap halaman berdiri sendiri, tidak ada tanda posisinya dalam rantai, dan baris TP tidak menunjukkan sampai mana sebuah TP sudah dipakai.

**Ide visual**: jejak berjahit yang sama dengan beranda dibawa ke setiap halaman kerja (posisi halaman) dan ke setiap baris TP (perjalanan TP itu ke hilir).

**Ditambah**
- `components/JejakMini.tsx`: posisi halaman dalam rantai (PC: titik berjahit berlabel; HP: "Langkah N dari 7" dengan tautan sebelumnya dan berikutnya).
- `components/TpJejak.tsx` dan `jejakTp` di `app/jejak.ts` (2 uji): alur (nomor urutan), tangga, RPM, modul per TP.
- `PageHeader` menerima prop `jejak`; dipasang di Kelas, Bank CP, Tujuan, Alur, Tangga, RPM, dan Modul.

**Diubah**
- `features/beranda/useJejakCounts.ts` kini berisi `JejakProvider` (satu set langganan di `AppShell`) dengan `useJejak` dan `useJejakCounts()` tanpa argumen; `DashboardPage` menyesuaikan. Sebelumnya setiap pemakai berlangganan sendiri.
- `TujuanPage`: baris TP dua kolom di layar lebar (isi dan jejak TP), tombol "Ubah" berbingkai.

**Cek ulang**: UI-1, UI-6 (baru), LAYOUT-1 sampai LAYOUT-6 untuk kepala halaman dan baris TP (360, 1920 px), kinerja langganan (satu set saja), DEV-2.

**Teruji**: `tsc`, `npm test`, `npm run build`; tangkapan layar nyata Tujuan (PC dan HP), RPM, dan Tangga dengan data contoh lengkap.

**Belum dikerjakan**: baris daftar RPM dan modul masih pola lama; pratinjau dokumen belum memakai `.lembar`; keadaan kosong halaman Alur, Tangga, RPM, Modul, dan Bank CP belum memakai `EmptyState`; halaman Tangga belum ditinjau ulang secara visual. **Belum teruji**: perilaku dengan banyak TP (puluhan) dan data Firestore sungguhan.

## [0.14.0] – 2026-12-06 – Tampilan: halaman depan, masuk, beranda, sidebar, dan perangkat desain
**Latar**: tampilan dinilai terlalu generik dan kurang meyakinkan untuk produk komersial. Audit memakai tangkapan layar nyata (PC 1440, 1920, 2560 dan HP 390, dengan data contoh) sebelum membangun. Temuan dan keputusan arah ada di `docs/DESAIN.md` (Revisi 0.14.0).

**Ide visual halaman** (aturan DESAIN: tiap halaman baru punya satu ide)
- **Halaman depan `/` (baru)**: pembuka berupa lembar RPM contoh dengan catatan tepi biru pena yang menunjukkan asal tiap bagian; bagian tengah jejak bernomor berjahit; "Sudah tersedia" dan "Menyusul" yang jujur; tanpa harga atau klaim jumlah pengguna.
- **Masuk**: kolom ink berisi tombol, sisi kanan lembar contoh yang sama (bukan slogan di samping tombol).
- **Beranda**: jejak berjahit berstatus dari data ruang kerja, dan satu langkah berikutnya yang besar; di HP langkah berikutnya tampil paling atas.
- **Sidebar**: grup Perencanaan berjahit (urutannya urutan kerja), logo pembatas buku, blok pengguna dengan inisial.

**Ditambah**
- `src/app/jejak.ts` (murni, 4 uji): `JEJAK_STEPS`, `statusOf`, `ringkasan`, `nextStep`.
- Komponen: `Logo`, `Jejak`, `EmptyState`, `ContohLembar`; hook `features/beranda/useJejakCounts.ts` (kelas, TP, ATP, tangga, RPM, modul langsung dari data).
- Token desain: `pena` (biru pulpen), `kertas`, `font-dokumen` (Literata), kelas `.lembar`. `index.html`: judul, deskripsi, Open Graph, `theme-color`, dan huruf Literata.
- `pages/LandingPage.tsx`; rute `/` di `App.tsx`.

**Diubah**
- `LoginPage` dirancang ulang; yang sudah masuk dialihkan ke `/app` (sebelumnya `/`, yang kini halaman depan).
- `DashboardPage` dirancang ulang (tidak lagi blok teks dan daftar alur statis).
- `AppShell`: sidebar dirapatkan, memakai `Logo`, grup berjahit; bar atas HP memakai `Logo`. `nav.ts`: `NavGroup.rantai`.
- `KelasPage` dan `TujuanPage`: keadaan kosong memakai `EmptyState` dengan aksi pertama.

**Diperbaiki**
- Butir "Akses AI" di sidebar terpotong pada tinggi 900 px (dari 0.13.0). Kini seluruh menu muat sampai tinggi 800 px; pada tinggi lebih pendek hanya daftar menu yang bergulir dan blok pengguna tetap terlihat.
- Keadaan kosong tampil patah-patah di HP karena satu kalimat dipecah ke beberapa baris `<p>`. Aturan CSS `.garis-buku > p` kini membuatnya mengalir; berlaku juga untuk halaman lain yang belum diubah (Alur, Tangga, RPM, Modul, CP).

**Cek ulang**: UI-1 sampai UI-5 (baru), LAYOUT-1 sampai LAYOUT-6 untuk halaman depan, masuk, beranda (360, 1920, 2560 px), ROLE-1 (menu Admin), AI-5 (halaman Akses AI tidak berubah), DEV-2.

**Teruji**: `tsc`, `npm test` (180 uji), `npm run build`; tangkapan layar nyata pada Chromium dengan huruf sebenarnya untuk halaman depan (1440, 390, 2560), masuk (1440, 390), beranda dalam tiga keadaan data (kosong, sebagian, lengkap; 1440, 1920, 390), sidebar pada tinggi 700 dan 900, serta Kelas dan Tujuan kosong. Firebase digantikan data contoh, jadi tampilan terkait data nyata (urutan dokumen, nama panjang) belum teruji.

**Belum dikerjakan**: halaman kerja inti (TP, alur, tangga, RPM, modul) masih berpola lama; jejak belum dipasang di kepala halaman kerja; pratinjau dokumen belum memakai `.lembar`; halaman Kebijakan Privasi dan Syarat (perlu sebelum menjual); gambar Open Graph; halaman depan dirender di peramban (SPA), jadi untuk mesin pencari sebaiknya dipertimbangkan prarender kelak. Teks halaman depan ("dikembangkan oleh seorang wali kelas SD", "saat ini gratis dipakai") adalah draf yang perlu Anda setujui.

**Belum teruji**: tampilan di perangkat sungguhan, kontras warna lewat alat otomatis, dan navigasi keyboard penuh.

## [0.13.0] – 2026-12-04 – Akses AI per akun (kerangka premium) dan pembatasan ke pemilik
**Latar**: AI hanya boleh dipakai pemilik (arif.azwar79@gmail.com) untuk saat ini; ke depan admin harus dapat menentukan akun mana yang boleh memakai AI (pengguna premium) dengan batas pemakaian. Deploy `generateModul`/`generateRpm` juga gagal di Cloud Build.

**Galat deploy (bukan kode)**: "Could not build the function due to a missing permission on the build service account". Proyek baru memakai akun layanan Compute Engine bawaan untuk Cloud Build, dan akun itu belum punya izin membangun. Perbaikan di Google Cloud IAM, bukan di repo: peran `roles/cloudbuild.builds.builder` untuk akun `NOMOR_PROYEK-compute@developer.gserviceaccount.com` (langkah di README). Kode sudah lolos tahap build lokal dan unggah.

**Ditambah**
- `src/features/ai-access/policy.ts` (murni, 11 uji): `resolveEntitlement` (pemilik terverifikasi, atau akun dengan akses aktif untuk fitur itu), `checkQuota` (bulanan lalu harian), `periodKeys` (hari kalender WIB), `parseOwnerEmails`, `validateAccessInput`.
- `functions/src/index.ts`: `requireAiAccess` menggantikan pemeriksaan admin di `generateRpm`/`generateModul`; kuota harian **dan bulanan** per akun dalam satu transaksi (`aiUsage/{uid}_{hari}` dan `aiUsage/{uid}_{bulan}`, dengan hitungan per fitur dan token masukan/keluaran); fungsi baru **`setAiAccess`** (khusus admin; mencari akun lewat surel di Firebase Auth lalu menulis `aiAccess/{uid}`: aktif, fitur, batas harian dan bulanan, catatan).
- `firestore.rules`: `aiAccess/{uid}` (admin baca semua, akun baca miliknya, tulis ditutup) dan `aiUsage/{id}` (admin baca, tulis ditutup). **Aturan harus dipublikasikan ulang.**
- `src/pages/AksesAiPage.tsx` + `ai-access/api.ts` (halaman admin, rute `/app/akses-ai`, menu "Admin > Akses AI" hanya untuk admin, juga di menu Akun HP): daftar akses dengan jatah bulan ini, formulir beri/ubah/cabut. Ide visual: buku daftar hadir, satu baris per akun dengan garis isi jatah bulanan.
- `src/app/nav.ts`: `adminOnly` dan `visibleGroups` (2 uji).

**Diubah**
- Aturan akses sekarang: hanya pemilik (daftar bawaan di kode, dapat diganti lewat `AI_OWNER_EMAILS` di `functions/.env`; surel harus terverifikasi). Admin lain ditolak sampai diberi akses. Penyusunan tetap mensyaratkan peran admin karena hasil masuk pustaka bersama; akun non-admin yang diberi akses tercatat tetapi menerima pesan "belum dibuka" (**utang yang disengaja**: tujuan simpan ke ruang kerja pribadi untuk premium adalah tahap berikutnya).
- Batas harian per akun kini memakai hari kalender WIB (sebelumnya UTC), ditambah batas bulanan. Pemilik: 20 per hari, 300 per bulan.
- `explainAiError`: pesan dari server untuk `permission-denied` dan `failed-precondition` ditampilkan apa adanya (sebelumnya selalu pesan "bukan admin").
- README: langkah izin Cloud Build, urutan deploy (rules, tiga fungsi), pengaturan pemilik, serta panduan model dan biaya.

**Keputusan model**: tetap `gemini-3.8-flash` dengan tingkat berpikir `low`. Harga sama dengan `gemini-3.6-flash` (US$0,75/3,75 per juta token sampai 31 Des 2026, lalu US$1,50/7,50), jadi tidak ada penghematan dari turun ke 3.6; `gemini-3.5-flash-lite` (US$0,30/2,50) lebih murah tetapi diposisikan untuk tugas sederhana dan belum dibuktikan untuk dokumen panjang berkaidah ketat. Tuas penghematan yang sudah ada: tingkat berpikir rendah, cache otomatis instruksi sistem, dan batas per akun. Untuk pengguna premium, wajib kunci tingkat berbayar (tingkat gratis dapat dipakai Google untuk meningkatkan produk).

**Cek ulang**: AI-1 sampai AI-5, FN-1, FN-2, ROLE-1, DEPLOY-3, LAYOUT-1 sampai LAYOUT-6 untuk halaman Akses AI (360 px dan 1920 px), tab Pustaka RPM dan Modul (panel AI tidak berubah).

**Teruji**: `tsc`, `npm test`, `npm run build`, `npm --prefix functions run build`; kebijakan dan menu lewat uji unit.

**Belum teruji**: transaksi kuota dan `setAiAccess` terhadap Firestore/Auth sungguhan, aturan Firestore baru (tidak ada emulator di lingkungan ini), tampilan halaman di peramban, dan panggilan Gemini. Uji manual setelah deploy: (1) akun lain memanggil fungsi, harus ditolak; (2) beri akses lewat halaman, akun itu tercatat dan menerima pesan "belum dibuka"; (3) batas harian 1 lalu panggil dua kali, yang kedua harus ditolak; (4) halaman Akses AI tidak muncul untuk non-admin.

## [0.12.3] – 2026-12-04 – AI beralih ke Google Gemini
**Latar**: pemilik produk memakai kunci API Gemini, bukan Anthropic, untuk proyek ini. Deploy sebelumnya juga meminta `ANTHROPIC_API_KEY`, dan perintah deploy memakai nama fungsi yang bukan milik proyek ini (`analisisKuisLmsAi`, `nilaiTugasLmsAi`: "No function matches the filter").

**Diubah**
- `functions/src/index.ts`: klien Anthropic diganti **`@google/genai`**; secret kini `GEMINI_API_KEY` (satu-satunya yang ditanyakan saat deploy). Model dan tingkat berpikir dibaca dari `GEMINI_MODEL` dan `GEMINI_THINKING` di `functions/.env` (opsional), bukan `defineString`, sehingga deploy tidak lagi menanyakannya. Bawaan: `gemini-3.8-flash`, tingkat `low`.
- `src/features/ai-shared/gemini.ts` (baru, 6 uji): keluaran terstruktur lewat mode JSON dengan skema (`responseJsonSchema`) menggantikan tool use; kontrak `callModel` tidak berubah, sehingga perakit, `lintRpm`/`lintModul`, dan `enforcePolicy` tetap sama. Instruksi sistem digabung berurutan; pemakaian token (termasuk cache dan token berpikir) dipetakan ke `Usage`; keluaran terpotong, kosong, atau bukan JSON ditolak dengan pesan jelas; galat sesaat 429/500/503/504 diulang sampai 3 kali dengan jeda (panggilan subunit berjalan paralel dan rawan batas laju).
- `rpm-ai/config.ts`: `DEFAULT_MODEL` = `gemini-3.8-flash`; `PROMPT_VERSION` RPM naik ke `gen-2` (saluran keluaran berubah).
- `functions/package.json` dan `package-lock.json`: `@anthropic-ai/sdk` dihapus, `@google/genai` ditambahkan. `build.mjs` dan `cek-install.mjs` disesuaikan. `.gitignore`: `functions/.env` dan `functions/.env.*` (berkas yang dibuat CLI saat deploy).
- README: langkah pengaktifan AI ditulis ulang (Gemini, akun CLI, perintah deploy yang benar).

**Cek ulang**: AI-1, AI-2, AI-3, AI-4, FN-1, FN-2, DEPLOY-3, DEV-5.

**Teruji**: `tsc`, `npm test` (163 uji), `npm run build`, `npm --prefix functions run build` (tipe terhadap SDK Gemini sungguhan; bundel mengekspor `generateRpm` dan `generateModul`).

**Belum teruji**: panggilan nyata ke API Gemini (belum ada kunci dan jaringan di lingkungan pengembangan ini). Perlu dibuktikan pada deploy pertama: (a) skema keluaran diterima `responseJsonSchema` tanpa galat, (b) mutu dan kepatuhan keluaran Gemini terhadap ceklis (jumlah temuan sisa), (c) apakah tingkat `low` cukup atau perlu `medium`. Hasilkan satu RPM dan satu modul contoh sebelum dipakai massal.

**Pembersihan di komputer pemilik**: hapus `functions/.env.kelasku-e69c2` (berisi `ANTHROPIC_MODEL` hasil deploy lama). Bila saat deploy sebelumnya sebuah nilai dimasukkan untuk `ANTHROPIC_API_KEY`, hapus rahasianya: `firebase functions:secrets:destroy ANTHROPIC_API_KEY`.

**Keputusan yang diambil**: hanya satu penyedia (Gemini), tanpa pilihan ganda di kode, agar deploy tidak meminta rahasia yang tidak dipakai; ganti penyedia di kemudian hari cukup mengganti `ai-shared/gemini.ts` dan baris pembuatan klien di `functions/src/index.ts`.

## [0.12.2] – 2026-12-04 – Deploy fungsi: pengaman dependensi `functions/`
**Latar**: `npm --prefix functions run deploy` gagal dengan 10 galat TypeScript (TS2307 "Cannot find module '@anthropic-ai/sdk'", `firebase-admin`, `firebase-functions`, lalu galat `any` implisit turunannya).

**Penyebab akar**: bukan galat kode. `functions/` memiliki `package.json` sendiri, dan dependensinya belum dipasang di komputer lokal (`npm install` di folder proyek hanya memasang dependensi aplikasi). Direproduksi dengan menghapus `functions/node_modules`; dengan dependensi terpasang, build fungsi lolos.

**Diperbaiki**
- `functions/cek-install.mjs` dijalankan otomatis sebagai `prebuild` fungsi (jadi juga sebelum `deploy`): bila dependensi belum terpasang, muncul satu pesan jelas berisi perintah `npm --prefix functions install`, bukan puluhan galat TS2307.

**Cara memperbaiki di komputer Anda**: jalankan `npm --prefix functions install`, lalu `npm --prefix functions run deploy`. Commit `functions/package-lock.json` bila berubah.

**Cek ulang**: FN-1, DEV-1, DEV-5.

**Belum teruji**: `firebase deploy` sendiri (membutuhkan `firebase-tools`, login, dan proyek Firebase; tidak dapat dijalankan di lingkungan pengembangan ini).

## [0.12.1] – 2026-12-04 – Perbaikan galat build dan AI modul dilengkapi
**Latar**: `npm run build` pada 0.12.0 gagal dengan 14 galat TypeScript pada 4 berkas. Galat direproduksi pada salinan bersih repo, lalu diperbaiki sampai `tsc`, `npm test` (157 uji), dan `npm run build` lolos.

**Penyebab akar**
- Tiga berkas yang diimpor kode AI modul tidak ada di repo: `modul-ai/types.ts`, `modul-ai/context.ts`, `modul-ai/validate.ts` (13 galat: modul tidak ditemukan, lalu parameter `any` implisit akibat tipe hilang).
- `writeSheets` di `rpm/excel.ts` masih menerima 2 argumen, padahal 0.11.0 mencatat bahwa fungsi itu menerima lebar kolom dari pemanggil (`modul/excel.ts` memberi 3 argumen).

**Diperbaiki**
- `modul-ai/types.ts` (`ModulGenInput`, `ModulTangga`, `ModulGenResult`), `modul-ai/context.ts` (`buildModulGenInput`: jumlah tangga mengikuti alternatif scaffolding terpilih), dan `modul-ai/validate.ts` (`validateModulGenInput`: tidak mempercayai masukan klien; 1 sampai 8 tangga, Kelas 1 sampai 6, Arahan maks 2000 karakter, total masukan maks 60000 karakter) disusun ulang dari pemakainya (`generate.ts`, `prompt.ts`, `generate.test.ts`) dengan pola yang sama seperti `rpm-ai`.
- `writeSheets` menerima parameter ketiga opsional `widths` (bawaan: lebar RPM, jadi template RPM tidak berubah). Lembar modul kini benar-benar memakai lebar kolomnya sendiri; sebelumnya argumen itu diabaikan.

**Cek ulang**: AI-1, AI-3, MOD-3, RPM-3, DEV-2, DEV-4.

**Ditambah (bagian 0.11.0 yang ternyata belum ada di repo; kini dilengkapi)**
- `functions/src/index.ts`: Cloud Function **`generateModul`** (khusus admin, kuota harian dibagi bersama `generateRpm`, hasil ke `modulLibrary` berstatus draf) dan pemeriksaan `requireAdmin` yang dipakai kedua fungsi. Instruksi sistem memuat Buku Saku Modul v5 dan Scaffolding v2 (di-cache).
- `functions/prompts/buku-saku-modul-v5.md`: Buku Saku Modul Ajar Mandiri v5 (dari berkas Word pemilik produk).
- `src/features/modul-ai/config.ts` (`FUNCTION_NAME`, `PROMPT_VERSION` = `modul-v5|scaffolding-v2|gen-1`; wilayah, kuota, dan model dipakai bersama AI RPM), `client.ts` (`generateModulAi`), dan `AiPanel.tsx`: panel **Susun dengan AI** di tab Pustaka modul (admin), memilih alternatif scaffolding dari TP siap, judul unit, format, Elemen PAK, dan arahan.
- `src/pages/ModulPage.tsx`: memasang panel tersebut di tab Pustaka untuk admin.

**Cek ulang tambahan**: AI-2, FN-1, FN-2, ROLE-1, LAYOUT-1 s.d. LAYOUT-6 pada panel AI di tab Pustaka modul (360 px dan 1920 px). **Fungsi harus di-deploy ulang** (`npm --prefix functions run deploy`) agar `generateModul` aktif.

**Teruji**: `tsc`, `npm test` (157 uji), `npm run build`, dan `npm --prefix functions run build` (tipe dan bundel; bundel mengekspor `generateRpm` dan `generateModul`).

**Belum teruji**: panggilan AI nyata ke API Anthropic, deploy fungsi, serta tampilan panel di peramban sungguhan (tidak dapat dijalankan di lingkungan pengembangan ini).

**Catatan**: nomor versi di `package.json` sengaja tidak diubah agar `package-lock.json` tidak ikut berubah.

## [0.12.0] – 2026-11-19 – Modul acuan nyata: model diselaraskan, audit terkunci
**Latar**: pemilik produk menyerahkan "Unit 1 IPAS, Aku Anak Sehat" sebagai **contoh output modul yang ideal** (acuan yang saya minta di 0.10.0). Modul itu diterjemahkan ke data lalu dijalankan melalui ceklis.

**Temuan utama**
- Model modul belum bisa mewakili beberapa unsur modul ideal; sudah ditambahkan (lihat `docs/ACUAN-MODUL.md` bagian 1).
- Modul ideal memicu **26 temuan** pada ceklis Buku Saku v5 (10 error: refleksi akhir unit, frasa "Modul ajar" di pengantar siswa, Projek tidak diumumkan, 11 error komposisi latihan; sisanya saran). Aturan TIDAK saya longgarkan karena itu keputusan pemilik produk; sembilan keputusan (A sampai I) tercantum di `docs/ACUAN-MODUL.md`.
- Ditemukan galat pada modul sumber (judul "Pencernaan" pada modul peredaran darah, "Budi" menggantikan Adam, kelas 6 vs kelas 5, pilihan B ganda, dan lain-lain; daftar lengkap dengan nomor halaman di dokumen yang sama).

**Ditambah**
- Subunit dapat memuat **beberapa aktivitas berkode dan berdurasi**; dokumen lama dimigrasi otomatis (`normalizeModul`, diuji).
- **Pembelajaran berdiferensiasi** (`soal.tingkat`): set Lower/Middle/Higher diperiksa sendiri-sendiri sebagai alternatif; **poin per soal**; jenis soal `pgk`, `rumpang`, `label`; jenis aktivitas `menyimak`, `mencari-tahu`, `berlatih`.
- **Halaman Projek** (`produk.rincian`) dan **halaman informasi guru** (`halamanGuru`: CP, TP berkode, materi; bukan teks siswa, tidak diperiksa MOD-01). Pratinjau cetak memuat keduanya, label tingkat, poin, dan kotak Skor/Paraf Guru.
- Editor, template Excel (lembar baru **Aktivitas**; kolom Tingkat dan Poin pada lembar Soal; baris Projek, TP, Materi), serta AI modul (skema, prompt, perakit) disesuaikan. Halaman informasi guru pada hasil AI disusun deterministik dari masukan admin, bukan dari model.
- `src/features/modul/acuan.ts` (modul acuan nyata) dan `acuan.test.tsx`: audit **dikunci** (26 temuan per kode), plus uji round-trip Excel dan pratinjau dengan modul sungguhan (modul sintetis `lengkapModul()` tetap dipertahankan sebagai contoh yang lolos penuh).

**Diubah**
- MOD-07 menghitung pilihan ganda kompleks sebagai pilihan ganda, dan memeriksa tiap set tingkat sendiri-sendiri.
- Format template Excel modul berubah (lembar Aktivitas baru, kolom Soal bertambah): template lama sebaiknya diunduh ulang.

**Cek ulang**: MOD-1 sampai MOD-4, DATA-1, PRIV-1, PRINT-1, AI-1, AI-3, LAYOUT-1 s.d. LAYOUT-6 pada editor dan pratinjau modul (terutama banyak aktivitas dalam satu subunit di 360 px).

**Belum teruji**: tampilan editor dan pratinjau di peramban sungguhan (diuji lewat render statis); panggilan AI nyata.

**Utang yang diketahui**: lembar kerja berformat (peta konsep, meal planner, jadwal olahraga) belum bisa dibuat; blok "cerita pemantik" terpisah (keputusan G); Buku Saku Kalender-Jadwal-Prota/Promes masih menunggu.

**Catatan proses**: saya sempat mencurigai pemeriksa ceklis karena temuan pertama tidak tampil pada cetakan audit; penyebabnya ternyata filter tampilan saya (baris pertama keluaran uji diawali kode warna), bukan cacat kode. Ditelusuri dan dibuktikan sebelum dilanjutkan.

## [0.11.0] – 2026-11-19 – Template Excel dan AI khusus admin untuk modul siswa
**Ide visual halaman**: tidak ada halaman baru; tombol template dan panel AI mengikuti pola RPM agar guru dan admin tidak perlu mempelajari alur baru.

**Ditambah**
- **Template Excel modul** (unduh dan unggah) di tab Modul saya dan Pustaka: lima lembar (Isi, Dimensi, Subunit, Isi Subunit, Soal) plus Petunjuk. Isian tunggal dikenali dari kode; subunit dikenali dari nomor; daftar panjang (pemantik, paragraf bacaan, langkah, refleksi) satu baris per butir; soal berjenis dan berkunci. Hasil unggah dibuka di editor beserta catatan hal yang tidak dikenali (24 uji termasuk round-trip lewat berkas Excel sungguhan).
- **Cloud Function `generateModul`** (khusus admin; pola keamanan sama dengan `generateRpm`): rencana unit dahulu, lalu **satu panggilan paralel per subunit**, dirakit, divalidasi dengan `lintModul` yang SAMA dengan aplikasi (dibundel dari `src/`), lalu tepat satu putaran perbaikan yang mengganti subunit bermasalah secara utuh. Hasil masuk `modulLibrary` berstatus **draf**.
- **Panel "Susun dengan AI"** di tab Pustaka modul (admin): pilih alternatif scaffolding (jumlah subunit otomatis mengikuti jumlah tangga), judul unit opsional, format, Elemen PAK opsional, arahan tambahan.
- **Penjaga kebijakan deterministik** (`enforcePolicy`, 11 uji): Elemen PAK kosong membuang catatan PAK, sekolah non-Islami membuang catatan Islami, format cetak membuang elemen interaktif, jumlah subunit mengikuti tangga, dan konfirmasi Materi Pintu Masuk selalu dikosongkan untuk manusia. Aturan ini tidak bergantung pada kepatuhan model.
- Buku Saku Modul v5 ditambahkan ke `functions/prompts/` sebagai instruksi sistem (di-cache); versi prompt tercatat di tiap hasil.

**Diubah**
- `writeSheets` (modul RPM) menerima lebar kolom dari pemanggil sehingga dipakai bersama oleh template modul.
- Pemeriksaan admin di fungsi dirapikan menjadi `requireAdmin` yang dipakai kedua fungsi.

**Diperbaiki**
- Pembaca template modul: `else` pada lembar Dimensi menempel ke `if` yang salah sehingga lembar yang hilang tidak dilaporkan dan baris kosong memunculkan catatan palsu (ditemukan saat tinjauan ulang; kini diuji).

**Cek ulang**: AI-1, AI-2, AI-3, FN-1, FN-2, MOD-1, MOD-3, ROLE-1, DEV-1, LAYOUT-1 s.d. LAYOUT-6 pada tab Pustaka modul dan tombol template.

**Belum teruji (tidak dapat dijalankan di lingkungan pengembangan ini)**: panggilan nyata ke API Anthropic dan Firebase, deploy fungsi, serta kualitas isi modul hasil AI (kualitas bahasa, kewajaran contoh, kekonkretan pemantik tidak dapat dinilai mesin; itulah fungsi tinjauan admin). Teruji: seluruh logika dengan klien model palsu, tipe terhadap SDK sungguhan, bundel termuat dan mengekspor `generateRpm` dan `generateModul`.

**Utang yang diketahui**: Buku Saku Kalender-Jadwal-Prota/Promes dan modul contoh acuan masih menunggu dari pemilik produk; ekspor Word/PDF resmi RPM dan modul (sementara cetak peramban); penyaji interaktif digital untuk modul.

**Keputusan yang diambil**: panggilan subunit dijalankan paralel setelah rencana unit agar cepat dan agar variasi antar-subunit (MOD-09) ditetapkan lebih dulu; kuota harian dibagi bersama dengan RPM (satu pembuatan = satu hitungan); modul AI memakai Buku Saku Modul v5 dan Scaffolding v2 saja (tanpa RPM dan CP-ATP-TP) agar instruksi sistem lebih ringkas.

## [0.10.0] – 2026-11-19 – Modul siswa (modul ajar mandiri)
**Ide visual halaman**: editor dengan ceklis mutu 14 butir di rel kanan, dan pratinjau yang benar-benar tampak seperti lembar siswa (sampul, kotak "Sebelum Kita Mulai", garis jawab, kotak Refleksiku) untuk dicetak atau disimpan sebagai PDF.

**Penjelasan nama**: Buku Saku Modul v5 membedakan "Modul Ajar Guru/RPM" dari "Modul Ajar Mandiri (teks siswa)". Yang dibangun di sini adalah yang kedua, sehingga menu bernama **Modul siswa** (RPM tetap untuk guru).

**Ditambah**
- `/app/perencanaan/modul` (menu **Modul siswa**; halaman sementara diganti): tab **Modul saya** dan **Pustaka modul**, dengan pola yang sama seperti RPM (guru memakai modul pustaka, mengetik sendiri; admin mengelola pustaka).
- Editor modul lengkap menurut Bagian E: identitas, dimensi fokus beserta wujud tugasnya, pengantar, asesmen awal diagnostik, subunit (pemantik, bacaan, aktivitas inti, latihan formatif, refleksi pribadi, tugas rumah, catatan Islami dan PAK), asesmen akhir, produk belajar, refleksi akhir, glosarium, dan audit mandiri Materi Pintu Masuk. Dapat dimulai dari satu alternatif scaffolding: jumlah subunit mengikuti jumlah tangga (D.3).
- **Ceklis mutu 14 butir** (`features/modul/model.ts`, 22 uji), kode MOD-01..MOD-14 sesuai Bagian L, ditambah MOD-00 (kelengkapan) dan MOD-F (panjang bacaan per fase, Bagian F). Mencakup: istilah teknis guru di teks siswa, jumlah subunit vs tangga, produk belajar, asesmen awal diagnostik, pintu masuk, pemantik terpisah, formatif (maks 50% PG, min 1 uraian, min 1 penerapan), refleksi di setiap subunit, variasi antar-subunit, dimensi sebagai tugas konkret, PAK tanpa istilah ke siswa, format cetak vs digital, nilai Islami.
- **Pratinjau cetak** teks siswa (browser: Cetak atau Simpan PDF); kunci jawaban hanya tampil bila diminta dan di halaman guru. Menu dan sidebar otomatis disembunyikan saat mencetak.
- Pengaturan sekolah: pilihan **Integrasikan nilai Islami** (bawaan aktif). Bila dimatikan, telaah tidak memeriksa MOD-14 dan editor menyembunyikan isian Islami. Buku saku asli khusus sekolah Muhammadiyah; produk ini dibuat bisa melayani sekolah lain.

**Diubah**
- `firestore.rules`: koleksi `modul` (per ruang kerja) dan `modulLibrary` (global; baca = terbit atau admin, tulis = admin). **Rules harus dipublikasikan ulang.**
- Komponen isian bersama dipindah ke `components/Fields.tsx` (dipakai editor modul; editor RPM belum dimigrasikan).

**Cek ulang**: MOD-1, MOD-2, PRIV-1, PRINT-1, ROLE-1, RULES-2, DATA-1, LAYOUT-1 s.d. LAYOUT-6 pada `/app/perencanaan/modul` (editor di 360 px dan 1920 px; pratinjau dan hasil cetak).

**Utang yang diketahui**: template Excel dan pembuat modul dengan AI (khusus admin) belum ada, dijadwalkan 0.11.0 dengan pola yang sama seperti RPM; ekspor Word/PDF resmi RPM dan modul belum ada (sementara memakai cetak browser); Buku Saku Kalender-Jadwal-Prota/Promes (sumber JP tervalidasi dan batas jumlah subunit) belum diterima dan belum ada di aplikasi; modul acuan uji disusun dari kriteria ceklis karena buku saku tidak memuat contoh modul utuh; elemen interaktif digital baru berupa penanda dan padanan cetak, belum ada penyaji interaktif.

**Keputusan yang diambil**: "Modul ajar mandiri" adalah entitas terpisah dari RPM dan berada di akhir pipeline; MOD-01 memeriksa singkatan huruf besar (CP, TP, RPP, RPM, PAK) dan frasa baku, bukan kata "Pak" biasa; pelanggaran aturan keras buku saku menjadi error (memblokir status siap), anjuran menjadi saran.

## [0.9.0] – 2026-11-19 – AI khusus admin untuk menyusun RPM pustaka
**Ide visual halaman**: panel "Susun dengan AI" hanya tampil bagi admin di tab Pustaka, dengan garis tebal dan teks yang jujur soal biaya, durasi, dan status hasil (selalu draf).

**Ditambah**
- **Cloud Function `generateRpm`** (folder `functions/`): hanya dapat dipanggil akun ber-claim admin (diperiksa di server), kunci API Anthropic disimpan sebagai *secret* fungsi dan tidak pernah sampai ke klien, kuota harian per admin (`DAILY_LIMIT` = 20, koleksi `aiUsage` tertutup bagi klien), batas waktu 540 detik, hasil ditulis ke `rpmLibrary` berstatus **draf**.
- **Pembuat RPM** (`features/rpm-ai`, 14 uji dengan klien model palsu): A+B dahulu, lalu C dan D paralel (keluaran terstruktur lewat tool use), perakitan, penyetelan selisih waktu kecil secara aritmetika, telaah dengan `lintRpm` yang SAMA dengan aplikasi (dibundel dari `src/`), lalu tepat satu putaran perbaikan otomatis. CP selalu disalin dari bank CP, bukan dari model. Audit mandiri (RPM-04 sampai 07) selalu dibiarkan kosong untuk manusia.
- Instruksi sistem memuat tiga Buku Saku sebagai sumber kebenaran (`functions/prompts/`, di-*cache* agar panggilan berikutnya murah); versi tercatat di tiap hasil (`ai.promptVersion`).
- Panel AI admin: pilih TP siap, pilih dasar pertemuan dari tangga scaffolding (atau biarkan AI menentukan), topik, pertemuan ke-, JP, arahan tambahan. Masukan divalidasi di klien dan di server.
- `scripts` tidak berubah; `firebase.json` memuat konfigurasi fungsi; CI memeriksa build fungsi.

**Diubah**
- `saveLibrary` memakai `merge`, sehingga metadata asal AI tidak hilang saat admin mengedit.
- `src/lib/firebase.ts` mengekspor klien Functions (region `asia-southeast1`).

**Cek ulang**: AI-1, AI-2, FN-1, ROLE-1, RPM-1, RPM-2, DEV-1, LAYOUT-1 s.d. LAYOUT-6 pada tab Pustaka (panel AI di 360 px dan 1920 px).

**Belum teruji (tidak dapat dijalankan di lingkungan pengembangan ini)**: pemanggilan nyata ke API Anthropic dan Firebase; deploy fungsi; aturan `rpmLibrary` dan claim admin terhadap Firebase sungguhan. Yang teruji: seluruh logika dengan klien model palsu, tipe terhadap SDK sungguhan, bundel termuat dan mengekspor `generateRpm`.

**Keputusan yang diambil**: kuota dihitung per percobaan (biaya timbul walau gagal); satu putaran perbaikan saja agar biaya dan waktu terkendali; kualitas akhir tetap dijaga peninjauan admin, bukan kepercayaan pada model.

## [0.8.0] – 2026-11-19 – RPM per pertemuan, template Excel, pustaka, dan peran admin
**Ide visual halaman**: dokumen kerja panjang A sampai D dengan ceklis mutu 19 butir yang menetap di rel kanan (mulai 1760 px) dan berubah dari "Perlu" menjadi "Lolos" saat guru menulis; tabel kegiatan memperlihatkan subtotal waktu per tahap dan total terhadap alokasi.

**Keputusan arah (pemilik produk)**: AI hanya untuk admin. Guru memakai RPM dari pustaka, mengetik sendiri, atau mengunggah template Excel. Karena itu 0.8.0 membangun semua fondasi yang dibutuhkan AI admin (skema, validator, pustaka, peran), dan fungsi AI-nya sendiri dijadwalkan di 0.9.0.

**Ditambah**
- `/app/perencanaan/rpm` (menu **RPM**; rute lama `rencana` dialihkan): tab **RPM saya** dan **Pustaka**.
- Editor RPM manual untuk seluruh struktur Buku Saku RPM v3 (A. Identifikasi, B. Desain, C. Pengalaman belajar dengan lima tabel No/Waktu/Kegiatan/Catatan dan adaptasi Cepat/Lambat/Pemalu, D. Asesmen termasuk rubrik, ceklis observasi, KKTP), dapat dimulai dari TP (mengisi tautan, mapel, kelas, TP tahunan, CP, instrumen).
- **Ceklis mutu 19 butir** (`features/rpm/model.ts`, 24 uji): penomoran kanonik RPM-01..RPM-19 atas baris ceklis Bagian VIII. Butir otomatis: struktur lengkap, TP/indikator, 8 dimensi, adaptasi, "Langkah N", waktu (setiap baris dan total sama dengan alokasi), granularitas (heuristik), ritual pembuka/penutup, catatan, formatif tiga tingkat, status sumatif, rubrik, observasi, KKTP, konsistensi PAK, data kop. Butir yang tidak dapat diperiksa mesin (kreativitas, kesesuaian fase, guru pengganti, inklusif) menjadi **audit mandiri** berupa centang.
- **Template Excel** (unduh dan unggah): tujuh lembar (Isi, Dimensi, Kegiatan, Adaptasi, Rubrik, Observasi, KKTP) plus Petunjuk. Isian tunggal dikenali dari KODE, jadi label boleh disesuaikan. Hasil unggah dibuka di editor dengan catatan hal yang tidak dikenali; tidak langsung tersimpan.
- **Pustaka RPM** (`rpmLibrary`): guru melihat yang terbit dan menekan Gunakan (disalin ke RPM saya sebagai draf, audit mandiri direset); admin membuat, mengubah, menerbitkan, menarik, dan menghapus.
- **Peran admin** lewat custom claim (`admin: true`), dibaca di `AuthContext` (`isAdmin`) dan ditegakkan di `firestore.rules`. Skrip `scripts/set-admin.mjs` memasang peran (dijalankan sekali oleh pemilik proyek).
- **Pengaman dependensi** `scripts/cek-deps.mjs`, dijalankan otomatis sebelum `dev`, `build`, dan `test`: memeriksa setiap paket yang diimpor kode ada di `package.json` dan terpasang di `node_modules`, lalu memberi pesan jelas. Dibuat karena galat "Failed to resolve import exceljs" terjadi dua kali di komputer lokal.

**Diubah**
- `firestore.rules`: koleksi `rpm` (per ruang kerja) dan `rpmLibrary` (global; baca = terbit atau admin, tulis = admin).
- Bidang isian tunggal RPM didefinisikan sekali (`fields.ts`) dan dipakai editor sekaligus template Excel.

**Cek ulang**: RPM-1, RPM-2, RPM-3, ROLE-1, DEV-1, RULES-2, AUTH-2, LAYOUT-1 s.d. LAYOUT-6 pada `/app/perencanaan/rpm` (editor di 360 px, 1280 px, 1920 px; kedua tab).

**Utang yang diketahui**: ekspor dokumen resmi Word/PDF (Bagian X: kop, tabel identitas, blok pengesahan) dijadwalkan setelah AI; "Modul ajar" masih halaman sementara (belum diputuskan apakah terpisah dari RPM); skrip `set-admin.mjs` dan aturan `rpmLibrary` belum teruji terhadap Firebase sungguhan (tidak dapat dijalankan di lingkungan pengembangan ini); uji granularitas bersifat heuristik.

## [0.7.0] – 2026-11-18 – Tangga pertemuan (scaffolding) per TP per rombel
**Ide visual halaman**: lembar kerja panjang yang mengikuti Blok 0-3 buku saku, dengan "peta keputusan kelas" dan telaah mutu menetap di rel kanan (mulai 1760 px) sehingga guru melihat langsung bagaimana profil kelasnya memengaruhi tangga yang ia susun.

**Ditambah**
- `/app/perencanaan/tangga` (menu **Tangga pertemuan**): pilih rombel, lihat TP kelas itu (hanya TP berstatus siap yang bisa dimulai), lalu susun tangga. Satu dokumen per pasangan TP dan rombel (`scaffolds/{tpId}_{classId}`), sehingga 5A dan 5B bisa berbeda.
- Editor mengikuti Buku Saku Scaffolding Bagian IX: analisis TP (arti KKO, bukti, yang bukan termasuk, prasyarat, materi terpilih dan alasan, konten WAJIB/PILIHAN), diagnostik awal, minimal dua alternatif (bertahap tunggal, kontras berpasangan, lainnya) beserta rasional "cocok jika ...", tangga berbobot (wajib, ideal, pengayaan) lengkap dengan panduan langkah pertama, uji validitas tiga pertanyaan, pertemuan inti, bentuk rangsangan, objek pengamatan, JP per pertemuan.
- Telaah mutu (`features/scaffold/model.ts`, 18 uji) dengan kode SC-00 s.d. SC-23: kolom wajib, minimal 2 alternatif, Peta Keputusan profil (kelas heterogen perlu alternatif bertahap tunggal; kesenjangan signifikan melarang rangsangan pribadi; sekolah minim lahan melarang objek luar kelas; fasilitas digital terbatas menolak media digital; siswa kurang percaya diri butuh tangga kelompok kecil), bantuan yang harus menyusut (1H), kriteria kualitatif (1F), kecukupan JP, kesesuaian bentuk asesmen dengan KKO, dan deteksi profil yang berubah sejak tangga disusun.
- Kerangka awal otomatis: dua alternatif dan pertemuan inti terisi dari TP.

**Diubah**
- `firestore.rules`: koleksi `scaffolds` ditambahkan. **Rules harus dipublikasikan ulang.**

**Cek ulang**: SC-1, SC-2, PROFIL-1, PROFIL-2, DATA-1, RULES-2, LAYOUT-1 s.d. LAYOUT-6 pada `/app/perencanaan/tangga` (terutama editor di 360 px, 1280 px, dan 1920 px).

**Utang yang diketahui**: profil spesifik-TP "akses lahan/kebun" (Bagian I.3) belum ditanyakan; sementara dicakup oleh isian "Objek pengamatan". Panduan refleksi pasca-pembelajaran (Bagian X) belum ada. Uji 1I (siklus lintas fase) dan 1J (tumpang tindih mapel) belum dikode karena butuh pertimbangan guru atau AI.

**Keputusan yang diambil**: pelanggaran Peta Keputusan yang bersifat larangan keras di buku saku (rangsangan pribadi saat kesenjangan signifikan) berstatus error; yang bersifat anjuran (media digital, objek luar kelas) berstatus saran, karena guru bisa saja lebih tahu kondisi kelasnya, dan koreksi yang benar adalah memperbarui jawaban profil.

## [0.6.0] – 2026-11-18 – Alur tujuan pembelajaran (ATP)
**Ide visual halaman**: papan dua kolom per kelas dalam satu fase (fondasi proses di kelas awal, penguatan di kelas akhir), TP berkode 5.1, 5.2 agar relasi prasyarat terbaca seperti nomor pasal; telaah alur dan rekap JP duduk di rel kanan pada layar sangat lebar.

**Ditambah**
- `/app/perencanaan/alur`: pilih mata pelajaran dan fase; atur urutan (naik/turun), pindah TP antar kelas dalam fase, tulis alasan penempatan, tandai prasyarat, dan tandai TP yang perlu diulang atau diperdalam lintas kelas beserta catatannya.
- Telaah alur (`features/atp/model.ts`, 11 uji): alasan penempatan, semua TP menumpuk di satu kelas, prasyarat yang urutannya lebih akhir (error), prasyarat diri sendiri dan lingkaran prasyarat (error), prasyarat yang sudah dihapus, pendalaman tanpa catatan, elemen CP yang belum punya TP, jumlah TP draf.
- Rekap JP per elemen dan per kelas (Buku Saku Bagian VIII), termasuk baris TP mandiri.

**Diubah**
- Data ATP disimpan di dalam dokumen TP (`atp`: urutan, alasan, prasyarat, kontinuitas, catatan), bukan koleksi terpisah; **tidak ada perubahan rules**.
- Penyimpanan TP kini hanya menulis bidang TP (`toStoredFields`), sehingga mengubah TP tidak menimpa data ATP dengan salinan lama (DATA-1; diuji).

**Cek ulang**: ATP-1, ATP-2, DATA-1, TP-1, TP-2, LAYOUT-1 s.d. LAYOUT-5 pada `/app/perencanaan/alur` (papan dua kolom di 1280 px; rel kanan di 1760 px ke atas).

**Keputusan yang diambil**: satu alur bersama per fase (kedua kelas dalam satu papan), mengikuti Bagian VII yang menekankan pembagian antar kelas dalam satu fase. Kelas awal dan akhir ditentukan oleh `grade` pada TP, jadi memindahkan TP antar kelas juga mengubah kelas TP itu.

## [0.5.0] – 2026-11-18 – Tujuan pembelajaran dengan telaah mutu
**Ide visual halaman**: TP tampil sebagai lembar kerja bergaris dengan rumusan kompetensi tersusun otomatis dari empat bagian, dan "telaah mutu" yang menemani seperti rekan sejawat (temuan dengan alasan), bukan daftar centang kaku.

**Ditambah**
- `/app/perencanaan/tujuan`: daftar TP (saring per kelas dan mata pelajaran) dan penyusun TP: kelas, mapel, elemen CP (boleh tanpa, untuk TP mandiri) beserta teks CP-nya, KKO, objek, konten, bukti (kalimat operasional tersusun otomatis), JP, tahapan proses (minimal 4), cara asesmen dan yang tidak dipakai, uji pemisahan empat pertanyaan.
- Telaah mutu otomatis (`features/tp/model.ts`, 13 uji): kolom wajib, objek KKO tinggi, KKO terhadap fase, JP, tahapan proses, asesmen generik, kesesuaian KKO dengan bentuk asesmen (Peta KKO), kriteria kualitatif tanpa indikator, uji pemisahan. Status **Siap** hanya terbuka bila tidak ada temuan "perlu diperbaiki"; saran tidak memblokir.
- Contoh terisi dari Buku Saku CP-ATP-TP Bagian V dijadikan **uji acuan**: harus selalu lolos tanpa temuan.

**Diubah**
- `firestore.rules`: koleksi `tp` ditambahkan. **Rules harus dipublikasikan ulang.**
- README: langkah `npm install` setiap kali `package.json` berubah ditegaskan.

**Diperbaiki / catatan**
- Galat build 0.3.0 pada komputer lokal ("Cannot find module 'exceljs' / 'vitest'") disebabkan dependensi baru belum terpasang setelah berkas ditimpa. Instalasi bersih diuji dan lolos (build, 34 uji). Kontrak DEV-1 ditambahkan agar tidak berulang.

**Cek ulang**: TP-1, TP-2, DEV-1, RULES-2, AUTH-2, LAYOUT-1 s.d. LAYOUT-5 pada `/app/perencanaan/tujuan` (terutama editor di 360 px dan 1920 px).

**Keputusan yang diambil**: TP boleh dibuat tanpa memilih elemen CP (jalur guru yang sudah punya TP). Keterkaitan ke CP hanya petunjuk, tidak memblokir. TP disimpan per kelas dan mapel (dipakai bersama oleh rombel paralel); profil kelas baru berpengaruh pada tahap tangga pertemuan.

## [0.4.0] – 2026-11-18 – Fondasi perencanaan: Bank CP, profil konteks, Pengaturan
**Ide visual halaman**: Bank CP menampilkan CP Fase A, B, C berdampingan dalam kolom (progresi terbaca sekilas), bukan kartu; profil konteks memperlihatkan dampak tiap jawaban di bawah pilihannya, bukan formulir pasif.

**Ditambah**
- `/app/perencanaan/cp` Bank CP: 16 mata pelajaran, 67 elemen (termasuk ISMUBA, sumber ditandai terpisah), cari lintas CP, filter fase, salin teks CP. Data statis dimuat dinamis (`src/data/cp.json`).
- Profil konteks dan Peta Keputusan (Buku Saku Scaffolding Bagian I.2 dan II): 2 variabel tingkat sekolah (di Pengaturan) dan 3 variabel tingkat kelas (di Kelas & siswa). "Tidak tahu" langsung memakai default konservatif dan ditandai asumsi.
- `/app/pengaturan`: data sekolah dan guru untuk kop dan blok pengesahan dokumen (dipakai saat ekspor RPM), profil sekolah, tampilan paket.
- `docs/PROTOKOL.md`: terjemahan Buku Saku (CP-ATP-TP, Scaffolding, RPM v3) ke aturan sistem, pembagian aturan kode vs AI, dan temuan ketidakkonsistenan pada dokumen sumber.
- Uji otomatis baru: integritas data CP dan Peta Keputusan (total 21 uji).

**Diubah**
- Menu Perencanaan memuat Bank CP. `tsconfig` mengaktifkan `resolveJsonModule`. Dokumen kelas boleh memuat `profile`; dokumen ruang kerja memuat `school`, `teacher`, `profile`.

**Cek ulang**: CP-1, PROFIL-1, PROFIL-2, SET-1, AUTH-2, RULES-1, LAYOUT-1 s.d. LAYOUT-5 pada `/app/perencanaan/cp`, `/app/pengaturan`, dan `/app/kelas`.

**Utang yang diketahui**: logo sekolah belum ada (diunggah saat ekspor dokumen dibangun); JP per mata pelajaran belum dikumpulkan (menunggu tahap TP/ATP); teks CP pada `cp.json` bersumber dari berkas guru dan belum diverifikasi ke dokumen resmi.

## [0.3.0] – 2026-11-18 – Kelas & siswa
**Ide visual halaman**: daftar absen bergaris seperti buku induk (baris bernomor, bukan kartu); kelas sebagai tab di HP dan daftar tegak di PC lebar; panel tambah siswa menetap di kanan pada layar ≥1536px.

**Ditambah**
- Halaman `/app/kelas`: tambah/ubah/hapus kelas (fase otomatis dari tingkat) dan siswa (ketik, ubah, hapus).
- Impor siswa: tempel dari Excel/CSV/daftar nama, atau berkas `.xlsx`/`.csv`, dengan pratinjau sebelum disimpan (baris bermasalah dilewati, bukan menggagalkan semua).
- Template Excel dibuat aplikasi (`Unduh template`); judul kolom dikenali fleksibel sehingga template boleh disesuaikan.
- Uji otomatis (`npm test`, vitest) untuk pembaca impor dan template; dijalankan juga di workflow deploy sebelum build.

**Diubah**
- Data siswa: `nama` (wajib), `nis`, `nisn`, `jenis kelamin` (L/P), semuanya opsional kecuali nama. Tidak ada data pribadi lain.
- `exceljs` ditambahkan (dimuat dinamis, tidak membebani halaman lain).

**Cek ulang**: KELAS-1, KELAS-2, DATA-2, AUTH-2, RULES-2 (koleksi `classes`/`students` sudah ada di rules sejak 0.2.0), LAYOUT-1 s.d. LAYOUT-5 pada `/app/kelas`.

## [0.2.0] – 2026-11-18 – Kerangka aplikasi responsif
**Ditambah**
- `AppShell`: sidebar di PC, bar atas + menu bawah di HP; isi halaman mengisi sisa lebar layar.
- Peta rute `/app/*` (Beranda, Kelas, Perencanaan, Asesmen, Nilai, Dokumen, Pengaturan) dengan halaman sementara.
- `PageHeader` seragam, motif `garis-buku`, skala font root untuk layar ≥1920px dan ≥2560px.
- Dokumen panduan: `docs/ANTI-REGRESI.md`, `docs/DESAIN.md`, `docs/STRUKTUR.md`.

**Diubah**
- `/` dan rute tak dikenal kini mengarah ke `/app`. Dasbor dirancang ulang (dua kolom di layar lebar).
- `firestore.rules`: koleksi `students`, `subjects`, `objectives` ditambahkan. **Rules harus dipublikasikan ulang.**

**Cek ulang**: AUTH-1, AUTH-2, RULES-2, LAYOUT-1 s.d. LAYOUT-5.

**Utang yang diketahui**: `LoginPage` belum diaudit di layar ≥1920px dan belum memakai skala baru secara penuh.

## [0.1.0] – 2026-11-18 – Kerangka awal
**Ditambah**: Vite + React + TypeScript + Tailwind; login Google; pembuatan profil, ruang kerja, dan keanggotaan owner saat login pertama;
`firestore.rules` dan `storage.rules` berbasis keanggotaan ruang kerja; `.htaccess`, workflow deploy (belum dipakai).

**Cek ulang**: AUTH-1, AUTH-2, RULES-1.
