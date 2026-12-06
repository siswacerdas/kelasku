import { Link } from "react-router-dom";
import { JEJAK_STEPS } from "../app/jejak";
import DemoIsiSekali from "../components/DemoIsiSekali";
import Logo from "../components/Logo";
import PaketHarga from "../components/PaketHarga";
import { useAuth } from "../features/auth/AuthContext";

const wadah = "mx-auto w-full max-w-[110rem] px-4 sm:px-8 xl:px-12 2xl:px-16";

/** Bingkai jendela untuk cuplikan aplikasi (gambar dari aplikasi sungguhan dengan data contoh). */
function Jendela({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="border-2 border-ink bg-kertas">
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-mist px-3 py-2" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full border-2 border-ink" />)}
      </div>
      <img src={src} alt={alt} width={1440} height={860} loading="lazy" className="block h-auto w-full" />
    </figure>
  );
}

const berkas = ["RPM_IPAS_5A_revisi.docx", "RPM_IPAS_5A_FINAL.docx", "RPM_IPAS_5A_FINAL_fix(2).docx", "Modul_wujud_benda_v3.docx", "ATP_semester1_baru.xlsx", "Rekap_nilai_5A_copy.xlsx"];
const tersedia = [
  ["Kelas & siswa", "Isi sekali, daftar siswa dapat diimpor dari Excel."],
  ["Bank CP", "Capaian pembelajaran per mata pelajaran dan fase."],
  ["Tujuan dan alur (ATP)", "Rumuskan tujuan, lalu urutkan sepanjang fase."],
  ["Tangga pertemuan", "Anak tangga dengan tanda berhasil untuk tiap tujuan."],
  ["RPM", "Satu dokumen per pertemuan, dapat diisi lewat template Excel."],
  ["Modul siswa", "Modul belajar mandiri dengan pratinjau siap cetak."],
];
const menyusul = [
  ["Perangkat asesmen", "Soal, rubrik, dan lembar observasi yang terhubung ke tujuan pembelajaran."],
  ["Rekap nilai", "Nilai terkumpul per tujuan pembelajaran, lengkap dengan deskripsi capaian."],
  ["Penyusun dokumen dengan AI", "Dibuka bertahap untuk akun premium. Hasilnya selalu berstatus draf: Anda yang memeriksa dan mengubahnya sebelum dipakai."],
];

/**
 * Halaman depan publik. Ide visual: klaim produk dibuktikan, bukan ditulis. Pengunjung mengetik satu tujuan pembelajaran dan melihat empat dokumen
 * mengambilnya (ditandai stabilo); lalu masalah yang dikenali guru (satu perubahan, enam berkas) dan jejak berjahit sebagai jawabannya.
 */
