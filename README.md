# Kelasku

Aplikasi administrasi guru (rencana pembelajaran, modul ajar, asesmen, rekap nilai) yang kelak berkembang menjadi LMS terbatas.

Stack: Vite + React + TypeScript + Tailwind, Firebase (Auth, Firestore, Storage), deploy ke Hostinger via GitHub Actions.

## Menjalankan lokal
> Setiap kali `package.json` berubah (lihat CHANGELOG), jalankan `npm install` lebih dulu, lalu commit `package-lock.json`. Sebelum push: `npm test` dan `npm run build`.

1. `npm install` (akan membuat `package-lock.json`, **commit file ini**)
2. Salin `.env.example` menjadi `.env`, isi `VITE_FIREBASE_API_KEY`
3. `npm run dev`

## Menyiapkan Firebase (sekali saja)
- Authentication > Sign-in method: aktifkan **Google**; tambahkan `kelasku.io` dan `www.kelasku.io` ke Authorized domains
- Firestore Database: buat database, lalu `npm i -g firebase-tools`, `firebase login`, `firebase deploy --only firestore:rules,storage`
- Google Cloud Console > Credentials: batasi API key ke `kelasku.io/*`, `*.kelasku.io/*`, `localhost`
- Billing: pasang budget alert

## Deploy ke Hostinger
Isi GitHub > Settings > Secrets and variables > Actions > Secrets:
`VITE_FIREBASE_*` (6 nilai dari `.env.example`), `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`.
Data FTP ada di hPanel > Files > FTP Accounts. `FTP_DIR` biasanya `/public_html/` (sesuaikan dengan folder awal akun FTP).
Setiap push ke `main` akan membangun dan mengunggah isi `dist/` otomatis.

## Peran admin (untuk mengelola Pustaka RPM)
Peran admin berupa *custom claim*, dipasang sekali oleh pemilik proyek:
1. `npm i --no-save firebase-admin`
2. Firebase Console > Project settings > Service accounts > Generate new private key; simpan berkasnya di LUAR folder repo (jangan di-commit).
3. `node scripts/set-admin.mjs C:\jalur\kunci.json emailanda@gmail.com`
4. Keluar lalu masuk lagi di aplikasi. Tab Pustaka akan berlabel "(admin)".

## Jika `npm run dev` atau `npm run build` menolak berjalan
Skrip `scripts/cek-deps.mjs` memeriksa dependensi dan menampilkan penyebabnya (paket belum terpasang atau `package.json` belum yang terbaru). Ikuti petunjuk pada pesannya.

## Mengaktifkan AI (Cloud Function)
AI memakai **Google Gemini** (bukan Anthropic). Prasyarat: paket Firebase Blaze, peran admin sudah dipasang (lihat atas), dan **kunci API Gemini** dari Google AI Studio (aistudio.google.com/apikey). Untuk pemakaian sungguhan (apalagi kelak untuk pengguna premium), pakai kunci dari proyek yang **penagihannya aktif (tingkat berbayar)**: pada tingkat gratis, isi permintaan boleh dipakai Google untuk meningkatkan produknya.
1. `npm i -g firebase-tools`, lalu `firebase login` dengan akun yang menjadi Owner/Editor proyek `kelasku-e69c2` (cek dengan `firebase login:list` dan `firebase projects:list`).
2. `npm --prefix functions install` (folder `functions/` punya dependensi sendiri; wajib setelah clone baru atau setelah `functions/package.json` berubah).
3. **Izin akun layanan (proyek baru; langkah ini sering terlewat):** `gcloud` TIDAK harus terpasang di komputer: buka Google Cloud Console, pilih proyek, lalu klik ikon **Activate Cloud Shell** (terminal di kanan atas) dan jalankan versi bash di bawah, atau beri peran lewat IAM > Grant access. Penjelasan lengkap: Cloud Build memakai akun layanan Compute Engine bawaan (`NOMOR_PROYEK-compute@developer.gserviceaccount.com`, nomor proyek ada di tautan log galat). Bila deploy gagal dengan "missing permission on the build service account", beri akun itu peran berikut di Google Cloud Console > IAM, atau lewat PowerShell:
   Cloud Shell (bash):
   ```
   P=kelasku-e69c2; SA=NOMOR_PROYEK-compute@developer.gserviceaccount.com
   for r in roles/cloudbuild.builds.builder roles/logging.logWriter roles/artifactregistry.writer roles/run.builder roles/storage.objectViewer roles/datastore.user roles/firebaseauth.viewer; do
     gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=$r --condition=None --quiet
   done
   ```
   PowerShell (hanya bila gcloud terpasang):
   ```
   $P = "kelasku-e69c2"; $SA = "NOMOR_PROYEK-compute@developer.gserviceaccount.com"
   foreach ($r in "roles/cloudbuild.builds.builder","roles/logging.logWriter","roles/artifactregistry.writer","roles/run.builder","roles/storage.objectViewer","roles/datastore.user","roles/firebaseauth.viewer") {
     gcloud projects add-iam-policy-binding $P --member="serviceAccount:$SA" --role=$r --condition=None
   }
   ```
   Tiga peran pertama sampai `run.builder` dipakai saat membangun (dokumentasi Google: Cloud Build Service Account, penulis log, penulis Artifact Registry, Cloud Run Builder); `storage.objectViewer` untuk membaca kode sumber yang diunggah; `datastore.user` dan `firebaseauth.viewer` dipakai fungsi saat berjalan (Firestore dan pencarian akun). Periksa hasilnya: `gcloud projects get-iam-policy $P --flatten="bindings[].members" --filter="bindings.members:$SA" --format="table(bindings.role)"`. Tunggu sekitar satu menit agar izin menyebar, lalu deploy ulang. Bila masih gagal, buka tautan log Cloud Build dari pesan galat dan cari baris "Permission ... denied": nama izin di baris itu menunjukkan peran yang masih kurang.
