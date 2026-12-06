import { Link } from "react-router-dom";
import { JEJAK_STEPS } from "../app/jejak";
import ContohLembar from "../components/ContohLembar";
import Logo from "../components/Logo";
import { useAuth } from "../features/auth/AuthContext";

const wadah = "mx-auto w-full max-w-[110rem] px-4 sm:px-8 xl:px-12 2xl:px-16";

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
 * Halaman depan publik. Ide visual: pembukanya adalah lembar RPM sungguhan dengan catatan tepi pena ("dari Tujuan", "dari Tangga"),
 * bukan slogan dengan tiga kartu fitur; bagian tengah memakai jejak berjahit yang sama dengan beranda aplikasi.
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
            <a href="#jejak" className="hidden hover:underline sm:inline">Cara kerja</a>
            <a href="#tersedia" className="hidden hover:underline sm:inline">Yang tersedia</a>
            <Link to={user ? "/app" : "/login"} className="rounded-lg border-2 border-ink px-4 py-1.5 font-semibold hover:bg-mist">{user ? "Ruang kerja" : "Masuk"}</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${wadah} grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start lg:gap-10 lg:py-20 xl:gap-16`}>
          <div className="lg:pt-6">
            <h1 className="max-w-[17ch] font-display text-[clamp(2.4rem,4.8vw,4.5rem)] font-extrabold leading-[1.04]">Dari capaian pembelajaran sampai RPM, cukup mengisi sekali.</h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-moss sm:text-xl">
              Kelasku menyambung kelas, capaian pembelajaran, tujuan, alur, tangga pertemuan, RPM, dan modul siswa.
              Hasil tiap langkah mengisi langkah berikutnya, jadi Anda tidak mengetik ulang hal yang sama.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to={masuk.to} className="rounded-lg bg-chalk px-7 py-3.5 text-lg font-semibold text-ink hover:brightness-95">{masuk.label}</Link>
              <a href="#jejak" className="font-medium underline decoration-2 underline-offset-4 hover:decoration-chalk">Lihat bagaimana langkahnya tersambung</a>
            </div>
            <p className="mt-5 max-w-[46ch] text-sm text-moss">Saat ini gratis dipakai. Ruang kerja pribadi dibuat otomatis pada kali pertama Anda masuk dengan akun Google.</p>
          </div>
          <ContohLembar />
        </section>

        <section id="jejak" className="scroll-mt-4 border-t-4 border-ink">
          <div className={`${wadah} grid gap-10 py-14 sm:py-20 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:gap-20`}>
            <div className="xl:sticky xl:top-8 xl:self-start">
              <h2 className="max-w-[16ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">Setiap langkah memakai hasil langkah sebelumnya.</h2>
              <p className="mt-4 max-w-[42ch] text-lg text-moss">Urutannya mengikuti cara guru bekerja. Yang Anda isi di satu langkah muncul lagi di langkah berikutnya, tanpa disalin.</p>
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

        <section className="border-t-4 border-ink bg-ink text-paper">
          <div className={`${wadah} grid gap-8 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end`}>
            <div>
              <h2 className="max-w-[20ch] font-display text-3xl font-extrabold leading-tight sm:text-5xl">Mulai dari satu kelas.</h2>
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
