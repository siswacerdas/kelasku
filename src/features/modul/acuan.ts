/**
 * MODUL ACUAN NYATA: "Unit 1 IPAS: Aku Anak Sehat" (Peredaran Darah v2, SD Muhammadiyah 01 Kukusan),
 * diserahkan pemilik produk sebagai "contoh output modul yang ideal".
 * Isi bacaan disalin apa adanya dari PDF; soal dan aktivitas diringkas seperlunya. Galat ketik pada sumber DIKOREKSI di sini
 * (daftar koreksi ada di docs/ACUAN-MODUL.md). Edisi siswa tidak memuat kunci jawaban, sehingga `kunci` sengaja kosong.
 */
import { emptyAktivitas, emptyModul, emptySoal, type Aktivitas, type ModulFields, type Soal } from "./model";

const so = (jenis: Soal["jenis"], teks: string, extra: Partial<Soal> = {}): Soal => ({ ...emptySoal(jenis), teks, ...extra });
const ak = (a: Partial<Aktivitas>): Aktivitas => ({ ...emptyAktivitas(), ...a });
const REFLEKSI = [
  "Hari ini aku belajar tentang ...", "Poin-poin penting yang kupelajari adalah ...", "Pengetahuan yang kuperoleh ini dapat kuterapkan ketika ...",
  "Adakah hal yang masih membuatmu bingung?", "Apa yang telah kamu lakukan dengan baik dalam kegiatan ini?", "Bagaimana perasaanmu saat mengikuti pembelajaran hari ini?",
];

