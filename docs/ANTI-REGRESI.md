# Antiregresi Kelasku

Tujuan: hal yang sudah benar tidak rusak lagi saat menambah fitur. Dibaca sebelum dan sesudah setiap perubahan.

## Cara memakai
1. Sebelum mengubah: baca "Kontrak" di bawah yang tersentuh perubahan itu.
2. Sesudah mengubah: uji kontrak tersebut, lalu tulis entri di `CHANGELOG.md` dengan baris **Cek ulang**.
3. Jika ada regresi: perbaiki, lalu catat di "Riwayat regresi" (penyebab akar + kontrak baru bila perlu).

## Kontrak (tidak boleh rusak)

### Autentikasi dan data
- **AUTH-1** Login Google pertama kali membuat `users/{uid}`, `workspaces/{uid}`, dan `workspaces/{uid}/members/{uid}` (role `owner`). Jika gagal, pesan error tampil di dalam aplikasi, tidak diam.
- **AUTH-2** Semua rute `/app/*` butuh login; yang belum login diarahkan ke `/login`; yang sudah login tidak melihat `/login`.
- **AUTH-3** Saat tayang: domain produksi terdaftar di Firebase → Authentication → Authorized domains.
- **RULES-1** Klien tidak bisa mengubah `plan` atau `ownerId` ruang kerja; data hanya terbaca oleh anggota ruang kerja itu.
- **RULES-2** Setiap koleksi baru di bawah `workspaces/{ws}` **wajib** ditambahkan ke daftar di `firestore.rules`, lalu rules dipublikasikan ulang. Lupa langkah ini membuat penyimpanan ditolak.
- **DATA-1** Mengganti nama field atau bentuk data yang sudah dipakai butuh catatan migrasi di changelog.

### Tata letak (berlaku untuk SETIAP halaman baru, lihat checklist)
- **LAYOUT-1** Tidak ada gulir horizontal pada lebar 360px.
- **LAYOUT-2** Isi tidak tertutup menu bawah di HP (ruang bawah cukup, termasuk area aman iPhone).
- **LAYOUT-3** Pada 1920px dan 2560px isi mengisi area kerja: tidak ada ruang kosong lebar di kiri-kanan, dan ukuran teks/kontrol tidak terlihat kecil.
- **LAYOUT-4** Paragraf tidak melebihi sekitar 65–75 karakter per baris; lebar tambahan dipakai untuk kolom lain, bukan memanjangkan teks.
- **LAYOUT-6** Pola tiga zona untuk halaman padat (papan + rel samping) memakai `min-[110rem]` (1760 px), bukan `2xl`, agar kolom tidak menyempit di 1536 px.
- **LAYOUT-5** Semua kontrol bisa disentuh (tinggi minimal sekitar 44px) dan fokus keyboard terlihat.

