import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import FrameGambar from "../components/FrameGambar";
import Logo from "../components/Logo";
import PaketHarga from "../components/PaketHarga";
import { useAuth } from "../features/auth/AuthContext";

const wadah = "mx-auto w-full max-w-[110rem] px-4 sm:px-8 xl:px-12 2xl:px-16";

/** Papan warna di belakang bingkai (offset), memberi kedalaman tanpa bayangan lembut. */
function Papan({ warna, children }: { warna: string; children: ReactNode }) {
  return (
    <div className="relative">
      <span aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 ${warna}`} />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Satu bujukan: catatan tangan, judul pendek, satu kalimat. Isi gambar dipasang sebagai anak. `balik` menukar sisi gambar. */
function Bujukan({ id, kicker, judul, sub, balik = false, gelap = false, children }: { id?: string; kicker: string; judul: string; sub: string; balik?: boolean; gelap?: boolean; children: ReactNode }) {
  return (
    <div id={id} className={`grid items-center gap-12 lg:gap-16 xl:gap-24 ${balik ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]" : "lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"}`}>
      <div className={balik ? "lg:order-2" : ""}>
        <p className={`font-tulisan text-3xl font-semibold leading-none sm:text-4xl ${gelap ? "text-chalk" : "text-pena"}`}>{kicker}</p>
        <h2 className="mt-3 text-balance font-display text-4xl font-extrabold leading-[1.02] sm:text-5xl">{judul}</h2>
        <p className={`mt-4 max-w-[34ch] text-lg sm:text-xl ${gelap ? "text-mist" : "text-moss"}`}>{sub}</p>
      </div>
      <div className={balik ? "lg:order-1" : ""}>{children}</div>
    </div>
  );
}

/**
 * Halaman depan sebagai halaman penjualan: kalimat pendek yang membujuk plus tangkapan layar, bukan penjelasan.
 * Ritme warna: ink (papan tulis), krem, kuning lembut, ink, krem, kertas (paket), kuning kapur (ajakan akhir).
 * Semua gambar lewat `FrameGambar` (slot di `app/gambar.ts`) sehingga dapat diganti tanpa menyentuh susunan.
 */