export function acuanPeredaranDarah(): ModulFields {
  const m = emptyModul();
  Object.assign(m, { mapelId: "ipas", grade: 6, semester: 0, judul: "Aku Anak Sehat", format: "cetak", jumlahTangga: 4 });
  m.dimensiFokus = []; // modul ideal tidak menyatakan Dimensi Profil Lulusan secara eksplisit
  m.pintuMasuk = { sederhana: true, toleran: true, kkoSama: true, fondasi: true }; // dianggap sudah dikonfirmasi pemilik (modul ideal)

  m.halamanGuru = {
    cp: "Peserta didik melakukan simulasi dengan menggunakan gambar/bagan/alat/media sederhana tentang sistem organ tubuh manusia (sistem peredaran darah) yang dikaitkan dengan cara menjaga kesehatan organ tubuhnya dengan benar.",
    tp: [
      { kode: "TP-IPAS-01", teks: "Peserta didik dapat menjelaskan fungsi dari komponen utama dalam sistem peredaran darah manusia.", asesmen: "Tes" },
      { kode: "TP-IPAS-02", teks: "Peserta didik dapat melakukan simulasi sistem peredaran darah manusia dengan menggunakan gambar, bagan, alat, atau media sederhana lainnya.", asesmen: "Kinerja" },
      { kode: "TP-IPAS-03", teks: "Peserta didik dapat mengaplikasikan pengetahuan mereka tentang sistem peredaran darah dan kesehatan organ tubuh dalam konteks kehidupan sehari-hari.", asesmen: "Produk" },
    ],
    materi: ["Mengenal Sistem Peredaran Darah", "Cara Kerja Sistem Peredaran Darah", "Peran Pembuluh Darah & Darah", "Menjaga Kesehatan Sistem Peredaran Darah", "Projek"],
  };

  m.pengantar = {
    salam: "Assalamu'alaikum wr. wb",
    tentang: "Modul ajar ini digunakan sebagai panduan dan pendamping belajar untuk mata pelajaran Ilmu Pengetahuan Alam dan Sosial Unit 1 tentang \"Aku Anak Sehat\" yang mengajarkan peserta didik memahami pentingnya sistem peredaran darah manusia dan hubungannya dengan kesehatan tubuh manusia.",
    mengapa: "Modul ini dirancang untuk digunakan oleh siswa kelas 6 SD Muhammadiyah 01 Kukusan. Dirancang dengan berbagai kegiatan interaktif dan materi yang menarik untuk membantu peserta didik mempelajari konsep-konsep dasar tentang sistem peredaran darah. Dalam modul ini, peserta didik akan menemukan penjelasan mengenai fungsi jantung, pembuluh darah, dan bagaimana darah mengalir ke seluruh tubuh. Selain itu, modul ini juga memuat informasi tentang cara menjaga kesehatan sistem peredaran darah melalui pola makan yang sehat, olahraga teratur, dan kebiasaan hidup bersih.",
    caraPakai: "Melalui kegiatan praktis dan eksperimen sederhana, peserta didik akan diajak mengamati dan memahami bagaimana faktor-faktor tersebut berperan dalam menjaga kesehatan tubuh. Modul ini juga dilengkapi dengan soal-soal latihan dan studi kasus yang dirancang untuk mengasah keterampilan berpikir kritis dan kemampuan memecahkan masalah. Modul ini juga dilengkapi dengan evaluasi yang komprehensif untuk mengukur kemajuan belajar siswa secara berkala.",
    tujuan: "Dengan pendekatan pembelajaran yang menyenangkan dan informatif, diharapkan peserta didik tidak hanya memahami teori, tetapi juga mampu menerapkannya dalam kehidupan sehari-hari. Selamat belajar dan semoga sukses dalam memahami serta menjaga kesehatan tubuh!",
    produk: "",
  };

  m.asesmenAwal = {
    soal: [
      so("isian", "Tulislah 3 nama organ tubuh bagian dalam manusia yang kamu ingat!"),
      so("uraian", "Apa yang dimaksud dengan sistem tubuh manusia?"),
      so("isian", "Tuliskan minimal 2 sistem tubuh manusia yang pernah kamu pelajari!"),
      so("label", "Perhatikan dengan cermat gambar berikut ini dan berilah nama organ dalam tubuh manusia yang ditunjukkan oleh panah pada gambar!"),
      so("isian", "Jelaskan fungsi organ tubuh manusia berikut ini: lambung, paru-paru, jantung!"),
    ],
    motivasi: "Bagaimana, apakah kamu dapat mengerjakan asesmen awal tersebut dengan baik? Jika belum, jangan khawatir! Penting untuk diingat bahwa proses belajar memerlukan waktu dan kesabaran. Cobalah untuk meminta bantuan dari guru atau teman sekelas, atau mencari referensi tambahan seperti buku atau video pembelajaran. Semangat!",
  };

  const sub = (s: Partial<ModulFields["subunit"][number]>) => ({ ...emptyModul().subunit[0], ...s });
  m.subunit = [
    sub({
      judul: "Mengenal Sistem Peredaran Darah",
      orientasi: "Bagian ini akan mengajakmu mengenal sistem peredaran darah manusia sebagai salah satu sistem yang sangat penting dalam kehidupan kita sebagai manusia.",
      jembatan: "",
      pemantik: ["Dari cerita tersebut, apa yang sebenarnya terjadi pada Adam?", "Bagaimana sebaiknya kita berinteraksi (berhubungan dan bermain) dengan teman yang memiliki sakit jantung?", "Apakah mereka yang memiliki sakit jantung tidak boleh berolahraga?"],
      bacaan: [
        "Pada suatu hari yang cerah, Ibu Sari, guru kelas 6 di SD Ramah Anak, berdiri di depan kelasnya. \"Anak-anak, hari ini kita memiliki teman baru di kelas kita,\" kata Ibu Sari dengan senyum lebar.",
        "Seorang anak laki-laki berdiri di sampingnya. \"Namanya Adam. Dia baru saja pindah dari Jakarta. Adam memiliki kondisi kesehatan yang membuatnya tidak bisa melakukan aktivitas fisik yang berat, seperti bermain sepak bola, berlari cepat, atau permainan fisik yang berat lainnya.\"",
        "\"Kenapa, Bu?\" tanya Rani, salah satu siswa di kelas itu.",
        "\"Adam memiliki masalah dengan kesehatan jantungnya,\" jawab Ibu Sari. \"Saat kecil, Adam pernah mengalami operasi jantung karena jantungnya tidak dapat bekerja dengan baik.\"",
        "\"Jadi, Adam tidak bisa bermain bola dengan kita?\" tanya Andi, siswa yang paling cepat berlari di kelas itu.",
        "\"Tepat sekali, Andi,\" kata Ibu Sari. \"Tapi itu tidak berarti Adam tidak bisa bermain dan bersenang-senang bersama kita. Ketika bermain bersama, kamu harus memaklumi kesulitan yang dimiliki Adam. Tidak boleh memaksa Adam untuk melakukan aktivitas yang berat. Kita semua harus memastikan bahwa Adam merasa diterima dan nyaman di kelas kita. Dan mungkin, kita bisa belajar bersama, bagaimana mensyukuri pemberian Allah berupa jantung dan tubuh yang sehat dari pengalaman Adam.\"",
        "Dengan kedatangan teman barunya, kelas itu menjadi lebih paham dan penasaran tentang kesehatan jantung. Mereka menyambut Adam dengan hangat dan berjanji akan selalu membantu Adam jika dia membutuhkannya.",
        "Sistem peredaran darah sangat penting bagi tubuh manusia. Fungsi utamanya adalah mengalirkan oksigen dan nutrisi ke seluruh bagian tubuh. Sistem peredaran darah terdiri dari jantung, pembuluh darah, dan darah. Berikut adalah beberapa komponen utamanya.",
        "Jantung adalah otot yang kuat yang dilindungi oleh tulang rusuk. Jantung terletak di antara paru-paru dan kira-kira sebesar kepalan tangan. Jantung terdiri dari empat ruang: atrium/serambi kanan, atrium/serambi kiri, ventrikel/bilik kanan, dan ventrikel/bilik kiri. Otot-otot di jantungmu berkontraksi untuk mendorong darah bergerak di sekitar ruangan dan kemudian di sekitar tubuh.",
        "Pembuluh darah adalah jaringan tubuh yang penting untuk menjaga kelancaran aliran darah dari jantung ke seluruh tubuh. Pembuluh darah terdiri dari arteri/nadi, vena/balik, dan kapiler. Arteri membawa darah kaya oksigen dari jantung ke seluruh tubuh, sedangkan vena membawa darah yang mengandung karbon dioksida kembali ke jantung. Kapiler adalah pembuluh darah yang sangat halus yang memungkinkan pertukaran zat antara darah dan jaringan tubuh.",
        "Ew, darah! Darah mungkin menjijikkan, lengket, dan kotor, tetapi darah adalah salah satu hal terpenting di dalam tubuhmu. Darah membawa nutrisi dan oksigen ke semua bagian tubuhmu sehingga kamu bisa tumbuh. Orang dewasa memiliki sekitar 5 liter darah di dalam tubuh mereka!",
        "Darah adalah campuran dari empat hal: sel darah merah, sel darah putih, trombosit, dan plasma. Sel darah merah membawa oksigen dari paru-parumu ke seluruh tubuhmu untuk menjagamu tetap sehat. Mereka adalah yang membuat darahmu berwarna merah.",
        "Tetapi apa yang terjadi jika kamu tidak sehat? Darah memiliki sistem pertahanan bawaan. Sel darah putih membantu melindungi darahmu dari penyakit. Ketika kamu sakit, tubuhmu membuat lebih banyak sel darah putih untuk melawan kuman.",
        "Trombosit membantu kamu berhenti berdarah jika kamu melukai diri sendiri. Ketika kamu memberi dirimu luka gores atau menggores siku, darah di sekitar luka cepat menjadi lengket dan keras. Tanpa trombosit, kamu tidak akan pernah berhenti berdarah!",
        "Plasma adalah tempat sel darah merah, sel darah putih, dan trombosit mengapung. Plasma adalah cairan yang sebagian besar membawa air, tetapi juga membawa beberapa nutrisi dan hormon. Plasma juga membawa limbah keluar dari tubuhmu.",
      ],
      aktivitas: [
        ak({ kode: "1.1.A", jenis: "mencari-tahu", judul: "Mengenal Penderita Sakit Jantung", durasi: 30, tujuan: "Mencari informasi yang benar tentang cara bergaul dengan teman yang memiliki sakit jantung.", langkah: ["Lakukan kegiatan ini dengan berkelompok.", "Atur peran kelompokmu dengan baik.", "Carilah informasi di internet, buku perpustakaan, atau bertanya kepada orang dewasa.", "Kumpulkan data yang kamu peroleh dan cek kembali kebenarannya.", "Presentasikan hasil diskusi kelompokmu."], tugas: "Presentasikan hasil diskusi kelompokmu." }),
        ak({ kode: "1.1.B", jenis: "membaca", judul: "Membaca Pemahaman", durasi: 15, tujuan: "Memahami pengertian sistem peredaran darah dan komponen utamanya.", langkah: ["Baca dengan cermat penjelasan tentang jantung, pembuluh darah, dan darah."], tugas: "Jawab pertanyaan secara mandiri dengan sungguh-sungguh dan bertanggung jawab." }),
      ],
      formatif: [
        so("pgk", "Pernyataan di bawah ini yang sesuai dengan pengertian sistem peredaran darah adalah .... (pilihlah semua jawaban yang benar)", { poin: 2 }),
        so("pg", "Apa saja bagian-bagian utama dari sistem peredaran darah manusia?", { poin: 1 }),
        so("pgk", "Apa saja yang termasuk dalam komponen darah? (pilihlah semua jawaban yang benar)", { poin: 2 }),
        so("rumpang", "Lengkapi paragraf rumpang tentang empat ruang jantung!", { poin: 3 }),
        so("uraian", "Jelaskan bagaimana sistem peredaran darah bekerja dalam tubuh manusia dan mengapa sistem ini sangat penting bagi kehidupan manusia.", { poin: 4 }),
      ],
      refleksi: REFLEKSI,
      nilaiIslami: ["Mensyukuri pemberian Allah berupa jantung dan tubuh yang sehat (cerita Adam)"],
    }),
    sub({
      judul: "Cara Kerja Sistem Peredaran Darah",
      orientasi: "Bagian ini akan mengajakmu memahami cara kerja sistem peredaran darah manusia untuk mengalirkan oksigen dan nutrisi serta membuang zat sisa hasil metabolisme.",
      jembatan: "Sekarang, kamu telah memahami pengertian sistem peredaran darah dan fungsinya serta organ-organ tubuh yang berperan dalam sistem peredaran darah. Berikutnya kita perlu memahami cara kerja sistem peredaran darah tersebut. Memahami cara kerja peredaran darah, dapat membuat kita lebih menghargai kompleksitas tubuh manusia dan mensyukuri karunia Allah SWT dengan menjaga kesehatan sistem peredaran darah kita. Semoga aktivitas belajar ini dapat bermanfaat bagi kita semua.",
      pemantik: ["Tulislah bagian-bagian jantung yang berperan dalam sistem peredaran darah!", "Tulislah nama organ tubuh lain yang berperan dalam sistem peredaran darah!"],
      bacaan: [
        "Sekarang, kamu tentu telah memahami bahwa sistem peredaran darah manusia berpusat di jantung sebagai organ yang memompa darah ke seluruh tubuh. Melalui jantung pula darah yang rendah/miskin oksigen dipompa ke paru-paru dan darah yang kaya oksigen kemudian dipompa oleh jantung ke seluruh bagian tubuh.",
        "Yuk, cermati perjalanan darah berikut.",
        "Aku adalah darah yang berada di kaki pemilikku. Aku baru saja selesai mengantarkan oksigen untuk digunakan sebagai energi yang dibutuhkan otot kaki agar dapat berlari dengan cepat. Sekarang aku dalam keadaan rendah/miskin oksigen. Sebaliknya, aku mengandung banyak karbon dioksida sebagai zat hasil penggunaan energi. Aku harus segera kembali ke jantung untuk dipompa ke paru-paru untuk mengambil oksigen dan kembali lagi ke jantung untuk dipompa kembali ke sini karena pemilikku butuh banyak oksigen untuk menghasilkan energi agar dapat berlari kencang.",
        "Aku masuk ke jantung melalui pembuluh darah vena cava inferior. Berikutnya aku akan tiba di ruang jantung yang bernama serambi/atrium kanan. Di sini, atrium kanan akan berkontraksi dan aku akan dipompa menuju ke ventrikel/bilik kanan melalui katup trikuspid. Bilik kanan kemudian berkontraksi dan aku akan dibawa menuju ke pembuluh darah arteri pulmonalis melalui katup pulmonalis menuju paru-paru.",
        "Di paru-paru, tepatnya di bagian paru-paru bernama alveolus, aku melepas karbon dioksida dan mengikat/mengambil oksigen. Oksigen ini akan kubawa kembali ke jantung agar aku bisa dipompa oleh jantung ke seluruh bagian tubuh.",
        "Dari paru-paru, aku masuk ke pembuluh darah balik/vena pulmonalis kembali ke jantung. Di jantung, aku akan masuk ke ruang jantung yang bernama atrium/serambi kiri. Serambi kiri ini akan berkontraksi untuk memompaku menuju ke ventrikel/bilik kiri melalui katup mitral. Di bilik kiri, melalui katup aorta aku akan dipompa menuju pembuluh nadi/arteri aorta. Dari aorta aku akan dipompa ke organ tujuanku.",
        "Akhirnya aku akan sampai di kaki yang menjadi tujuanku. Di sana aku akan menuju pembuluh darah kapiler menuju ke sel-sel otot yang memerlukan oksigen. Setelah itu aku akan melepas oksigen dan mengambil karbon dioksida dan kembali lagi ke jantung untuk dipompa ke paru-paru untuk mengambil oksigen. Begitu seterusnya secara berulang-ulang.",
        "Aku dapat melakukan ini lebih dari 100.000 kali setiap harinya karena jantung manusia berdetak lebih dari 100.000 kali setiap hari.",
        "Perjalanan darah sebenarnya dapat dibedakan menjadi dua tahapan, yaitu peredaran darah besar yang menyebarkan darah kaya oksigen dan nutrisi ke seluruh tubuh, dan peredaran darah kecil yang mengeluarkan karbon dioksida dan mengambil oksigen dari paru-paru melalui pernapasan.",
      ],
      aktivitas: [
        ak({ kode: "1.2.A", jenis: "mengamati", judul: "Memahami Cara Kerja Sistem Peredaran Darah", durasi: 30, tujuan: "Mengenali organ-organ tubuh yang berperan dalam sistem peredaran darah dan menyimpulkan jalan darah.", langkah: ["Lihat dan simak video cara kerja sistem peredaran darah.", "Amati gambar jantung dan tuliskan nama bagian yang ditunjuk panah.", "Pisahkan jalan darah miskin oksigen dan kaya oksigen."], tugas: "Isi dua kolom jalan darah berdasarkan hasil pengamatanmu." }),
        ak({ kode: "1.2.B", jenis: "berlatih", judul: "Evaluasi Cara Kerja Sistem Peredaran Darah", durasi: 15, tujuan: "Berlatih menjelaskan cara kerja sistem peredaran darah sesuai tingkat kemampuanmu.", langkah: ["Pilih set latihan sesuai arahan gurumu.", "Kerjakan secara mandiri."], tugas: "Selesaikan semua soal pada set latihanmu." }),
      ],
      formatif: [
        so("label", "Berikan label pada bagian-bagian jantung dalam diagram. Pilih jawaban dari kotak.", { tingkat: "lower" }),
        so("label", "Beri warna pada keempat ruangan jantung untuk menunjukkan darah kaya atau kurang oksigen.", { tingkat: "lower" }),
        so("pg", "Gas apa yang berdifusi dari udara di alveolus ke dalam darah? Centang satu kotak.", { tingkat: "lower" }),
        so("pg", "Gas apa yang berpindah dari darah ke udara di alveolus?", { tingkat: "lower" }),
        so("rumpang", "Lengkapi kalimat tentang zat-zat dalam darah saat melewati jaringan tubuh.", { tingkat: "lower" }),
        so("label", "Berikan label pada bagian-bagian jantung dalam diagram. Pilih jawaban dari kotak.", { tingkat: "higher" }),
        so("uraian", "Jelaskan mengapa dinding otot di sisi kiri jantung lebih tebal daripada dinding di sisi kanan jantung.", { tingkat: "higher" }),
        so("uraian", "Jelaskan mengapa jantung memiliki katup di antara ruang-ruangnya.", { tingkat: "higher" }),
        so("uraian", "Gunakan diagram untuk menjelaskan proses pertukaran gas di paru-paru. Masukkan semua kata kunci dalam kotak.", { tingkat: "higher" }),
        so("uraian", "Jelaskan apa yang terjadi pada zat-zat dalam darah saat melewati jaringan tubuh. Masukkan semua kata kunci dalam kotak.", { tingkat: "higher" }),
      ],
      refleksi: REFLEKSI,
      nilaiIslami: ["Mensyukuri karunia Allah SWT dengan menjaga kesehatan sistem peredaran darah"],
    }),
    sub({
      judul: "Peran Pembuluh Darah & Darah",
      orientasi: "Bagian ini akan mengajakmu mempelajari peran darah dalam tubuh manusia. Kamu akan belajar lebih detail fungsi darah selain fungsinya untuk mengantarkan oksigen dan nutrisi bagi tubuh.",
      jembatan: "Masih ingatkah kamu bagian-bagian darah di awal pembelajaran materi ini? Di bagian ini, kita akan mempelajari lebih detail tentang hal tersebut. Di akhir pembelajaran, kita juga akan dikenalkan pada detak jantung sebagai penghubung untuk materi berikutnya. Tetap semangat ya teman-teman belajar.",
      pemantik: ["Apa yang bisa kamu ingat tentang pembuluh darah? Bicaralah dengan temanmu selama 30 detik."],
      bacaan: [
        "Darah sangat penting. Darah mengangkut oksigen dan nutrisi dari makanan dan air ke tempat mereka dibutuhkan di dalam tubuh. Darah juga mengangkut produk limbah ke paru-paru dan ginjal untuk dikeluarkan dari tubuh.",
        "Kita tahu bahwa darah diangkut di seluruh tubuh oleh berbagai pembuluh darah.",
        "Darah bukan hanya cairan berwarna merah. Darah kita memiliki banyak keistimewaan. Untuk lebih jelasnya, coba kalian cermati video berikut.",
        "Dari video tersebut, kita memperoleh informasi bahwa darah terdiri 4 bagian: plasma, sel darah merah (eritrosit), sel darah putih (leukosit), dan trombosit (platelets).",
        "Darah terdiri dari cairan yang disebut plasma dan sel darah yang mengapung dalam plasma. Jika tabung tes darah dibiarkan berdiri untuk sementara waktu, sel darah akan tenggelam ke bagian bawah tabung tes dan terpisah dari plasma yang merupakan cairan kuning jernih. Ada 55% plasma dan 45% sel darah dalam darahmu. Plasma darah membawa tiga jenis sel darah: sel darah merah, sel darah putih, dan trombosit. Mereka memiliki bentuk yang berbeda dan melakukan fungsi yang berbeda.",
        "Bagaimana, sekarang kamu sudah semakin memahami peran darah dalam tubuh kita kan? Untuk semakin memaknainya, yuk kita lakukan aktivitas berikutnya.",
        "Denyut jantung adalah jumlah kali jantung kita berdetak dalam satu menit. Denyut jantung bisa berubah-ubah, tergantung pada apa yang kita lakukan atau bagaimana perasaan kita. Misalnya, denyut jantung kita bisa menjadi lebih cepat saat kita berlari, atau saat kita merasa takut atau sedih.",
        "Orang dewasa yang sehat biasanya memiliki denyut jantung antara 60 sampai 100 kali per menit saat mereka sedang istirahat. Jika denyut jantung kita terlalu cepat saat kita sedang istirahat, kita mungkin merasa pusing atau lemas. Minum air bisa membantu mengatur denyut jantung kita.",
        "Saat kita berolahraga, sel-sel dan otot-otot di tubuh kita membutuhkan lebih banyak darah yang kaya akan oksigen. Jadi, jantung kita harus bekerja lebih keras untuk memompa darah ke seluruh tubuh, dan ini membuat denyut jantung kita menjadi lebih cepat. Coba deh, ukur denyut nadi kamu saat kamu sedang istirahat, lalu ukur lagi setelah kamu selesai berolahraga. Kamu pasti akan melihat perbedaannya!",
      ],
      aktivitas: [
        ak({ kode: "1.3.A", jenis: "menulis", judul: "Menulis nama dan peran pembuluh darah", durasi: 15, tujuan: "Menuliskan nama dan peran tiga pembuluh darah dalam sistem peredaran darah.", langkah: ["Bicaralah dengan temanmu selama 30 detik tentang pembuluh darah.", "Tulis nama dan peran pembuluh darah secara mandiri.", "Siapkan pensil warna merah dan biru."], tugas: "Lengkapi diagram pembuluh darah dan warnai dengan benar." }),
        ak({ kode: "1.3.B", jenis: "menyimak", judul: "Menyimak video sel darah", durasi: 10, tujuan: "Mengenali empat bagian darah.", langkah: ["Cermati video tentang macam-macam sel darah.", "Isi tabel sel darah, ilustrasi, dan deskripsinya."], tugas: "Ringkas fungsi tiap bagian darah." }),
      ],
      formatif: [
        so("rumpang", "Gunakan kata-kata dalam bank kata untuk mengisi bagian kosong pada diagram pembuluh darah."),
        so("label", "Warnai pembuluh darah dengan warna yang benar untuk menunjukkan darah yang mengandung oksigen dan yang tidak."),
        so("isian", "Lengkapi teka-teki silang sistem peredaran darah dengan jawaban yang benar!", { tingkat: "middle" }),
      ],
      refleksi: REFLEKSI.slice(0, 2).concat(REFLEKSI.slice(3, 5)),
      nilaiIslami: [],
    }),
    sub({
      judul: "Menjaga Kesehatan Sistem Peredaran Darah",
      orientasi: "Aktivitas ini akan mengajakmu belajar dengan melakukan aktivitas untuk mengukur detak jantung, melakukan aktivitas fisik, dan merancang diet yang sehat.",
      jembatan: "Di materi ini, kita akan melakukan penyelidikan sederhana untuk mengidentifikasi, mengukur, dan memaknai perubahan denyut nadi dari aktivitas yang kita lakukan.",
      pemantik: ["Berapa banyak aktivitas olahraga yang bisa kamu pikirkan?", "Mengapa sangat penting untuk mengambil jumlah energi yang tepat dalam sehari?", "Faktor apa yang mungkin menyebabkan seseorang menjadi tidak sehat?"],
      bacaan: [
        "Denyut jantung, juga disebut nadi, adalah jumlah kali jantungmu berdetak per menit dan dinyatakan dengan bpm (beats per minute). Dari pelajaran terakhir, kita tahu bahwa jantung memompa darah ke seluruh tubuh. Nadi kita adalah aliran darah yang dapat dirasakan di bagian-bagian tertentu dari tubuh kita di mana arteri lebih dekat ke permukaan kulit.",
        "Dua tempat paling mudah untuk merasakan denyut nadi adalah di leher dan di pergelangan tanganmu. Cobalah mencari nadi di leher dan kemudian di pergelangan tanganmu dengan mengikuti instruksi. Gunakan dua jari seperti pada gambar, karena ibu jarimu memiliki nadi sendiri.",
        "Olahraga sangat baik untuk kita. Olahraga dapat membawa banyak manfaat, antara lain memperkuat otot termasuk otot jantung, memperbaiki sirkulasi, meningkatkan jumlah oksigen di seluruh tubuh, membantumu merasa tenang, lebih mudah tidur, dan memperkuat tulang.",
        "Setelah mengetahui manfaat yang dapat diperoleh dari olahraga, apakah kamu dan teman-teman telah melakukan hal tersebut?",
        "Untuk mengetahuinya, kita akan melakukan survei untuk mengetahui olahraga atau aktivitas fisik favorit yang sering dilakukan oleh teman-teman kita. Dari data ini, kita akan dapat menggunakannya sebagai program seperti membuat klub baru di sekolah, komunitas lokal, dan lain-lain.",
        "Diet dan olahraga adalah dua komponen penting dalam menjaga kesehatan dan kebugaran tubuh. Diet yang seimbang memberikan nutrisi yang dibutuhkan tubuh untuk berfungsi dengan baik, sementara olahraga membantu dalam mempertahankan berat badan yang sehat, memperkuat otot dan tulang, dan meningkatkan mood dan energi. Kombinasi dari diet sehat dan olahraga teratur dapat membantu mencegah berbagai penyakit seperti obesitas, penyakit jantung, diabetes, dan lainnya. Memahami pentingnya materi ini, yuk kita ikuti kegiatan hari ini dengan sungguh-sungguh.",
        "Tumbuhan membuat makanan mereka sendiri tetapi manusia dan hewan harus makan makanan untuk mendapatkan energi mereka. Energi makanan berasal dari karbohidrat dan lemak. Ingat, karbohidrat bisa berupa gula atau pati.",
        "Kamu mungkin pernah mendengar kata 'kalori'. Kalori adalah satuan pengukuran seberapa banyak energi yang ada dalam makanan atau minuman tertentu.",
        "Pedoman pemerintah memberitahu kita bahwa seorang pria rata-rata membutuhkan sekitar 2500kcal sehari untuk menjaga tubuh yang sehat. Untuk seorang wanita rata-rata, angka tersebut sekitar 2000kcal sehari. Nilai-nilai ini dapat bervariasi tergantung pada usia, ukuran, dan tingkat aktivitas fisik, di antara faktor-faktor lainnya.",
      ],
      aktivitas: [
        ak({ kode: "1.4.1.A", jenis: "mengamati", judul: "Menemukan Denyut Nadimu", durasi: 5, tujuan: "Menemukan denyut nadi di leher dan pergelangan tangan.", langkah: ["Tekan lembut dua jari ke alur di sisi trakea di lehermu.", "Balik tanganmu dan letakkan dua jari di alur pergelangan tangan."], tugas: "Rasakan detak jantungmu." }),
        ak({ kode: "1.4.1.B", jenis: "mencari-tahu", judul: "Menyelidiki Denyut Nadimu", durasi: 35, tujuan: "Menyelidiki pengaruh olahraga terhadap denyut nadi.", langkah: ["Tulis prediksimu.", "Ukur denyut nadi istirahat.", "Lakukan gerakan enerjik 2 menit lalu ukur setiap menit.", "Sajikan data dalam diagram garis."], tugas: "Tuliskan kesimpulan penyelidikanmu." }),
        ak({ kode: "1.4.2.A", jenis: "mencari-tahu", judul: "Membuat Survei Aktivitas Fisik Favorit", durasi: 15, tujuan: "Membuat dan melakukan survei olahraga favorit teman-temanmu.", langkah: ["Buat daftar olahraga yang mungkin disukai.", "Ajukan pertanyaan kepada teman-temanmu.", "Hitung jawaban mereka."], tugas: "Isi tabel hasil survei." }),
        ak({ kode: "1.4.2.B", jenis: "berkarya", judul: "Apa Olahraga/Aktivitas Favorit Kami?", durasi: 35, tujuan: "Menyimpulkan olahraga favorit di kelas dan membuat poster klub baru.", langkah: ["Tentukan olahraga paling dan paling tidak populer.", "Jelaskan alasannya.", "Buat poster untuk mengiklankan klub baru."], tugas: "Buat poster klub baru dengan bukti dari surveimu." }),
        ak({ kode: "1.4.3.A", jenis: "berdiskusi", judul: "Mengenali Diet dan Aktivitas yang Baik", durasi: 15, tujuan: "Mengenali diet dan aktivitas yang baik bagi tubuh.", langkah: ["Amati gambar diet dan aktivitas.", "Diskusikan dengan pasanganmu.", "Kelompokkan dan tempel gambar."], tugas: "Kelompokkan gambar menjadi empat kategori gaya hidup." }),
        ak({ kode: "1.4.3.B", jenis: "berhitung", judul: "Mengidentifikasi Gaya Hidup Sehat", durasi: 35, tujuan: "Menganalisis data kalori dan memberi rekomendasi gaya hidup lebih sehat.", langkah: ["Jumlahkan kalori yang dimakan.", "Tentukan tingkat aktivitas.", "Bandingkan asupan dan pengeluaran energi."], tugas: "Tulis rekomendasimu." }),
      ],
      formatif: [
        so("rumpang", "Lengkapi kalimat metode penyelidikan denyut nadi dengan kata dari bank kata."),
        so("uraian", "Apakah denyut jantung dipengaruhi oleh olahraga? Jika ya, bagaimana?"),
        so("uraian", "Olahraga apa yang paling populer di kelasmu? Mengapa kamu pikir begitu?"),
        so("isian", "Jumlahkan berapa banyak kalori yang David makan dalam sehari."),
        so("pg", "Bagaimana kamu mendeskripsikan tingkat aktivitas David? (sangat aktif / aktif / tidak aktif)"),
        so("pg", "Dari informasi yang diberikan, mana yang lebih banyak: asupan energi, pengeluaran energi, atau keduanya sama?"),
        so("penerapan", "Apa yang kamu rekomendasikan agar David bisa meningkatkan kesehatannya?"),
      ],
      refleksi: REFLEKSI,
      nilaiIslami: [],
    }),
  ];

  m.asesmenAkhir = [so("penerapan", "Sumatif Lingkup Materi 1. Buatlah peta konsep sistem peredaran darah manusia yang menunjukkan komponen, fungsi komponen, dan cara kerja sistem peredaran darah. Gunakan gambar komponen yang tersedia atau gambarmu sendiri.")];
  m.produk = {
    jenis: "Rencana gaya hidup sehat satu minggu (rencana makan dan jadwal olahraga)",
    deskripsi: "Membuat rencana makanan bergizi dan jadwal melakukan olahraga atau aktivitas fisik yang disukai selama 1 minggu.",
    mulaiSubunit: 4,
    rincian: [
      { judul: "Gambaran Umum", isi: "Sebuah projek di akhir unit pembelajaran yang bertujuan untuk memberikan nilai lebih dari pengetahuan dan keterampilan yang dimiliki siswa tentang sistem peredaran darah dan cara merawat kesehatan organ peredaran darah." },
      { judul: "Tujuan dan Sasaran", isi: "Meningkatkan pengetahuan siswa tentang sistem peredaran darah dan cara merawat kesehatan organ peredaran darah. Mendorong siswa untuk merancang dan menerapkan gaya hidup sehat mereka sendiri selama satu minggu." },
      { judul: "Kesimpulan Awal", isi: "Makanan bergizi dan olahraga yang tepat dapat membuat tubuh khususnya organ sistem peredaran darah semakin sehat." },
      { judul: "Strategi", isi: "Membuat rencana makanan bergizi dan jadwal melakukan olahraga/aktivitas fisik yang disukai selama 1 minggu." },
    ],
  };
  m.refleksiAkhir = [];
  return m;
}