### Tampilan dan halaman publik (0.14.0)
- **UI-1** Jejak (`app/jejak.ts`): urutan langkah adalah urutan kerja (kelas, CP, TP, ATP, tangga, RPM, modul); tiap tautan harus ada di menu (diuji). Status dan hitungan berasal dari data ruang kerja, bukan angka tetap. Langkah berikutnya = langkah pertama yang masih kosong.
- **UI-2** Keadaan kosong memakai `EmptyState`, bukan baris `.garis-buku` yang dipecah per kalimat. Aturan CSS `.garis-buku > p { display: inline }` tidak boleh dihapus: kalimat yang dipecah ke beberapa `<p>` harus mengalir (tidak patah di HP).
- **UI-3** Rute publik: `/` (halaman depan) dan `/login` tidak memerlukan masuk; `/app/*` tetap di bawah `RequireAuth`; `LoginPage` mengalihkan yang sudah masuk ke `/app`. Halaman depan hanya mengklaim yang benar-benar ada: daftar "Sudah tersedia" dan "Menyusul" harus diperbarui setiap fitur selesai, dan lembar contoh selalu berlabel "Contoh, bukan data nyata".
- **UI-4** Sidebar PC: seluruh menu guru muat pada tinggi 800 px dan menu admin pada 900 px, tanpa terpotong; pada tinggi lebih pendek hanya daftar menu yang bergulir, sedangkan blok pengguna di bawah tetap terlihat. Butir `adminOnly` hanya tampil untuk admin.
- **UI-5** Warna punya makna: kuning kapur hanya untuk aksi utama dan penanda aktif; biru pena hanya untuk isian atau catatan tepi guru (termasuk lembar contoh); hijau lumut untuk acuan; jahitan putus-putus hanya untuk urutan nyata.
- **UI-6** Data jejak (kelas, TP, scaffold, RPM, modul) dilanggan SEKALI di `JejakProvider` (dipasang di `AppShell`); beranda, `JejakMini`, dan daftar TP hanya membaca konteks, tidak membuat langganan sendiri. Halaman kerja rantai memberi `jejak="..."` pada `PageHeader` (kelas, cp, tp, atp, tangga, rpm, modul) agar posisinya tampil; halaman baru dalam rantai wajib melakukannya. Jejak per TP (`jejakTp`) menghitung dari tautan `tpId` pada scaffold, RPM, dan modul: mengubah nama field tautan itu menuntut pembaruan fungsi dan ujinya.
- **UI-7** Daftar dokumen (RPM saya, pustaka RPM, modul saya, pustaka modul) memakai `BarisDokumen`; slot `lain` memuat aksi sekunder dan konfirmasi hapus, jadi perilaku tombol tidak boleh berubah saat menata ulang. Pratinjau modul (`ModulPreview`) hanya di layar berupa kertas di atas meja; saat cetak WAJIB putih polos tanpa bingkai, bayangan, dan latar (`print:` pada pembungkus dan `article` tidak boleh dilepas): uji cetak atau simpan PDF setelah mengubahnya.
- **UI-8** Halaman depan: peragaan "ketik sekali" (`DemoIsiSekali`, logika di `app/demo.ts`) hanya contoh: tidak menyimpan, tidak memanggil server, dan berlabel "Contoh tampilan, bukan data Anda". Empat dokumen yang diperagakan harus yang benar-benar ada (alur, tangga, RPM, modul); asesmen dan nilai tidak boleh tampil di peragaan sebelum fiturnya ada. Tidak ada testimoni, angka pengguna, atau harga yang tidak benar. Huruf tulisan tangan (`font-tulisan`) hanya untuk catatan pendek, bukan isi dokumen.
- **UI-9** Cuplikan di halaman depan (`public/gambar/*.webp` (dipetakan di `app/gambar.ts`)) adalah tangkapan layar aplikasi sungguhan dengan data contoh, tanpa menu admin dan tanpa nama atau surel asli; dibuat ulang setiap kali Beranda atau daftar Tujuan berubah tampilan, supaya tidak menjanjikan tampilan yang sudah tidak ada. Paket di halaman depan bersumber dari `app/paket.ts`: harga `null` tampil "Segera diumumkan" (jangan mengisi angka sebelum diputuskan), dan paket `tersedia: false` tidak boleh punya tombol beli. Klaim fitur Premium tidak boleh melebihi yang sungguh bisa dipakai (AI untuk akun non-admin belum dibuka, lihat AI-5).
- **UI-10** Semua gambar halaman depan lewat `FrameGambar` dengan slot di `app/gambar.ts`: rasio bingkai terkunci (layar 1440:860, HP 390:844) sehingga mengganti atau menghapus gambar tidak menggeser susunan; gambar yang tidak ada atau gagal dimuat menampilkan petunjuk "Taruh gambar di sini", bukan ikon rusak. Uji `gambar.test.ts` harus lolos (setiap gambar yang ditunjuk ada). Halaman depan adalah halaman penjualan: kalimat pendek dan gambar, tanpa daftar penjelasan, tanpa klaim yang tidak terbukti (waktu hemat, angka pengguna, testimoni).
- **UI-11** Menu Asesmen bersumber dari satu berkas, `app/asesmen.ts` (bank soal, lembar kerja, tugas, kuis; tugas dan kuis Premium). Label, rute, dan tanda Premium di sidebar harus sama dengan berkas itu (diuji). Tampilan Premium (`useAkses`, `PanelPremium`) hanya penanda: admin dianggap punya semua fitur, akun lain mengikuti `aiAccess/{uid}`; penegakan tetap di server saat fiturnya dibangun. Halaman placeholder tidak boleh menjanjikan sesuatu yang tidak ada: semua berstatus "Segera".

