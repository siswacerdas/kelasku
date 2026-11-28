# Modul acuan: "Unit 1 IPAS, Aku Anak Sehat"

Sumber: `Peredaran_Darah_v2.pdf` (SD Muhammadiyah 01 Kukusan), diserahkan pemilik produk sebagai **contoh output modul yang ideal**.
Diterjemahkan ke data di `src/features/modul/acuan.ts` (bacaan disalin apa adanya; soal dan aktivitas diringkas; galat ketik dikoreksi).
Audit terhadap ceklis dikunci di `acuan.test.tsx`.

## 1. Unsur modul ideal yang dulu TIDAK dapat diwakili model (sekarang ditambahkan, 0.12.0)
| Unsur pada modul ideal | Perubahan |
|---|---|
| Beberapa aktivitas berkode per subunit, masing-masing berdurasi (1.1.A 30 menit, 1.1.B 15 menit, ...) | `subunit.aktivitas` menjadi daftar; ada `kode` dan `durasi`; dokumen lama otomatis dimigrasi |
| Jenis aktivitas "Yuk, Menyimak / Mencari Tahu / Berlatih / Mengingat" | jenis ditambah: menyimak, mencari-tahu, berlatih |
| Set latihan berlabel Lower / Middle / Higher Ability (pembelajaran berdiferensiasi) | `soal.tingkat`; set bertingkat diperiksa sendiri-sendiri (alternatif, bukan tambahan) |
| Poin per soal ("2 poin") dan kotak Skor/Paraf Guru | `soal.poin`; pratinjau memuat keduanya |
| Jenis soal: pilihan ganda kompleks, rumpang/bank kata, melabeli/mewarnai gambar | jenis soal ditambah: `pgk`, `rumpang`, `label` |
| Halaman Projek (Gambaran Umum, Tujuan dan Sasaran, Kesimpulan Awal, Strategi) | `produk.rincian` |
| Halaman informasi CP, TP berkode (TP-IPAS-01 dst.), dan daftar materi | `halamanGuru`; bukan teks siswa sehingga tidak diperiksa MOD-01 |
| Lembar kerja berformat (peta konsep, meal planner, jadwal olahraga) | belum ada; dicatat sebagai utang |
| Penomoran materi bersarang 1.4.1 sampai 1.4.4 | dimodelkan sebagai satu subunit berisi enam aktivitas; lihat keputusan F |

## 2. Hasil ceklis terhadap modul ideal: 26 temuan
Tiga jenis temuan dibedakan: **A** modul menyimpang dari aturan Buku Saku v5 yang tertulis; **B** aturan mungkin terlalu harfiah; **C** artefak cara saya memodelkan.

| Kode | Temuan | Jenis |
|---|---|---|
| MOD-01 (1 error) | Pengantar siswa memuat frasa "Modul ajar ini ..." (v5 melarang). Istilah CP dan TP hanya ada di halaman informasi guru (halaman cetak 1), yang kini dimodelkan terpisah | A |
| MOD-00 (1 error) | Tidak ada refleksi akhir unit (modul memakai refleksi per set, tanpa penutup unit) | A |
| MOD-03 (1 error, 1 saran) | Projek tidak diumumkan di pengantar; Projek dikerjakan terpisah di akhir unit, bukan bertahap sejak subunit tengah | A |
| MOD-04 (3 saran) | (a) soal definisi terbuka "Apa yang dimaksud dengan sistem tubuh manusia?" pada asesmen awal; (b) soal tanpa kunci; (c) paragraf motivasi menenangkan tetapi tidak menyatakan "jawaban tidak dinilai" | (a) B, (b) C, (c) A/B |
| MOD-05 (1 saran) | Subunit pertama paling panjang: cerita Adam (7 paragraf) ditambah 7 paragraf bacaan | A, sebagian C |
| MOD-06 (1 saran) | Pemantik subunit 2 berbentuk perintah ("Tulislah ...!"), bukan pertanyaan | A |
| MOD-07 (11 error) | Subunit 1: pilihan ganda dan pilihan ganda kompleks 3 dari 5 soal (60%), tanpa soal penerapan (2). Subunit 2: set Lower tanpa uraian dan penerapan (2); set Higher tanpa penerapan (1). Subunit 3: soal tanpa tingkat berjumlah 2 dan set Middle berjumlah 1, masing-masing kurang dari 3, tanpa uraian, dan tanpa penerapan (6). Subunit 4 lolos | A, sebagian C (subunit 3) |
| MOD-08 (4 saran) | Refleksi "Ayo, Akhiri dengan Gembira!" berisi 4 sampai 6 butir per subunit (aturan: 2 sampai 3) | A |
| MOD-10 (1 saran) | Dimensi Profil Lulusan tidak dinyatakan | A |
| MOD-F (1 saran) | Bacaan 8 sampai 14 paragraf per subunit (aturan: 2 sampai 6) dan banyak paragraf 1 sampai 3 kalimat (Fase C: 4 sampai 6) | A, sebagian C (cerita berdialog ikut terhitung) |