export default function LandingPage() {
  const { user } = useAuth();
  const masuk = user ? { to: "/app", label: "Buka ruang kerja" } : { to: "/login", label: "Masuk dengan Google" };

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <header className="border-b-4 border-ink">
        <div className={`${wadah} flex items-center justify-between py-4`}>
          <Link to="/" aria-label="Kelasku, halaman depan" className="text-2xl"><Logo tone="gelap" /></Link>
          <nav aria-label="Halaman depan" className="flex items-center gap-5 text-sm font-medium sm:gap-7 sm:text-base">
            <a href="#masalah" className="hidden hover:underline md:inline">Masalahnya</a>
            <a href="#cuplikan" className="hidden hover:underline md:inline">Di dalamnya</a>
            <a href="#jejak" className="hidden hover:underline md:inline">Cara kerja</a>
            <a href="#paket" className="hidden hover:underline md:inline">Paket</a>
            <Link to={user ? "/app" : "/login"} className="rounded-lg border-2 border-ink px-4 py-1.5 font-semibold hover:bg-mist">{user ? "Ruang kerja" : "Masuk"}</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${wadah} pt-10 sm:pt-14 lg:pt-20`}>
          <p className="font-tulisan text-3xl font-semibold text-pena sm:text-4xl">Untuk guru SD, Kurikulum Merdeka</p>
          <h1 className="mt-2 max-w-[22ch] text-balance font-display text-[clamp(2.6rem,6.2vw,5.75rem)] font-extrabold leading-[1] tracking-tight">
            Tujuan yang sama, jangan diketik <span className="stabilo stabilo-baru">berulang kali</span>.
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
            <p className="max-w-[44ch] text-lg leading-relaxed text-moss sm:text-xl">Ketik sekali di Kelasku. Alur, tangga pertemuan, RPM, dan modul siswa mengambilnya sendiri.</p>
            <Link to={masuk.to} className="rounded-lg bg-chalk px-7 py-3.5 text-lg font-semibold text-ink hover:brightness-95">{masuk.label}</Link>
          </div>
          <p className="mt-3 text-sm text-moss">Saat ini gratis dipakai. Ruang kerja pribadi dibuat otomatis pada kali pertama Anda masuk dengan akun Google.</p>
          <DemoIsiSekali className="mt-10 sm:mt-14" />
        </section>

        <section id="masalah" className="scroll-mt-4">
          <div className={`${wadah} grid gap-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16`}>
            <ul aria-label="Contoh berkas yang berserakan" className="flex flex-wrap gap-2.5">
              {berkas.map((b) => <li key={b} className="border border-ink/30 bg-kertas px-3 py-2 font-mono text-sm sm:text-base">{b}</li>)}
            </ul>
            <div>
              <h2 className="max-w-[18ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">Satu perubahan kecil, enam berkas dibuka.</h2>
              <p className="mt-5 max-w-[48ch] text-lg text-moss">Mengganti satu kata di tujuan berarti mencarinya di berkas lain. Lupa satu, dan dokumen Anda saling bertentangan saat diperiksa.</p>
              <p className="mt-4 max-w-[48ch] text-lg font-semibold">Di Kelasku, tujuan itu hanya ada di satu tempat. Dokumen lain membacanya dari sana.</p>
            </div>
          </div>
        </section>

        <section id="cuplikan" className="scroll-mt-4 border-t-4 border-ink">
          <div className={`${wadah} space-y-16 py-14 sm:space-y-24 sm:py-20`}>
            <div>
              <h2 className="max-w-[24ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">Begini rupa ruang kerjanya.</h2>
              <p className="mt-3 max-w-[56ch] text-moss">Cuplikan dari aplikasi sungguhan, dengan data contoh.</p>
            </div>
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] xl:gap-14">
              <div>
                <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">Lihat sampai mana pekerjaan Anda berhenti.</h3>
                <p className="mt-3 text-lg text-moss">Beranda menggambar rantai dari kelas sampai modul siswa, lalu menunjuk satu langkah berikutnya yang paling berguna.</p>
              </div>
              <Jendela src="/cuplikan/beranda.webp" alt="Beranda Kelasku: jejak dokumen dengan status tiap langkah dan satu langkah berikutnya" />
            </div>
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:gap-14">
              <div className="lg:order-2">
                <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">Tiap tujuan menunjukkan perjalanannya.</h3>
                <p className="mt-3 text-lg text-moss">Setiap tujuan pembelajaran memperlihatkan apakah sudah masuk alur, punya tangga, dan dipakai RPM atau modul.</p>
              </div>
              <div className="lg:order-1"><Jendela src="/cuplikan/tujuan.webp" alt="Daftar tujuan pembelajaran dengan jejak tiap tujuan ke alur, tangga, RPM, dan modul" /></div>
            </div>
          </div>
        </section>

        <section id="jejak" className="scroll-mt-4 border-t-4 border-ink">
          <div className={`${wadah} grid gap-10 py-14 sm:py-20 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:gap-20`}>
            <div className="xl:sticky xl:top-8 xl:self-start">
              <h2 className="max-w-[16ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">Urutannya mengikuti cara guru bekerja.</h2>
              <p className="mt-4 max-w-[42ch] text-lg text-moss">Yang Anda isi di satu langkah muncul lagi di langkah berikutnya, tanpa disalin.</p>
            </div>
            <ol className="ml-4 border-l-2 border-dashed border-ink/30">
              {JEJAK_STEPS.map((s, i) => (
                <li key={s.key} className="relative border-b border-mist py-5 pl-10 last:border-b-0">
                  <span aria-hidden="true" className="absolute -left-[0.95rem] top-5 grid h-[1.9rem] w-[1.9rem] place-items-center rounded-full border-2 border-ink bg-paper font-display text-sm font-bold">{i + 1}</span>
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{s.label}</h3>
                  <p className="mt-1 max-w-[60ch] text-lg">{s.kerja}</p>
                  <p className="mt-1 max-w-[60ch] text-moss">{s.hasil}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tersedia" className="scroll-mt-4 border-t-4 border-ink">
          <div className={`${wadah} py-14 sm:py-20`}>
            <h2 className="max-w-[24ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">Yang sudah bisa dipakai, dan yang menyusul.</h2>
            <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="border-b-2 border-ink pb-2 font-display text-xl font-semibold">Sudah tersedia</h3>
                <ul>{tersedia.map(([n, d]) => <li key={n} className="border-b border-mist py-3"><p className="font-semibold">{n}</p><p className="text-moss">{d}</p></li>)}</ul>
              </div>
              <div>
                <h3 className="border-b-2 border-ink pb-2 font-display text-xl font-semibold">Menyusul</h3>
                <ul>{menyusul.map(([n, d]) => <li key={n} className="border-b border-mist py-3"><p className="font-semibold">{n}</p><p className="text-moss">{d}</p></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="paket" className="scroll-mt-4 border-t-4 border-ink">
          <div className={`${wadah} py-14 sm:py-20`}>
            <h2 className="max-w-[24ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">Mulai gratis. Tambah AI bila perlu.</h2>
            <p className="mt-3 max-w-[56ch] text-moss">Seluruh alur kerja dapat dipakai tanpa biaya. Penyusun dokumen dengan AI dibuka bertahap sebagai paket tambahan.</p>
            <PaketHarga masukTo={masuk.to} />
          </div>
        </section>

        <section className="border-t-4 border-ink bg-ink text-paper">
          <div className={`${wadah} grid gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end`}>
            <div>
              <h2 className="max-w-[22ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">Coba dengan satu tujuan pembelajaran.</h2>
              <p className="mt-4 max-w-[52ch] text-lg text-mist">Kelasku dikembangkan oleh seorang wali kelas SD dan mengikuti Kurikulum Merdeka. Kelas, tujuan, dan dokumen Anda tersimpan di ruang kerja pribadi.</p>
            </div>
            <Link to={masuk.to} className="justify-self-start rounded-lg bg-chalk px-7 py-3.5 text-lg font-semibold text-ink hover:brightness-95 lg:justify-self-end">{masuk.label}</Link>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-mist">
        <div className={`${wadah} flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6 text-sm`}>
          <Logo />
          <p>© {new Date().getFullYear()} Kelasku</p>
        </div>
      </footer>
    </div>
  );
}