### Kelas dan siswa
- **KELAS-1** Template yang diunduh aplikasi harus terbaca kembali oleh pembaca impor (diuji otomatis). Mengubah judul kolom template atau daftar `ALIASES` di `importParser.ts` wajib disertai pembaruan uji dan `npm test` hijau.
- **KELAS-2** Impor tidak pernah menyimpan baris bermasalah diam-diam: baris dengan galat (nama kosong, NIS ganda, NIS sudah ada) dilewati dan ditampilkan di pratinjau; penyimpanan hanya setelah guru menekan konfirmasi.
- **DATA-2** Menghapus kelas kini menghapus siswanya. Saat `plans`, `assessments`, atau `scores` mulai merujuk kelas/siswa, `deleteClass` dan `deleteStudent` WAJIB diubah untuk memeriksa keterkaitan dulu (jangan sampai nilai yatim).
- **DATA-3** Data siswa dibatasi pada nama, NIS, NISN, jenis kelamin. Menambah kolom pribadi baru butuh alasan tertulis di changelog.

### Perencanaan
- **CP-1** `src/data/cp.json` adalah data acuan: 16 mapel, 67 elemen, tiap elemen berteks untuk setiap fase mapelnya, sumber KM 2025 dan ISMUBA 2024 tidak tercampur. Mengubahnya wajib disertai sumber di changelog dan `npm test` hijau.
- **PROFIL-1** Peta Keputusan (`profile.ts`) harus identik dengan Buku Saku Scaffolding Bagian II. Default "Tidak tahu": lokasi A, digital B, kemampuan B, kesenjangan A, percayaDiri B. Mengubahnya butuh alasan di changelog dan uji yang diperbarui.
- **PROFIL-2** Setiap keputusan yang ditampilkan atau dipakai harus menyebut asalnya: jawaban guru atau asumsi default.
- **TP-1** Contoh terisi di Buku Saku CP-ATP-TP Bagian V (uji `baik()` di `tp/model.test.ts`) harus selalu lolos telaah tanpa error dan saran. Mengubah aturan telaah wajib menjaga uji ini hijau, atau menjelaskan di changelog mengapa buku saku yang berubah.
- **TP-2** Status "Siap" tidak boleh dapat dipilih selama ada temuan tingkat error. Aturan baru ditulis sebagai kode TP-nn, lengkap dengan uji, dan sumbernya (bagian buku saku) dicatat di komentar.
- **ATP-1** Urutan dan kode TP (`5.1`, `5.2`, ...) harus stabil: TP yang belum diurutkan ditaruh paling akhir, urutan seri selalu menghasilkan hasil yang sama (uji `sortTps`, `labelMap`).
- **ATP-2** Relasi prasyarat tidak boleh meloloskan urutan terbalik, prasyarat diri sendiri, atau lingkaran. Aturan telaah alur baru ditulis sebagai kode ATP-nn, lengkap dengan uji dan rujukan Bagian buku saku.
- **DATA-1 (tambahan)** Penyusun TP hanya menulis bidang TP lewat `toStoredFields`; bidang `atp`, `id`, dan `status` tidak boleh ikut tertulis dari salinan lama. Menambah bidang TP baru berarti menambahkannya ke `toStoredFields` dan ke uji.
- **SC-1** Contoh tangga lengkap (`lengkap()` di `scaffold/model.test.ts`) harus selalu lolos telaah tanpa error dan saran. Aturan baru wajib menjaga uji ini hijau.
- **SC-2** Aturan telaah yang bersumber dari Peta Keputusan (SC-08, SC-17, SC-18, SC-22, SC-23) membaca jawaban dari `profile.ts` (satu-satunya sumber, PROFIL-1). Dilarang menduplikasi aturan pemetaan di tempat lain. Satu dokumen tangga per pasangan TP dan rombel (id `tpId_classId`); jangan mengubah pola id tanpa migrasi (DATA-1).
- **RPM-1** Contoh "Norma dan Aturan" dari Buku Saku RPM v3 (`lengkap()` di `rpm/model.test.ts`) harus selalu lolos ceklis tanpa error dan saran. Aturan baru wajib menjaga uji ini hijau.
- **RPM-2** Kode ceklis RPM-01..RPM-19 adalah penomoran kanonik; menambah atau mengubah butir berarti memperbarui `CEKLIS`, uji, dan `docs/PROTOKOL.md`. Butir audit mandiri tidak boleh dihitung "lolos" sebelum dicentang guru.
- **RPM-3** Template Excel yang diunduh harus terbaca kembali dan isian tunggal dikenali dari kode (uji round-trip, termasuk lewat berkas Excel sungguhan). Mengubah `SCALARS` di `fields.ts` otomatis mengubah editor dan template; uji `template.test.ts` harus tetap hijau.
- **ROLE-1** Peran admin HANYA dari custom claim yang dipasang lewat Admin SDK, dibaca klien hanya untuk menampilkan menu; penegakan selalu di `firestore.rules` (`isAdmin()`). Dilarang menyimpan peran di dokumen yang dapat ditulis klien. Kueri pustaka untuk guru wajib memuat `where("status","==","terbit")`.
- **SET-1** Menyimpan pengaturan tidak boleh mengubah `plan` atau `ownerId` (dijaga rules; uji manual setelah mengubah `firestore.rules`).### Modul siswa
- **MOD-1** Modul acuan lengkap (`lengkapModul()` di `modul/fixture.ts`) harus selalu lolos ceklis tanpa error dan saran. Fixture ini sementara (buku saku tanpa contoh utuh); bila diganti dengan modul contoh pemilik produk, perbarui uji agar tetap menjaga aturan.
- **MOD-2** Kode MOD-01..MOD-14 adalah penomoran kanonik ceklis Bagian L; menambah atau mengubah butir berarti memperbarui `CEKLIS`, uji, dan `docs/PROTOKOL.md`. Jumlah subunit selalu mengikuti jumlah tangga yang dirujuk, tidak dihitung ulang.
- **MOD-3** Template Excel modul yang diunduh harus terbaca kembali (uji round-trip, termasuk lewat berkas Excel sungguhan); hal yang tidak dikenali dilaporkan sebagai catatan, tidak hilang diam-diam. Mengubah kode atau nama lembar berarti memperbarui `template.ts`, petunjuk, dan uji.
- **MOD-4** Audit modul acuan nyata ("Aku Anak Sehat") dikunci di `acuan.test.tsx` (26 temuan per kode dan tingkat). Mengubah aturan ceklis berarti angka itu ikut berubah; ubahlah HANYA bersama keputusan pemilik produk dan perbarui `docs/ACUAN-MODUL.md`. Dilarang melonggarkan aturan hanya agar modul acuan lolos tanpa keputusan tertulis.
- **PRIV-1** Tampilan siswa (pratinjau dan cetak) tidak boleh memuat kunci jawaban, catatan PAK, elemen PAK, atau catatan Islami; kunci hanya di halaman guru dan hanya bila diminta. Dijaga uji `ModulPreview.test.tsx`; bidang guru-saja baru wajib ditambahkan ke uji itu.
- **PRINT-1** Saat mencetak, menu, sidebar, dan kontrol disembunyikan (`print:hidden`); layar cetak tidak boleh memuat kolom kosong bekas sidebar. Periksa ulang lewat Cetak atau Simpan PDF setiap mengubah `AppShell` atau pratinjau.

