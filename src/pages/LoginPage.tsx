import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import FrameGambar from "../components/FrameGambar";
import Logo from "../components/Logo";
import Papan from "../components/Papan";

/**
 * Halaman masuk. Ide visual: kelanjutan halaman depan. Papan tulis hijau, satu kartu krem berisi tombol masuk, dan di kanan
 * gambar aplikasi (slot `langkah`) bertumpu pada papan kuning, dengan satu kalimat tulisan tangan sebagai pengantar.
 */
export default function LoginPage() {
  const { user, loading, error, signInWithGoogle } = useAuth();

  if (!loading && user) return <Navigate to="/app" replace />;

  return (
    <main className="min-h-dvh overflow-x-clip bg-ink text-paper">
      <div className="mx-auto grid min-h-dvh w-full max-w-[110rem] gap-12 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:items-center lg:gap-16 xl:px-12 2xl:px-16">
        <div className="flex flex-col lg:py-10">
          <Link to="/" aria-label="Kelasku, ke halaman depan" className="text-2xl"><Logo /></Link>
          <section aria-label="Masuk" className="my-auto py-10 lg:py-14">
            <p className="font-tulisan text-3xl font-semibold text-chalk sm:text-4xl">Selamat datang</p>
            <h1 className="mt-2 text-balance font-display text-4xl font-extrabold leading-[1.02] sm:text-5xl">Masuk ke ruang kerja Anda.</h1>
            <div className="mt-8 bg-krem p-6 text-ink sm:p-8">
              <p className="text-lg">Gunakan akun Google yang biasa Anda pakai mengajar. Kelas, tujuan, dan dokumen Anda tersimpan di ruang kerja pribadi.</p>
              <button
                onClick={signInWithGoogle}
                disabled={loading}
                className="mt-6 w-full rounded-lg bg-ink px-5 py-3.5 text-lg font-bold text-paper transition hover:brightness-125 disabled:opacity-60"
              >
                Masuk dengan Google
              </button>
              {error && <p role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
              <p className="mt-4 text-sm text-moss">Belum punya akun? Masuk saja: ruang kerja dibuat otomatis pada kali pertama.</p>
            </div>
          </section>
        </div>

        <section aria-label="Cuplikan" className="hidden lg:block lg:pr-6 xl:pr-10">
          <p className="mb-6 max-w-[18ch] text-balance font-display text-4xl font-extrabold leading-[1.02] xl:text-5xl">Ketik sekali. <span className="text-chalk">Dokumen lainnya ikut terisi.</span></p>
          <Papan warna="bg-chalk"><FrameGambar slot="langkah" /></Papan>
        </section>
      </div>
    </main>
  );
}
