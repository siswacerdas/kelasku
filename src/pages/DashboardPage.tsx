import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { isiDataContoh } from "../features/beranda/isiContoh";
import { useJejakCounts } from "../features/beranda/useJejakCounts";
import { nextStep } from "../app/jejak";
import Jejak from "../components/Jejak";
import PageHeader from "../components/PageHeader";

/**
 * Beranda. Tiga kartu: jejak dokumen (di mana pekerjaan Anda berhenti), satu langkah berikutnya yang jelas, dan yang menyusul.
 * Di HP langkah berikutnya tampil paling atas; di PC jejak melintang penuh di atas dua kartu.
 */
export default function DashboardPage() {
  const { user } = useAuth();
  const counts = useJejakCounts();
  const namaDepan = user?.displayName?.split(" ")[0];
  const next = counts ? nextStep(counts) : null;
  const baru = counts !== null && counts.kelas === 0 && counts.tp === 0;
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  async function isiContoh() {
    if (!user) return;
    setSibuk(true); setGalat(null);
    try { await isiDataContoh(user.uid); } catch { setGalat("Data contoh belum terisi. Coba lagi, atau mulai dari kelas Anda sendiri."); }
    setSibuk(false);
  }

  return (
    <>
      <PageHeader title={namaDepan ? `Halo, ${namaDepan}` : "Halo"} description={counts ? "Ini posisi pekerjaan Anda di rantai dokumen, dan langkah yang paling berguna berikutnya." : "Memuat data ruang kerja Anda."} />

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem] 2xl:grid-cols-[minmax(0,1fr)_28rem]">
        <section aria-label="Jejak dokumen" className="kartu order-2 p-6 sm:p-7 xl:order-1 xl:col-span-2">
          <h2 className="text-lg font-bold">Jejak dokumen Anda</h2>
          <p className="mt-1 max-w-[65ch] text-moss">Setiap langkah memakai hasil langkah sebelumnya. Jahitan menyambung dari kelas sampai RPM dan modul siswa.</p>
          <div className="mt-8"><Jejak counts={counts} nextKey={next?.key} /></div>
        </section>

        <section aria-label="Langkah berikutnya" className="kartu order-1 p-6 sm:p-8 xl:order-2">
          <span className="lencana lencana-kuning">Langkah berikutnya</span>
          {next ? (
            <>
              <p className="mt-4 max-w-[22ch] text-3xl font-bold leading-tight tracking-tight sm:text-[2rem]">{next.label}</p>
              <p className="mt-3 max-w-[52ch] text-moss">{next.kalimat}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link to={next.to} className="btn btn-utama px-5 py-2.5">{next.aksi}</Link>
                {baru && <button onClick={isiContoh} disabled={sibuk} className="btn btn-sekunder px-5 py-2.5">{sibuk ? "Mengisi..." : "Isi data contoh"}</button>}
              </div>
              {baru && <p className="mt-3 max-w-[52ch] text-sm text-moss">Ingin melihat cara kerjanya dulu? Data contoh menambah satu kelas 5A (contoh) berisi delapan siswa rekaan dan satu tujuan pembelajaran IPAS. Semuanya dapat dihapus kapan saja dari halaman Kelas dan Tujuan.</p>}
              {galat && <p role="alert" className="mt-3 text-sm font-medium text-red-800">{galat}</p>}
            </>
          ) : (
            <p className="mt-4 text-moss">Memuat...</p>
          )}
        </section>

        <aside aria-label="Akan datang" className="kartu order-3 p-6 sm:p-7">
          <h2 className="text-lg font-bold">Menyusul di Kelasku</h2>
          <ul className="mt-3 divide-y divide-garis">
            <li className="py-3"><Link to="/app/asesmen" className="font-semibold hover:text-aksen-tua hover:underline">Asesmen</Link><p className="text-moss">Bank soal, lembar kerja, tugas, dan kuis dari tujuan yang sama.</p></li>
            <li className="py-3"><Link to="/app/nilai" className="font-semibold hover:text-aksen-tua hover:underline">Rekap nilai</Link><p className="text-moss">Nilai terkumpul per tujuan pembelajaran tanpa menyalin ulang.</p></li>
          </ul>
        </aside>
      </div>
    </>
  );
}