### AI (khusus admin)
- **AI-1** Hasil AI TIDAK PERNAH berstatus terbit atau siap: selalu `draf` di pustaka (`buildLibraryPayload`, diuji). Penerbitan hanya oleh admin setelah meninjau. Audit mandiri (RPM-04..07) tidak pernah diisi mesin. CP disalin dari bank CP, bukan dari model.
- **AI-2** Instruksi sistem berversi: mengubah `INSTRUKSI`, skema, atau berkas `functions/prompts/*` berarti menaikkan `PROMPT_VERSION` (RPM: `rpm-ai/config.ts`; modul: `modul-ai/config.ts`) dan menjalankan uji `generate.test.ts` terkait; setelah deploy, hasilkan satu RPM contoh dan pastikan temuan kunci masih bermunculan sebelum dipakai massal.
- **AI-3** Kebijakan yang bersumber dari masukan admin (PAK kosong, Islami nonaktif, format cetak, jumlah subunit = jumlah tangga, audit pintu masuk kosong) ditegakkan secara deterministik di `enforcePolicy` setelah setiap keluaran model dan setelah perbaikan; dilarang menggantinya dengan permintaan di dalam prompt saja. Kebijakan baru ditambahkan ke `enforcePolicy` beserta ujinya.
- **AI-4** Penyedia model hanya dihubungi lewat `Deps["callModel"]`; adaptor Gemini ada di `src/features/ai-shared/gemini.ts` dan teruji dengan klien palsu. Skema keluaran (`rpm-ai/schemas.ts`, `modul-ai/schemas.ts`) hanya boleh memakai kata kunci JSON Schema yang dijaga uji `gemini.test.ts` (type, properties, required, items, enum, description, minItems, maxItems, minimum, maximum); menambah kata kunci lain berarti memeriksa dukungan `responseJsonSchema` Gemini lebih dulu. Mengganti model atau tingkat berpikir berarti menjalankan satu contoh RPM dan satu modul sebelum dipakai massal (AI-2).
- **AI-5** `aiAccess/{uid}.fitur` kini dapat memuat fitur AI (`rpm`, `modul`) dan fitur LMS (`tugas`, `kuis`); fungsi AI hanya memeriksa `rpm` dan `modul`. `setAiAccess` WAJIB di-deploy ulang agar menerima `tugas` dan `kuis`. Akses AI ditegakkan di server (`requireAiAccess` memakai `ai-access/policy.ts`), tidak pernah hanya di klien: pemilik terverifikasi atau akun dengan `aiAccess` aktif untuk fitur itu; kuota harian dan bulanan (hari WIB) diambil dalam satu transaksi sebelum memanggil model. Koleksi `aiAccess` dan `aiUsage` tidak dapat ditulis klien (hanya fungsi); perubahan akses hanya lewat `setAiAccess` (admin). Selama hasil AI masuk pustaka bersama, penyusunan juga mensyaratkan claim admin; membuka untuk non-admin berarti lebih dulu menyediakan tujuan simpan ke ruang kerja pribadi. Halaman Akses AI dan menunya hanya tampilan untuk admin.
- **FN-1** Fungsi dibundel dari `src/` yang sama (`functions/build.mjs`); validator mutu tidak boleh diduplikasi di dalam `functions/`. `npm --prefix functions run build` harus lolos (tipe dan bundel) sebelum deploy. Kunci API hanya sebagai secret fungsi; dilarang ada di kode, `.env` klien, atau repo.
- **FN-2** Setiap fungsi yang dapat dipanggil klien wajib memeriksa `request.auth` dan claim di server, memvalidasi masukan, dan memiliki batas pemakaian.