**Yang lolos:** jumlah subunit sesuai tangga (MOD-02), variasi aktivitas antar-subunit (MOD-09), format cetak tanpa elemen interaktif (MOD-13), PAK tidak dipaksakan (MOD-11, MOD-12), dan nilai Islami tidak berlebihan (MOD-14).

## 3. Keputusan yang saya butuhkan
Selama belum diputuskan, aturan Buku Saku v5 TIDAK saya longgarkan; temuan di atas tetap muncul dan dikunci oleh uji.

- **A. Mana yang menjadi hukum?** Buku Saku Modul v5 (ketat) atau modul ideal ini? Sebagian besar temuan A tampak seperti "v5 lebih baru dan lebih ketat daripada modul v2 ini". Bila itu benar, modul ini perlu dikoreksi, bukan aturannya. Bila sebaliknya, buku saku yang diperbarui.
- **B. Frasa "Modul ajar" di pengantar siswa** (MOD-01): tetap dilarang?
- **C. Pilihan ganda kompleks (pgk)** dihitung sebagai pilihan ganda untuk batas 50%? Saat ini ya. Bila tidak, subunit 1 turun menjadi 20%.
- **D. Set latihan berdiferensiasi:** tiap tingkat harus memenuhi komposisi (3 sampai 8 soal, minimal 1 uraian dan 1 penerapan), atau komposisi dihitung dari seluruh latihan subunit termasuk soal di dalam aktivitas? Saat ini per tingkat.
- **E. Refleksi:** tetap 2 sampai 3 butir per subunit, atau mengikuti templat 4 sampai 6 butir "Ayo, Akhiri dengan Gembira!"? Refleksi akhir unit tetap wajib bila tiap subunit sudah berefleksi?
- **F. Penomoran 1.4.1 sampai 1.4.4:** satu subunit besar (seperti sekarang), atau empat subunit? Bila empat, jumlah subunit menjadi 7 dan MOD-02 memberi saran (rentang 3 sampai 6).
- **G. Cerita pembuka** (kisah Adam): perlu tempat sendiri di model (blok "cerita pemantik") agar tidak ikut dihitung sebagai bacaan dan memengaruhi MOD-05 dan MOD-F?
- **H. Projek akhir unit:** sah sebagai Produk Belajar yang terpisah (tidak bertahap), asalkan diumumkan di pengantar?
- **I. Kata "Anda"** pada bacaan halaman 6 ("Otot-otot di jantung Anda") sementara sisanya "kamu": keseragaman sapaan perlu aturan?

## 4. Galat pada modul sumber (nomor halaman cetak)
Modul ideal sebaiknya tidak membawa galat. Berikut yang saya temukan; yang bertanda (?) perlu Anda cek sendiri.
- **Halaman 25:** judul tugas sumatif "Membuat Peta Konsep Sistem **Pencernaan** Manusia" (seharusnya Peredaran Darah).
- **Halaman 4:** cerita menyebut "**Budi**" padahal tokohnya Adam; "mamakss", "pernah pernah".
- **Pengantar dan halaman 42:** pengantar menyebut siswa **kelas 6**, halaman Projek bertuliskan **KELAS 5**.
- **Halaman 8:** pilihan jawaban soal 2 berlabel A, B, C, **B** (B ganda).
- **Halaman 40:** pertanyaan 5 pada kegiatan Susan menyebut "**Fran**"; tabel kalori Susan identik dengan tabel Fran.
- **Halaman 16 (?):** legenda warna set Higher Ability menempatkan merah untuk "miskin oksigen" dan biru untuk "kaya oksigen", tampaknya terbalik dibanding halaman 6 dan 13 (merah = kaya oksigen).
- **Halaman 6:** satu-satunya pemakaian "Anda".
- **Salah ketik:** "perederan" (pengantar), "karuania" (10), "pembulu" (12), "penjelasn" (10), "Munggu" (21), "mandi" untuk "mandiri" (39, 40).
- **Edisi siswa tidak memuat kunci jawaban**, sehingga kunci di data acuan kosong.
