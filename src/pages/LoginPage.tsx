import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import DemoIsiSekali from "../components/DemoIsiSekali";
import Logo from "../components/Logo";

/**
 * Halaman masuk. Ide visual: kolom ink berisi tombol, dan sisi kanan memuat peragaan "ketik sekali" yang sama dengan halaman depan
 * (judul bertanda stabilo, lalu dua dokumen yang mengambil tujuan yang diketik).
 */
export default function LoginPage() {
  const { user, loading, error, signInWithGoogle } = useAuth();

  if (!loading && user) return <Navigate to="/app" replace />;

  return (
    <main className="grid min-h-dvh lg:grid-cols-[minmax(24rem,32rem)_minmax(0,1fr)]">
      <section className="flex flex-col bg-ink px-8 py-8 text-paper sm:px-14 lg:py-10">
        <Link to="/" aria-label="Kelasku, ke halaman depan" className="text-2xl"><Logo /></Link>
        <div className="my-auto py-14">
          <h1 className="max-w-[16ch] font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl">Masuk ke ruang kerja Anda.</h1>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-mist">Gunakan akun Google yang biasa Anda pakai mengajar. Kelas, tujuan, dan dokumen Anda tersimpan di ruang kerja pribadi.</p>
          <button
            onClick={signInWithGoogle}
            disabled={loading}
            className="mt-9 w-full max-w-sm rounded-lg bg-chalk px-5 py-3.5 font-semibold text-ink transition hover:brightness-95 disabled:opacity-60"
          >
            Masuk dengan Google
          </button>
          {error && (
            <p role="alert" className="mt-4 max-w-sm rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
          )}
          <p className="mt-6 text-sm text-mist/80">Belum punya akun? Masuk saja: ruang kerja dibuat otomatis pada kali pertama.</p>
        </div>
      </section>

      <section aria-label="Peragaan ketik sekali" className="hidden overflow-hidden bg-paper px-10 py-14 lg:flex lg:flex-col lg:justify-center xl:px-16">
        <p className="max-w-[20ch] text-balance font-display text-4xl font-extrabold leading-[1.05] xl:text-5xl">
          Tujuan yang sama, jangan diketik <span className="stabilo stabilo-baru">berulang kali</span>.
        </p>
        <DemoIsiSekali ringkas className="mt-8" />
      </section>
    </main>
  );
}