### Pengembangan lokal
- **DEV-1** Setelah menimpa berkas dari paket pembaruan, jika `package.json` ikut berubah (lihat changelog), jalankan `npm install` SEBELUM `npm run build` atau `npm run dev`. Lalu commit `package-lock.json` yang diperbarui; tanpa itu `npm ci` di workflow GitHub gagal.
- **DEV-3** `scripts/cek-deps.mjs` (dijalankan oleh `predev`, `prebuild`, `pretest`) tidak boleh dilepas dari skrip npm. Bila muncul pesannya, ikuti petunjuknya sebelum mencari penyebab lain.
- **DEV-2** Sebelum push: `npm test` dan `npm run build` keduanya lolos.
- **DEV-4** Setiap berkas yang diimpor kode harus ada di repo. Setelah menerapkan paket pembaruan, jalankan `npm run build` (menjalankan `tsc`) sebelum commit; galat "Cannot find module './...'" berarti berkas baru dari paket belum tersalin. Paket pembaruan dengan banyak berkas dikemas sebagai zip berstruktur folder asli; salin semuanya.
- **DEV-5** `functions/` punya `package.json` sendiri: setelah clone baru atau setelah `functions/package.json` berubah, jalankan `npm --prefix functions install` sebelum `npm --prefix functions run build` atau `deploy`. `functions/cek-install.mjs` (skrip `prebuild`) tidak boleh dilepas; bila pesannya muncul, ikuti petunjuknya sebelum mencari penyebab lain.
- **DEV-6** Paket pembaruan dipasang BERURUTAN menurut nomor versi di `CHANGELOG.md`; satu paket dapat bergantung pada berkas di paket sebelumnya. Setelah memasang, jalankan `npm run build` (atau `npm run dev`) sebelum commit. Galat "Failed to resolve import" atau "Cannot find module './...'" pada berkas yang baru dipasang berarti ada paket yang terlewat: pasang paket kumulatif (memuat semua berkas yang berubah sejak versi yang terakhir terpasang), jangan menulis ulang berkas yang hilang dari ingatan.