export default function LandingPage() {
  const { user } = useAuth();
  const masuk = user ? { to: "/app", label: "Buka ruang kerja" } : { to: "/login", label: "Coba gratis" };

  return (
    <div className="min-h-dvh overflow-x-clip bg-krem text-ink">
      {/* PAPAN TULIS: hero gelap, bingkai gambar menjorok keluar ke bagian berikutnya */}
      <section className="relative bg-ink text-paper">
        <header>
          <div className={`${wadah} flex items-center justify-between py-5`}>
            <Link to="/" aria-label="Kelasku, halaman depan" className="text-2xl"><Logo /></Link>
            <nav aria-label="Halaman depan" className="flex items-center gap-5 text-sm font-medium sm:gap-7 sm:text-base">
              <a href="#tampilan" className="hidden text-mist hover:text-paper md:inline">Tampilan</a>
              <a href="#paket" className="hidden text-mist hover:text-paper md:inline">Paket</a>
              <Link to={user ? "/app" : "/login"} className="rounded-lg border-2 border-chalk px-4 py-1.5 font-semibold text-chalk hover:bg-chalk hover:text-ink">{user ? "Ruang kerja" : "Masuk"}</Link>
            </nav>
          </div>
        </header>
        <div className={`${wadah} grid gap-12 pb-0 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12 lg:pt-16`}>
          <div className="lg:pb-24">
            <p className="font-tulisan text-3xl font-semibold text-chalk sm:text-4xl">Untuk guru SD</p>
            <h1 className="mt-3 text-balance font-display text-[clamp(2.8rem,5.6vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight">
              Ketik sekali. <span className="text-chalk">Dokumen lainnya ikut terisi.</span>
            </h1>
            <p className="mt-6 max-w-[34ch] text-lg text-mist sm:text-xl">Berhenti menyalin tujuan dari satu berkas ke berkas lain.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to={masuk.to} className="rounded-lg bg-chalk px-8 py-4 text-lg font-bold text-ink hover:brightness-95">{masuk.label}</Link>
              <a href="#tampilan" className="font-semibold text-paper underline decoration-chalk decoration-2 underline-offset-4">Lihat tampilannya</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-mist">
              {["Sesuai Kurikulum Merdeka", "Gratis dipakai", "Dari HP maupun komputer"].map((t) => (
                <li key={t} className="flex items-center gap-2"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-chalk" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="relative z-10 -mb-12 sm:-mb-20 lg:-mb-28 lg:-mr-8 xl:-mr-12">
            <Papan warna="bg-chalk"><FrameGambar slot="hero" /></Papan>
          </div>
        </div>
      </section>

      <section id="tampilan" className="scroll-mt-4 bg-krem">
        <div className={`${wadah} space-y-24 pb-24 pt-28 sm:space-y-32 sm:pb-32 sm:pt-36 lg:pt-48`}>
          <Bujukan kicker="Tanpa ketik ulang" judul="Satu tujuan. Semua dokumen mengikuti." sub="Ubah di satu tempat, yang lain ikut berubah.">
            <Papan warna="bg-ink"><FrameGambar slot="terisi" /></Papan>
          </Bujukan>
        </div>
      </section>

      <section className="bg-kapur-muda">
        <div className={`${wadah} py-24 sm:py-32`}>
          <Bujukan balik kicker="Tanpa bingung" judul="Langsung tahu langkah berikutnya." sub="Beranda menunjukkan sampai mana Anda melangkah.">
            <Papan warna="bg-ink"><FrameGambar slot="langkah" /></Papan>
          </Bujukan>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className={`${wadah} py-24 sm:py-32`}>
          <Bujukan gelap kicker="Tinggal cetak" judul="Rapi dari awal sampai cetak." sub="Isi di editor, cek mutunya, lalu cetak atau simpan PDF.">
            <Papan warna="bg-chalk"><FrameGambar slot="cetak" /></Papan>
          </Bujukan>
        </div>
      </section>

      <section className="bg-krem">
        <div className={`${wadah} py-24 sm:py-32`}>
          <Bujukan balik kicker="Di mana saja" judul="Nyaman di HP, lega di komputer." sub="Tampilannya menyesuaikan layar Anda.">
            <div className="mx-auto flex max-w-[36rem] items-start justify-center gap-4 sm:gap-8">
              <FrameGambar slot="hp1" jenis="hp" />
              <FrameGambar slot="hp2" jenis="hp" className="mt-10 sm:mt-16" />
            </div>
          </Bujukan>
        </div>
      </section>

      <section id="paket" className="scroll-mt-4 border-t-4 border-ink bg-kertas">
        <div className={`${wadah} py-20 sm:py-28`}>
          <p className="font-tulisan text-3xl font-semibold text-pena sm:text-4xl">Harga</p>
          <h2 className="mt-3 max-w-[16ch] text-balance font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl">Mulai gratis.</h2>
          <p className="mt-4 max-w-[40ch] text-lg text-moss sm:text-xl">Seluruh alur kerja tanpa biaya. AI menyusul sebagai tambahan.</p>
          <PaketHarga masukTo={masuk.to} />
        </div>
      </section>

      <section className="bg-chalk text-ink">
        <div className={`${wadah} grid gap-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center`}>
          <h2 className="max-w-[18ch] text-balance font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl">Coba dengan satu tujuan pembelajaran.</h2>
          <Link to={masuk.to} className="justify-self-start rounded-lg bg-ink px-8 py-4 text-lg font-bold text-paper hover:brightness-125 lg:justify-self-end">{user ? "Buka ruang kerja" : "Masuk dengan Google"}</Link>
        </div>
      </section>

      <footer className="bg-ink text-mist">
        <div className={`${wadah} flex flex-wrap items-center justify-between gap-3 py-6 text-sm`}>
          <Logo />
          <p>© {new Date().getFullYear()} Kelasku. Dibuat oleh seorang wali kelas SD.</p>
        </div>
      </footer>
    </div>
  );
}
