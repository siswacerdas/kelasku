# Pedoman desain Kelasku

## Identitas: "buku kerja guru"
Bukan dasbor SaaS. Rujukannya adalah buku induk dan buku tulis: kepala halaman bergaris tebal, daftar berbaris, garis buku.
- Warna: `ink` #14302B (tinta/papan tulis), `paper` #F3F6F4, `moss` #3D6B5F, `chalk` #E8B730 (kapur; hanya untuk aksi utama dan penanda aktif), `mist` #D9E3DE.
- Huruf: Bricolage Grotesque (judul dan penanda), Public Sans (isi).
- Penanda khas: garis tebal di bawah `PageHeader`, motif `.garis-buku` untuk keadaan kosong dan daftar, sidebar `ink` dengan penanda aktif kuning di kiri.

## Larangan (tanda halaman generik)
- Deretan kartu identik dengan sudut bulat dan bayangan sama. Utamakan **baris, tabel, daftar bergaris, atau kolom**; kartu hanya bila isinya benar-benar objek yang berdiri sendiri.
- Gradasi dekoratif, ikon emoji, hero tengah dengan tiga fitur di bawahnya.
- Label huruf kapital berjarak di atas setiap judul; penomoran 01/02/03 untuk isi yang bukan urutan.
- Teks seperti "Welcome back" atau "Supercharge your workflow". Tulis dari sudut pandang guru: sebut pekerjaannya ("Susun rencana pembelajaran"), bukan fiturnya.

**Uji 5 detik**: tutup logo; apakah halaman masih terasa sebagai Kelasku? Bila tidak, rancang ulang.
**Wajib per halaman baru**: tulis satu kalimat "ide visual halaman" di entri changelog (apa yang membuat halaman ini bukan templat).

## Resep tata letak responsif
- **Kerangka**: semua halaman `/app/*` berada di `AppShell`; jangan membuat pembungkus lebar sendiri.
- **Lebar isi**: area kerja mengisi sisa layar sampai `110rem`. Jangan menaruh `max-w-3xl mx-auto` pada seluruh halaman.
- **Skala**: ukuran memakai rem; root font naik di ≥1920px (112,5%) dan ≥2560px (125%) sehingga PC beresolusi tinggi tidak terlihat kecil.
- **Layar lebar**: isi bertambah **kolom**, bukan teks yang memanjang. Pola: `grid xl:grid-cols-[minmax(0,1fr)_26rem] 2xl:grid-cols-[minmax(0,1fr)_30rem]` (utama + panel samping). Daftar data: `grid-template-columns: repeat(auto-fill, minmax(20rem, 1fr))`.
- **Teks bacaan**: dibatasi `max-w-[65ch]`; sisa lebar dipakai panel samping atau kolom ringkasan.
- **HP**: satu kolom, aksi utama di dasar layar atau di bawah judul, tabel lebar dibungkus `overflow-x-auto` di dalam wadahnya sendiri, ruang bawah `pb-28` karena menu bawah.
- **Tabel input nilai** (halaman paling padat): di PC tabel penuh dengan kepala tetap; di HP berubah menjadi daftar per siswa.
- **Halaman padat dengan rel samping** (mis. papan alur + telaah + rekap): kolom utama tetap penuh sampai `min-[110rem]` (1760 px), baru rel samping (28rem) muncul di kanan; di bawah itu rel berada di bawah papan. Jangan memakai `2xl` untuk memisahkan rel pada halaman yang memiliki dua kolom isi, karena kolom menyempit di 1536 px.

## Revisi 0.14.0: perangkat desain, halaman depan, masuk, beranda, sidebar
Penilaian awal (dengan tangkapan layar nyata): identitas "buku kerja guru" hanya hidup di garis tebal dan penanda kuning; semua halaman berkerangka sama; keadaan kosong berupa dua baris teks; tidak ada halaman depan; kekuatan produk ("isi sekali") hanya tertulis, tidak terlihat.

**Satu hal yang diingat: jejak.** Rantai dokumen (kelas, CP, TP, ATP, tangga, RPM dan modul) digambar sebagai garis jahitan putus-putus dengan penanda status. Muncul di beranda (melintang di PC, tegak di HP), di halaman depan (bernomor, karena urutannya nyata), dan di sidebar (grup Perencanaan). Jahitan = urutan; jangan dipakai sebagai hiasan.