### Penayangan
- **DEPLOY-1** `public/.htaccess` ikut terbawa ke `dist/`; refresh di rute dalam (mis. `/app/kelas`) tidak menghasilkan 404.
- **DEPLOY-2** Semua `VITE_FIREBASE_*` terisi di GitHub Secrets; `package-lock.json` ter-commit.
- **DEPLOY-3** Fungsi milik proyek ini hanya `generateRpm` dan `generateModul`: `firebase deploy --only functions:generateModul,functions:generateRpm`. Galat "missing permission on the build service account" berarti akun Compute Engine bawaan belum punya peran pembangun (daftar lengkap dan caranya di README langkah 3; `gcloud` tidak harus terpasang, pakai Cloud Shell di Console; baca baris "Permission ... denied" pada log Cloud Build untuk peran yang kurang). Galat 403 pada Cloud Resource Manager berarti akun Firebase CLI salah atau kurang peran (`firebase login:list`, `firebase projects:list`, peran Owner/Editor di IAM). Rahasia fungsi hanya `GEMINI_API_KEY`; deploy yang menanyakan rahasia atau parameter lain berarti kode lama masih terpakai.

## Checklist halaman baru (salin ke catatan perubahan)
Uji lebar: **360, 390, 768, 1366, 1920, 2560 px** (DevTools → ikon perangkat → Responsive → isi lebar manual).
- [ ] 360 / 390: tidak ada gulir horizontal; tombol utama terjangkau jempol; menu bawah tidak menutupi isi
- [ ] 768: tidak terlihat seperti HP yang dilebarkan, tidak seperti PC yang dipaksa sempit
- [ ] 1366: tidak ada elemen terpotong
- [ ] 1920 / 2560: isi mengisi area kerja, tidak ada lautan kosong di kiri-kanan
- [ ] Memakai `PageHeader` dan pola kolom dari `docs/DESAIN.md`
- [ ] Keadaan kosong, memuat, dan error sudah dirancang (bukan hanya keadaan terisi)
- [ ] Koleksi data baru sudah ada di `firestore.rules` (RULES-2)
- [ ] `npm install` dijalankan bila `package.json` berubah (DEV-1); `npm test` hijau dan `npm run build` lolos
- [ ] Entri `CHANGELOG.md` + baris "Cek ulang" ditulis

## Riwayat regresi
Format: tanggal – gejala – penyebab akar – perbaikan – kontrak yang ditambahkan.

