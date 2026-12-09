import { Link } from "react-router-dom";
import { ASESMEN_ITEMS, asesmenItem, type AsesmenKey } from "../app/asesmen";
import BarisDokumen, { tombolUtama } from "../components/BarisDokumen";
import PageHeader from "../components/PageHeader";
import PlaceholderPage from "./PlaceholderPage";

/**
 * Asesmen. Ide visual: bank soal sebagai sumber, tiga turunannya (lembar kerja, tugas, kuis) sebagai baris dokumen; Premium bertanda kuning.
 * Tanpa `kunci`: halaman ringkasan; dengan `kunci`: halaman satu butir (masih "segera").
 */
export default function AsesmenPage({ kunci }: { kunci?: AsesmenKey }) {
  if (kunci) {
    const i = asesmenItem(kunci);
    return <PlaceholderPage title={i.label} description={i.deskripsi} akanBerisi={i.akanBerisi} terhubung={i.terhubung} asesmen={i.key} premiumFitur={i.fitur} />;
  }
  return (
    <>
      <PageHeader title="Asesmen" description="Satu bank soal menjadi lembar kerja, tugas, dan kuis." />
      <ul className="kartu mt-5 max-w-5xl overflow-hidden">
        {ASESMEN_ITEMS.map((i) => (
          <BarisDokumen
            key={i.key}
            meta={i.meta}
            judul={i.label}
            penanda={<span className="border-l-4 border-chalk pl-2 font-semibold">Segera</span>}
            ringkas={<><span className="text-moss">{i.ringkas}</span>{i.premium && <span className="rounded bg-chalk px-1.5 py-0.5 text-xs font-bold">Premium</span>}</>}
            utama={<Link to={i.to} className={tombolUtama}>Lihat</Link>}
          />
        ))}
      </ul>
      <p className="mt-8 max-w-[60ch] text-lg text-moss">Semua soal terhubung ke tujuan pembelajaran, sehingga nilai dapat direkap per tujuan tanpa menyalin ulang.</p>
    </>
  );
}
