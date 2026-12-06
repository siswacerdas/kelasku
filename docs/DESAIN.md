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