4. `firebase functions:secrets:set GEMINI_API_KEY` (tempel kunci Gemini; masukan tersembunyi, kunci tidak disimpan di repo).
5. `firebase deploy --only firestore:rules` (aturan `aiAccess` dan `aiUsage`), lalu `firebase deploy --only functions:generateModul,functions:generateRpm,functions:setAiAccess`. Hanya tiga fungsi itu milik proyek ini; nama lain gagal dengan "No function matches the filter". Pada deploy pertama, API Cloud Run dan Eventarc diaktifkan otomatis; bila gagal karena izin yang belum menyebar, tunggu beberapa menit lalu ulangi.
6. Opsional, buat `functions/.env` (tidak ikut repo): `GEMINI_MODEL=gemini-3.8-flash`, `GEMINI_THINKING=low` (low, medium, high; makin tinggi makin lambat dan mahal), dan `AI_OWNER_EMAILS=surel1@gmail.com,surel2@gmail.com` untuk mengganti daftar pemilik (bawaan: `arif.azwar79@gmail.com`). Deploy ulang setelah mengubahnya.
7. Masuk sebagai admin, buka RPM > Pustaka atau Modul siswa > Pustaka, gunakan panel "Susun dengan AI".

### Siapa boleh memakai AI
- Sekarang hanya **pemilik** (surel Google terverifikasi di daftar pemilik, dan memiliki peran admin). Akun lain, termasuk admin lain, ditolak sampai diberi akses.
- Admin mengatur akses di menu **Akses AI** (khusus admin): surel akun (harus pernah masuk ke Kelasku), fitur (RPM, Modul siswa), batas per hari dan per bulan (hari kalender WIB), catatan, aktif atau tidak, serta pemantauan pemakaian bulan ini (jumlah dan token). Semua dicek ulang di server; halaman hanya tampilan.
- Akun non-admin yang diberi akses sudah tercatat, tetapi **belum dapat menyusun dokumen**: hasil AI masuk pustaka bersama yang hanya dikelola admin. Menyimpan hasil ke ruang kerja pribadi adalah tahap berikutnya untuk fitur premium.

### Model dan biaya
Bawaan `gemini-3.8-flash` dengan tingkat berpikir `low`: model Flash terbaru dengan harga sama seperti `gemini-3.6-flash` (US$0,75 masukan dan US$3,75 keluaran per 1 juta token sampai 31 Desember 2026; mulai 1 Januari 2027 US$1,50 dan US$7,50), dengan cache otomatis untuk instruksi sistem yang besar. `gemini-3.5-flash-lite` (US$0,30 dan US$2,50) lebih murah tetapi diposisikan untuk tugas sederhana; coba hanya setelah satu RPM dan satu modul contoh dibandingkan lewat `GEMINI_MODEL`. Perkiraan kasar (bukan hasil ukur): satu modul 4 subunit sekitar 6 panggilan, 150 ribu token masukan dan 30 sampai 40 ribu token keluaran, jadi sekitar US$0,2 sampai 0,3 sekarang dan US$0,4 sampai 0,6 mulai 2027. Gunakan angka nyata dari halaman Akses AI (token bulan ini) dan Google AI Studio untuk menetapkan batas paket premium. Pasang *budget alert* di Google Cloud. Kunci tingkat gratis dapat terkena batas laju (429) saat subunit dibuat paralel; fungsi mengulang otomatis sampai 3 kali.

## Mengganti gambar halaman depan
Halaman depan memakai bingkai gambar tetap (jendela peramban dan bingkai ponsel). Ukuran bingkai terkunci, jadi mengganti gambar tidak menggeser susunan halaman.
1. Simpan gambar baru di `public/gambar/` dengan **nama yang sama** dengan yang lama (`hero.webp`, `terisi.webp`, `langkah.webp`, `cetak.webp`, `hp1.webp`, `hp2.webp`). Format WebP, PNG, atau JPG; ubah `src` dan `berkas` di `src/app/gambar.ts` bila nama atau format berbeda.
2. Ukuran: layar 1440 × 860 piksel; HP 780 × 1688 piksel (layar 390 × 844 dengan skala 2). Usahakan di bawah 200 KB per gambar.
3. Gunakan tangkapan layar dari tampilan guru biasa dan data contoh: tanpa menu admin, tanpa nama atau surel asli, tanpa data siswa sungguhan.
4. Mengosongkan satu slot: set `src: null` di `src/app/gambar.ts`; bingkai menampilkan petunjuk "Taruh gambar di sini" beserta nama berkasnya. Bingkai juga menampilkan petunjuk yang sama bila berkas gambar gagal dimuat.
5. Jalankan `npm test`: uji memastikan setiap gambar yang ditunjuk ada di `public/gambar/`.

