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
- **FN-1** Fungsi dibundel dari `src/` yang sama (`functions/build.mjs`); validator mutu tidak boleh diduplikasi di dalam `functions/`. `npm --prefix functions run build` harus lolos (tipe dan bundel) sebelum deploy. Kunci API hanya sebagai secret fungsi; dilarang ada di kode, `.env` klien, atau repo.
- **FN-2** Setiap fungsi yang dapat dipanggil klien wajib memeriksa `request.auth` dan claim di server, memvalidasi masukan, dan memiliki batas pemakaian.

### Pengembangan lokal
- **DEV-1** Setelah menimpa berkas dari paket pembaruan, jika `package.json` ikut berubah (lihat changelog), jalankan `npm install` SEBELUM `npm run build` atau `npm run dev`. Lalu commit `package-lock.json` yang diperbarui; tanpa itu `npm ci` di workflow GitHub gagal.
- **DEV-3** `scripts/cek-deps.mjs` (dijalankan oleh `predev`, `prebuild`, `pretest`) tidak boleh dilepas dari skrip npm. Bila muncul pesannya, ikuti petunjuknya sebelum mencari penyebab lain.
- **DEV-2** Sebelum push: `npm test` dan `npm run build` keduanya lolos.
- **DEV-4** Setiap berkas yang diimpor kode harus ada di repo. Setelah menerapkan paket pembaruan, jalankan `npm run build` (menjalankan `tsc`) sebelum commit; galat "Cannot find module './...'" berarti berkas baru dari paket belum tersalin. Paket pembaruan dengan banyak berkas dikemas sebagai zip berstruktur folder asli; salin semuanya.
- **DEV-5** `functions/` punya `package.json` sendiri: setelah clone baru atau setelah `functions/package.json` berubah, jalankan `npm --prefix functions install` sebelum `npm --prefix functions run build` atau `deploy`. `functions/cek-install.mjs` (skrip `prebuild`) tidak boleh dilepas; bila pesannya muncul, ikuti petunjuknya sebelum mencari penyebab lain.

### Penayangan
- **DEPLOY-1** `public/.htaccess` ikut terbawa ke `dist/`; refresh di rute dalam (mis. `/app/kelas`) tidak menghasilkan 404.
- **DEPLOY-2** Semua `VITE_FIREBASE_*` terisi di GitHub Secrets; `package-lock.json` ter-commit.
- **DEPLOY-3** Fungsi milik proyek ini hanya `generateRpm` dan `generateModul`: `firebase deploy --only functions:generateModul,functions:generateRpm`. Galat 403 pada Cloud Resource Manager berarti akun Firebase CLI salah atau kurang peran (`firebase login:list`, `firebase projects:list`, peran Owner/Editor di IAM). Rahasia fungsi hanya `GEMINI_API_KEY`; deploy yang menanyakan rahasia atau parameter lain berarti kode lama masih terpakai.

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
