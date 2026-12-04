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

## Mengaktifkan AI untuk admin (Cloud Function)
AI memakai **Google Gemini** (bukan Anthropic). Prasyarat: paket Firebase Blaze, peran admin sudah dipasang (lihat atas), dan **kunci API Gemini** dari Google AI Studio (aistudio.google.com/apikey).
1. `npm i -g firebase-tools`, lalu `firebase login` dengan akun yang menjadi Owner/Editor proyek `kelasku-e69c2` (cek dengan `firebase login:list` dan `firebase projects:list`).
2. `npm --prefix functions install` (folder `functions/` punya dependensi sendiri; wajib setelah clone baru atau setelah `functions/package.json` berubah).
3. `firebase functions:secrets:set GEMINI_API_KEY` (tempel kunci Gemini; masukan tersembunyi, kunci tidak disimpan di repo).
4. `firebase deploy --only functions:generateModul,functions:generateRpm` (otomatis membangun dahulu). Hanya dua fungsi itu milik proyek ini; nama fungsi lain akan gagal dengan "No function matches the filter". Publikasikan juga `firestore.rules` bila belum. Pada deploy pertama, API Cloud Run dan Eventarc diaktifkan otomatis; bila gagal karena izin yang belum menyebar, tunggu beberapa menit lalu ulangi.
5. Opsional, buat `functions/.env` (tidak ikut repo) berisi `GEMINI_MODEL=gemini-3.8-flash` dan/atau `GEMINI_THINKING=low` (pilihan: low, medium, high; makin tinggi makin lambat dan mahal). Bawaan: `gemini-3.8-flash` dengan `low`. Deploy ulang setelah mengubahnya.
6. Masuk sebagai admin, buka RPM > Pustaka atau Modul siswa > Pustaka, gunakan panel "Susun dengan AI".
Biaya: tiap pembuatan RPM = 4 sampai 5 panggilan model, tiap modul = 2 + jumlah subunit panggilan, dengan instruksi sistem puluhan ribu token. Pasang *budget alert* di Google Cloud dan pantau kuota di Google AI Studio; batas harian per admin ada di `src/features/rpm-ai/config.ts`. Bila kunci Gemini berada di tingkat gratis, batas laju (429) dapat muncul saat subunit dibuat paralel; fungsi mengulang otomatis sampai 3 kali.
