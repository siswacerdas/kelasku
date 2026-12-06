import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { useJejakCounts } from "../features/beranda/useJejakCounts";
import { nextStep } from "../app/jejak";
import Jejak from "../components/Jejak";
import PageHeader from "../components/PageHeader";

/**
 * Beranda. Ide visual: bukan ringkasan angka, melainkan jejak dokumen berjahit yang menunjukkan di mana pekerjaan guru berhenti,
 * dengan satu langkah berikutnya yang besar. Isinya berubah mengikuti data ruang kerja.
 */
export default function DashboardPage() {
  const { user } = useAuth();
  const counts = useJejakCounts();
  const namaDepan = user?.displayName?.split(" ")[0];
  const next = counts ? nextStep(counts) : null;

  return (
    <>
      <PageHeader title={namaDepan ? `Halo, ${namaDepan}.` : "Halo."} description={counts ? "Ini posisi pekerjaan Anda di rantai dokumen, dan langkah yang paling berguna berikutnya." : "Memuat data ruang kerja Anda."} />

      {/* Satu grid: di HP urutannya langkah berikutnya, jejak, lalu yang menyusul; di PC jejak melintang penuh di atas dua kolom. */}
      <div className="mt-10 grid gap-12 xl:grid-cols-[minmax(0,1fr)_26rem] 2xl:grid-cols-[minmax(0,1fr)_30rem]">
      <section aria-label="Jejak dokumen" className="order-2 xl:order-1 xl:col-span-2">
        <h2 className="font-display text-2xl font-semibold">Jejak dokumen Anda</h2>
        <p className="mt-1 max-w-[65ch] text-moss">Setiap langkah memakai hasil langkah sebelumnya. Jahitan menyambung dari kelas sampai RPM dan modul siswa.</p>
        <div className="mt-8"><Jejak counts={counts} nextKey={next?.key} /></div>
      </section>

        <section aria-label="Langkah berikutnya" className="order-1 border-l-8 border-chalk pl-6 xl:order-2 xl:mt-2">
          <h2 className="font-display text-lg font-semibold text-moss">Langkah berikutnya</h2>
          {next ? (
            <>
              <p className="mt-2 max-w-[28ch] font-display text-3xl font-extrabold leading-tight sm:text-4xl">{next.label}</p>
              <p className="mt-3 max-w-[55ch] text-lg text-moss">{next.kalimat}</p>
              <Link to={next.to} className="mt-6 inline-block rounded-lg bg-chalk px-6 py-3 font-semibold text-ink hover:brightness-95">{next.aksi}</Link>
            </>
          ) : (
            <p className="mt-2 text-lg text-moss">Memuat...</p>
          )}
        </section>

        <aside aria-label="Akan datang" className="order-3 xl:mt-2">
          <h2 className="font-display text-2xl font-semibold">Menyusul di Kelasku</h2>
          <ul className="mt-3 border-t-2 border-ink">
            <li className="border-b border-mist py-3"><Link to="/app/asesmen" className="font-display text-lg font-semibold hover:underline">Perangkat asesmen</Link><p className="text-moss">Soal, rubrik, dan lembar observasi yang terhubung ke tujuan pembelajaran.</p></li>
            <li className="border-b border-mist py-3"><Link to="/app/nilai" className="font-display text-lg font-semibold hover:underline">Rekap nilai</Link><p className="text-moss">Nilai terkumpul per tujuan pembelajaran tanpa menyalin ulang.</p></li>
          </ul>
        </aside>
      </div>
    </>
  );
}