**Warna punya makna** (token di `index.css`): kuning kapur = aksi utama dan penanda aktif; biru pena (`pena`, #1F4FA3) = tulisan guru dan catatan tepi pada lembar contoh; hijau lumut = acuan; ink = teks dan status siap.

**Kertas dan alat dibedakan.** Dokumen (lembar contoh, kelak pratinjau RPM dan modul) memakai `.lembar` (kertas hangat `kertas`, garis margin biru pena) dan huruf Literata (`font-dokumen`); alat memakai Public Sans dan Bricolage Grotesque seperti sebelumnya.

**Komponen**: `Logo` (pembatas buku berjahit), `Jejak`, `EmptyState` (teks yang mengalir wajar, aksi pertama, dan bayangan samar bentuk hasil; disembunyikan di HP), `ContohLembar` (lembar RPM contoh dengan catatan tepi "dari Tujuan", "dari Tangga pertemuan"; catatan di margin kanan pada layar lebar, baris kecil di HP).

**Halaman**
- Halaman depan `/`: pembuka berupa lembar contoh (bukan slogan dan tiga kartu fitur); bagian tengah jejak bernomor; daftar "Sudah tersedia" dan "Menyusul" yang jujur; tanpa klaim jumlah pengguna atau harga.
- Masuk `/login`: kolom ink berisi tombol, sisi kanan lembar contoh.
- Beranda: jejak berstatus dari data, satu langkah berikutnya yang besar (di HP tampil paling atas), dan "Menyusul". Tidak ada angka ringkasan hiasan.
- Sidebar: grup Perencanaan berjahit, blok pengguna dengan inisial, dirapatkan agar seluruh menu muat pada tinggi 800 px.

**Belum**: halaman kerja inti (TP, alur, tangga, RPM, modul) masih berpola lama selain keadaan kosong di Kelas dan Tujuan; jejak belum dipasang di kepala halaman kerja (`current` sudah didukung); pratinjau dokumen belum memakai `.lembar`.

## Revisi 0.15.0: jejak di halaman kerja
- **Jejak mini** (`JejakMini`, lewat prop `jejak` pada `PageHeader`): di bawah judul setiap halaman kerja, deretan titik berjahit bertanda halaman yang sedang dibuka; di HP berupa satu baris "langkah N dari 7" dengan tautan sebelumnya dan berikutnya.
- **Jejak per TP** (`TpJejak`) pada daftar Tujuan: tiap TP menunjukkan sampai mana ia dipakai (alur dengan nomor urutan, tangga, RPM, modul); titik penuh = sudah ada, putus-putus = belum. Butir menaut ke halamannya.
- Tombol "Ubah" pada baris TP berupa tombol berbingkai; "Hapus" tetap teks, karena berbahaya dan tidak perlu menonjol.
- **Belum**: baris daftar RPM dan modul masih pola lama (teks dan tautan); pratinjau dokumen belum memakai `.lembar`; halaman Alur dan Tangga belum diberi keadaan kosong atau pengelompokan baru.

## Revisi 0.16.0: baris dokumen, pratinjau kertas, keadaan kosong menyeluruh
- `BarisDokumen`: baris daftar seragam untuk RPM dan modul (keterangan kecil, judul, penanda status, ringkasan mutu di kiri; aksi utama berbingkai dan aksi sekunder berupa teks di kanan pada layar lebar). Tombol berbahaya (Hapus) tetap teks.
- Pratinjau modul: di layar tampil sebagai kertas hangat di atas meja (latar mist), tanpa mengubah isi atau huruf dokumen; saat cetak kembali putih polos.
- `EmptyState` kini dipakai di Kelas, Tujuan, Alur, Tangga, RPM, dan Modul (termasuk pustaka). Pengecualian: pencarian CP tanpa hasil dan "Belum ada TP di kelas ini" pada Alur (blok kecil di dalam kolom).
- **Belum**: halaman Pengaturan, Dokumen, Asesmen, Nilai (placeholder) dan editor RPM dan modul belum ditinjau ulang; pratinjau RPM belum ada.

## Revisi 0.17.0: halaman depan dibangun ulang
Penilaian pemilik: halaman depan 0.14.0 generik dan membuat orang menutup halaman. Diagnosis: komposisi SaaS standar (judul besar kiri, kartu kecil kanan); tidak ada masalah yang dikenali guru; klaim hanya tertulis; lembar contoh terlalu kecil dan statis.

**Konsep baru: klaim dibuktikan, bukan ditulis.**
- **Peragaan "ketik sekali"** tepat di bawah judul: pengunjung mengetik satu tujuan pembelajaran (tulisan biru pena) dan empat dokumen contoh (Alur, Tangga, RPM, Modul siswa) mengambilnya, ditandai **stabilo** kuning, dengan bahasa tiap dokumen ("Peserta didik mampu...", "Kamu akan dapat..."). Tiga contoh siap pilih. Tidak menyimpan apa pun.
- **Masalah yang dikenali guru**: deretan nama berkas berserakan (`RPM_IPAS_5A_FINAL_fix(2).docx`) dengan kalimat "Satu perubahan kecil, enam berkas dibuka", lalu jawabannya: tujuan hanya ada di satu tempat.
- **Judul** langsung ke masalah ("Tujuan yang sama, jangan diketik berulang kali") dengan stabilo pada frasa kuncinya, dan catatan pembuka bertulisan tangan.
- **Perangkat baru**: `.stabilo` (penanda kuning, digoreskan sekali saat contoh diganti; mati bila pengguna memilih gerak minimal), `font-tulisan` (Caveat) untuk catatan pendek.
- Bagian jejak berjahit, "Sudah tersedia dan Menyusul", dan penutup dipertahankan.

## Revisi 0.18.0: cuplikan, paket, dan halaman masuk selaras
Referensi pemilik: template Figma "Educate" (landing page perangkat lunak sekolah). Dinilai sebagai daftar bagian, bukan arah tampilan: gradasi ungu, foto stok, tiga kartu ikon pastel, dan kartu bernomor adalah bentuk generik yang justru dihindari; testimoni dan angka pengguna karangan tidak ditiru.
- **Cuplikan aplikasi** ("Begini rupa ruang kerjanya"): dua blok berselang-seling dengan tangkapan layar nyata (Beranda dan daftar Tujuan) dalam bingkai jendela. Tidak ada ilustrasi stok.
- **Paket** (`PaketHarga`): Gratis (kertas berbingkai) dan Premium (terbalik, latar ink); data dari `app/paket.ts`. Harga belum ada: tampil "Segera diumumkan". Tanpa tombol bulanan/tahunan sebelum ada harga.
- **Masuk**: sisi kanan memakai peragaan "ketik sekali" versi ringkas (judul bertanda stabilo, lalu RPM dan modul). Komponen `ContohLembar` dihapus karena tidak dipakai lagi.

## Revisi 0.19.0: halaman depan sebagai halaman penjualan
Penilaian pemilik: perubahan 0.17.0 hanya menyentuh huruf; warna dan tata letak tetap tidak cukup baik; yang dijual seharusnya kalimat pembujuk dan tangkapan layar, bukan penjelasan rinci; dan perlu bingkai yang gambarnya bisa dipasang kemudian.
- **Ritme warna** (token baru `krem`, `kapur-muda`): hero ink seperti papan tulis dengan penekanan kuning kapur, lalu krem, kuning lembut, ink, krem, kertas (paket), kuning kapur (ajakan akhir). Warna dipakai sebagai blok berani, bukan latar pucat seragam.
- **Komposisi**: gambar hero menjorok keluar dari hero ke bagian berikutnya; setiap tangkapan layar punya papan warna ber-offset di belakangnya (kedalaman tanpa bayangan lembut); bingkai ponsel berpasangan dengan tinggi bergeser.
- **Isi**: tiap bujukan = catatan tangan, judul pendek, satu kalimat, satu gambar. Dibuang dari halaman depan: daftar jejak tujuh langkah, "Sudah tersedia/Menyusul", bagian masalah berkas, dan peragaan ketik sekali (peragaan tetap ada di halaman masuk).
- **Bingkai gambar** (`FrameGambar`, `app/gambar.ts`): jendela peramban dan bingkai ponsel dengan rasio terkunci; slot kosong menampilkan petunjuk berisi nama berkas dan ukuran. Cara mengganti gambar ada di README.

## Revisi 0.20.0: halaman masuk, menu Asesmen, Pengaturan
- **Masuk** mengikuti halaman depan: papan tulis hijau, kartu krem berisi tombol, gambar aplikasi (slot `langkah`) di atas papan kuning, satu kalimat penarik.
- **Menu Asesmen**: grup berjudul (menaut ke ringkasan) berisi Bank soal, Lembar kerja, Tugas, Kuis; Tugas dan Kuis bertanda **Premium** (pil kuning). Bank soal adalah sumber; lembar kerja, tugas, dan kuis turunannya. Halaman ringkasan memakai `BarisDokumen`; halaman anak memuat gambaran isi, asal data, dan panel Premium (kuning lembut) yang menunjukkan status akses akun. `AsesmenMini` menandai posisi halaman, seperti `JejakMini` pada perencanaan.
- **Placeholder** (Nilai, Dokumen, dan halaman anak Asesmen) ditulis ulang: label "Segera", daftar isi yang akan ada, bayangan lembar; bukan satu kalimat kosong.
- **Pengaturan**: pertanyaan profil memakai container query; pilihan bertumpuk penuh pada kolom sempit dan tiga kolom hanya bila lebar wadah cukup.
- **Akses premium** (sebelumnya Akses AI): fitur dikelompokkan menjadi penyusun AI (RPM, Modul) dan LMS (Tugas, Kuis).

## Revisi 0.21.0: tema meja (bergaya macOS) untuk seluruh aplikasi
Penilaian pemilik: isi aplikasi sangat generik, tidak profesional, dan membuat malas mengurusinya; referensi: tampilan macOS. Diagnosis (dari tangkapan layar): tiap halaman berpola sama (judul besar, garis 4 px, formulir di latar pucat), tombol dan isian bergaya "buku tulis" yang tidak konsisten, tanpa ikon, tanpa kedalaman, dan tanpa rasa "aplikasi".
**Prinsip yang diambil dari macOS (bukan menyalin Apple):** jendela membulat di atas meja; sidebar terang dengan ikon dan pil aktif beraksen; toolbar lengket berlatar kabut dengan judul dan aksi sejajar; kontrol bersegmen untuk tab; daftar berkelompok dalam kartu dengan garis halus; tombol utama beraksen, tombol kedua putih berbatas tipis; cincin fokus lembut; huruf UI netral (Inter); bayangan halus bukan garis tebal.
**Yang dipertahankan dari identitas Kelasku:** jahitan putus-putus untuk urutan nyata (jejak, grup Perencanaan di sidebar), kuning kapur untuk penanda dan Premium, hijau tinta sebagai teks, dan seluruh halaman penjualan dan masuk bertema papan tulis (tidak berubah).
- **Token**: `meja` (latar luar), `sisi` (sidebar), `aksen` dan `aksen-tua` (aksi utama, #1F7A5A), `garis` dan `garis-kuat`; variabel `--color-paper/mist/moss` dan huruf ditimpa di dalam `.tema-meja`, sehingga halaman lama ikut tanpa disunting satu per satu.
- **Komponen**: `.btn` (utama, sekunder, teks, kecil), `.isian`, `.kartu`, `.lencana`; `Ikon` (lucide-react) untuk menu; `PageHeader` sebagai toolbar; `BarisDokumen` dalam kartu berkelompok; status Siap, Draf, Terbit sebagai lencana.
- **Kerangka**: PC berupa jendela setinggi layar dengan isi bergulir di dalamnya; HP berupa bar atas, isi, dan menu bawah berikon.
- **Belum (tahap berikutnya)**: Pengaturan sebagai kelompok bergaya Pengaturan Sistem dengan sakelar; editor RPM, modul, dan tangga (isian padat); dialog sebagai lembar (sheet); palet perintah (Cmd/Ctrl+K); mode gelap; keadaan kosong, tabel, dan daftar siswa yang disegarkan.

## Revisi 0.22.0: tema meja tahap 2
- **Pengaturan** bergaya Pengaturan Sistem macOS: dua kartu (Sekolah dan guru, Profil sekolah), pilihan aktif atau tidak berupa **sakelar** (`Sakelar`), pilihan jawaban profil bertumpuk penuh dengan keadaan terpilih beraksen hijau.
- **Editor RPM, modul, dan tangga**: tombol Kembali dengan ikon, bagian utama (A, B, C, dst.) berupa band abu lembut sebagai penanda, catatan guru berupa kartu kuning lembut, aturan tebal diganti garis halus, pilihan bersegmen terpilih beraksen hijau.
- **Palet perintah** (Ctrl+K atau Cmd+K): lembar pencarian di tengah dengan latar berkabut; baris terpilih berpil hijau; petunjuk keyboard di kaki.
- **Kelas**: daftar kelas berupa kelompok terang berpil hijau untuk yang aktif; daftar siswa kosong memakai `EmptyState`; panel tambah siswa berupa kartu.
- **Belum**: dialog konfirmasi sebagai lembar, mode gelap, tabel siswa dengan baris kontras berselang, halaman Nilai dan Dokumen yang sesungguhnya.

## Revisi 0.23.0: pengalaman pertama akun baru
Beranda akun yang masih kosong menawarkan dua jalan pada kartu "Langkah berikutnya": mulai dari kelas sendiri (tombol utama hijau) atau "Isi data contoh" (tombol kedua) dengan satu kalimat penjelas. Data contoh nyata dan dapat dihapus, bukan tampilan palsu, sehingga pengguna pertama dapat langsung mencoba alur (alur, tangga, RPM, modul) tanpa mengetik.

