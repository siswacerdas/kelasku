import { useState, type ReactNode } from "react";
import { barisAlur, bersihkan, CONTOH, judulTangga, MAKS_DEMO, tujuanModul, tujuanRpm, type ContohTp } from "../app/demo";

const bar = (w: string) => <div className={`h-2 rounded-sm bg-mist ${w}`} />;

function Dok({ meta, nama, label, animKey, teks, kotak = false, children }: { meta: string; nama: string; label: string; animKey: number; teks: string; kotak?: boolean; children?: ReactNode }) {
  const isi = <span key={animKey} className="stabilo stabilo-baru [--stabilo-mulai:66%]">{teks}</span>;
  return (
    <article className="lembar font-dokumen relative min-h-[11.5rem] p-4 pl-12 text-[0.92rem] leading-snug text-ink">
      <p className="font-sans text-xs font-semibold text-moss">{meta}</p>
      <h3 className="font-display text-lg font-extrabold leading-tight">{nama}</h3>
      <p className="mt-3 font-sans text-xs font-semibold text-pena">{label}</p>
      {kotak ? <p className="mt-1 border-2 border-ink p-2">{isi}</p> : <p className="mt-1">{isi}</p>}
      <div className="mt-3 space-y-1.5" aria-hidden="true">{children}</div>
    </article>
  );
}

/**
 * Peragaan di halaman depan: guru mengetik satu tujuan, empat dokumen contoh mengambilnya (ditandai stabilo).
 * Tidak menyimpan apa pun. Stabilo digoreskan sekali saat contoh diganti, bukan pada tiap ketukan tombol.
 */
export default function DemoIsiSekali({ className = "", ringkas = false }: { className?: string; ringkas?: boolean }) {
  const [pilih, setPilih] = useState<ContohTp>(CONTOH[0]);
  const [raw, setRaw] = useState(CONTOH[0].tp);
  const [goresan, setGoresan] = useState(0);
  const tp = bersihkan(raw);
  const meta = `${pilih.mapel}, kelas ${pilih.kelas}`;

  return (
    <section aria-label="Coba: ketik satu tujuan pembelajaran" className={`border-y-4 border-ink bg-mist/40 px-4 py-7 sm:px-8 sm:py-9 ${className}`}>
      <div className={ringkas ? "grid gap-6" : "grid gap-8 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] xl:gap-12"}>
        <div>
          <label htmlFor="demo-tp" className="font-tulisan text-3xl font-semibold leading-none text-pena">Ketik sekali di sini</label>
          <textarea
            id="demo-tp" rows={4} maxLength={MAKS_DEMO} value={raw} onChange={(e) => setRaw(e.target.value)}
            className="mt-3 block w-full resize-none border-2 border-ink bg-kertas p-3 font-dokumen text-lg leading-snug text-pena focus:outline-none focus:ring-4 focus:ring-chalk"
          />
          <p className="mt-3 text-sm font-medium text-moss">Atau pilih contoh:</p>
          <div role="group" aria-label="Contoh tujuan pembelajaran" className="mt-2 flex flex-wrap gap-2">
            {CONTOH.map((c) => (
              <button
                key={c.id} type="button" aria-pressed={pilih.id === c.id}
                onClick={() => { setPilih(c); setRaw(c.tp); setGoresan((g) => g + 1); }}
                className={`rounded-md border-2 border-ink px-3 py-1.5 text-sm font-semibold ${pilih.id === c.id ? "bg-ink text-paper" : "hover:bg-mist"}`}
              >{c.label}</button>
            ))}
          </div>
          <p className="mt-4 text-sm text-moss">Contoh tampilan, bukan data Anda. Tidak ada yang disimpan.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2" aria-live="polite">
          {!ringkas && <Dok meta={`Alur tujuan, ${meta}`} nama="Alur (ATP)" label="TP 1" animKey={goresan} teks={barisAlur(tp)}>
            <p className="font-sans text-xs text-moss/70">TP 2</p>{bar("w-4/5")}
          </Dok>}
          {!ringkas && <Dok meta={`Tangga pertemuan, ${meta}`} nama="Tangga" label="Tujuan" animKey={goresan} teks={judulTangga(tp)}>
            {["Anak tangga 1", "Anak tangga 2", "Anak tangga 3"].map((t) => <div key={t} className="flex items-center gap-2"><span className="w-24 shrink-0 whitespace-nowrap font-sans text-xs text-moss/70">{t}</span>{bar("flex-1")}</div>)}
          </Dok>}
          <Dok meta={`${pilih.topik}, ${meta}`} nama="RPM" label="Tujuan pembelajaran" animKey={goresan} teks={tujuanRpm(tp)}>
            <p className="font-sans text-xs text-moss/70">Kegiatan inti</p>{bar("w-full")}{bar("w-3/4")}
          </Dok>
          <Dok meta={`${pilih.topik}, ${meta}`} nama="Modul siswa" label="Tujuan kita" animKey={goresan} teks={tujuanModul(tp)} kotak>
            <p className="font-sans text-xs text-moss/70">Subunit 1</p>{bar("w-full")}{bar("w-2/3")}
          </Dok>
        </div>
      </div>
    </section>
  );
}
