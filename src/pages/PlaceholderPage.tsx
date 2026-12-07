import { Bayangan } from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import type { AsesmenKey } from "../app/asesmen";
import type { AksesFitur } from "../features/ai-access/policy";
import { useAkses } from "../features/akses/useAkses";

/** Panel Premium: menunjukkan apakah akun ini sudah berhak atas fitur (tampilan saja; penegakan di server saat fiturnya ada). */
function PanelPremium({ fitur, nama }: { fitur: AksesFitur; nama: string }) {
  const { punya, memuat } = useAkses();
  const aktif = punya(fitur);
  return (
    <aside aria-label="Fitur Premium" className="mt-8 border-2 border-ink bg-kapur-muda p-5">
      <p className="font-display text-lg font-extrabold">Fitur Premium</p>
      <p className="mt-1">
        {memuat ? "Memeriksa akses Anda..." : aktif
          ? `Akses Premium Anda untuk ${nama} sudah aktif. Fitur ini dibuka di sini begitu selesai dibangun.`
          : `${nama} tersedia untuk akun Premium. Paket Premium segera dibuka; sampai saat itu halaman ini belum dapat dipakai.`}
      </p>
    </aside>
  );
}

/**
 * Halaman untuk fitur yang belum dibangun: bukan teks kosong, melainkan gambaran jelas isi, asalnya, dan (bila ada) status Premium.
 * Dihapus satu per satu saat halaman aslinya jadi.
 */
export default function PlaceholderPage({
  title, description, akanBerisi, terhubung, asesmen, premiumFitur,
}: {
  title: string;
  description: string;
  akanBerisi: string[];
  terhubung?: string;
  asesmen?: AsesmenKey;
  premiumFitur?: AksesFitur;
}) {
  return (
    <>
      <PageHeader title={title} description={description} asesmen={asesmen} />
      <div className="mt-10 grid gap-12 xl:grid-cols-[minmax(0,1fr)_26rem] 2xl:grid-cols-[minmax(0,1fr)_30rem]">
        <section>
          <p className="flex flex-wrap items-center gap-3">
            <span className="rounded bg-chalk px-2 py-0.5 text-sm font-bold">Segera</span>
            {terhubung && <span className="text-sm text-moss">{terhubung}</span>}
          </p>
          <h2 className="mt-4 font-display text-2xl font-semibold">Yang akan ada di halaman ini</h2>
          <ul className="mt-3 max-w-[60ch] border-t-2 border-ink">
            {akanBerisi.map((t) => (
              <li key={t} className="flex gap-3 border-b border-mist py-3">
                <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-2 border-dashed border-ink/50 bg-paper" />
                {t}
              </li>
            ))}
          </ul>
          {premiumFitur && <PanelPremium fitur={premiumFitur} nama={title} />}
        </section>
        <div aria-hidden="true" className="max-sm:hidden"><Bayangan jenis="lembar" /></div>
      </div>
    </>
  );
}