2026-12-04 – `npm run build` 0.12.0 gagal (14 galat TypeScript) – berkas `modul-ai/types.ts`, `context.ts`, `validate.ts` tidak ada di repo dan `writeSheets` (rpm/excel.ts) belum menerima parameter lebar kolom; paket 0.11.0 tidak terpasang utuh (fungsi `generateModul`, prompt Buku Saku Modul v5, konfigurasi, klien, dan panel AI modul juga hilang) – semuanya dilengkapi, `writeSheets` diberi parameter `widths` opsional – kontrak DEV-4 ditambahkan.
2026-12-04 – `npm --prefix functions run deploy` gagal dengan 10 galat TS2307/TS7006 pada `functions/src/index.ts` – dependensi `functions/` belum dipasang di komputer lokal (folder itu punya `package.json` sendiri) – ditambahkan `functions/cek-install.mjs` sebagai `prebuild` – kontrak DEV-5 ditambahkan.
2026-12-04 – deploy fungsi 403 (Cloud Resource Manager), lalu "No function matches the filter: default:analisisKuisLmsAi" dan permintaan `ANTHROPIC_API_KEY` – akun CLI belum sesuai; nama fungsi di perintah deploy bukan milik proyek ini; kode masih memakai Anthropic padahal pemilik memakai Gemini – akun diperbaiki, AI dialihkan ke Gemini (0.12.3), README memuat perintah deploy yang benar – kontrak DEPLOY-3 dan AI-4 ditambahkan.
2026-12-04 – deploy `generateModul`/`generateRpm` gagal di Cloud Build ("missing permission on the build service account") – akun layanan Compute Engine bawaan proyek baru belum berizin membangun fungsi (bukan galat kode) – peran `roles/cloudbuild.builds.builder` diberikan di IAM, langkah dicatat di README – kontrak DEPLOY-3 diperluas lewat README.
2026-12-06 – butir "Akses AI" di sidebar terpotong oleh garis pemisah pada tinggi layar 900 px; keadaan kosong (Kelas, Tujuan, Beranda) tampil patah-patah di HP – spasi sidebar terlalu longgar sejak 0.13.0 menambah grup Admin; kalimat dipecah manual menjadi beberapa baris bergaris – sidebar dirapatkan dan daftar menu bergulir sendiri, `.garis-buku > p` dibuat mengalir, `EmptyState` diperkenalkan – kontrak UI-2 dan UI-4 ditambahkan.
2026-12-06 – `npm run dev` gagal: "Failed to resolve import ../app/demo" pada `DemoIsiSekali.tsx` – paket 0.17.0 (berisi `app/demo.ts`) tidak terpasang, sedangkan paket 0.18.0 bergantung padanya – dibuat paket kumulatif 0.14.0 sampai 0.18.1 (36 berkas) – kontrak DEV-6 ditambahkan.
2026-12-06 – halaman Pengaturan: pilihan Profil sekolah tergencet menjadi kotak sempit dengan teks terpotong ("Pinggira") pada layar 1440 px – kolom pilihan bersarang di dalam kolom dua-bagian halaman dan memakai breakpoint layar, bukan lebar wadah – diganti container query (`@container`) pada `ProfileQuestions` – kontrak LAYOUT-1 sampai LAYOUT-6 diperiksa pada Pengaturan dan Kelas.
2026-12-06 – deploy `setAiAccess`/`generateRpm`/`generateModul` gagal lagi dengan "missing permission on the build service account" (build kedua dengan pesan sama) – izin akun Compute Engine bawaan untuk membangun fungsi belum diberikan atau tidak lengkap (bukan galat kode; fungsi lama berstatus gagal sehingga muncul "updating") – README langkah 3 dilengkapi daftar peran (builds.builder, logging.logWriter, artifactregistry.writer, run.builder, storage.objectViewer, datastore.user, firebaseauth.viewer) dan cara membaca log – kontrak DEPLOY-3 diperluas.
2026-12-06 – perintah pemberian peran tidak pernah berjalan: `gcloud` tidak dikenali di PowerShell pemilik, sehingga deploy terus gagal dan log Cloud Build berisi "service account ... does not have permission to write the logs" – README hanya menyebut PowerShell dan gcloud – ditambahkan petunjuk Cloud Shell dan IAM Console tanpa memasang gcloud.
