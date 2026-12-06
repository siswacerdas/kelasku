import { Link } from "react-router-dom";
import { labelHarga, labelTombol, PAKET } from "../app/paket";

const centang = (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="mt-1 shrink-0"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Dua paket berdampingan. Gratis berbingkai ink di atas kertas; Premium terbalik (latar ink). Data dari `app/paket.ts`. */
export default function PaketHarga({ masukTo }: { masukTo: string }) {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
      {PAKET.map((p) => {
        const gelap = p.id === "premium";
        return (
          <article key={p.id} className={`flex flex-col p-6 sm:p-8 ${gelap ? "bg-ink text-paper" : "border-2 border-ink bg-kertas"}`}>
            <h3 className="font-display text-2xl font-extrabold">{p.nama}</h3>
            <p className={`mt-1 ${gelap ? "text-mist" : "text-moss"}`}>{p.ringkas}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className={`font-display font-extrabold leading-none ${p.harga ? "text-6xl" : "text-3xl"}`}>{labelHarga(p)}</span>
              {p.harga && p.periode && <span className={gelap ? "text-mist" : "text-moss"}>{p.periode}</span>}
            </p>
            <ul className="mt-6 space-y-2.5">
              {p.fitur.map((f) => <li key={f} className="flex gap-3">{centang}<span>{f}</span></li>)}
            </ul>
            <div className="mt-8 pt-2 lg:mt-auto">
              {p.tersedia ? (
                <Link to={masukTo} className="inline-block rounded-lg bg-chalk px-6 py-3 font-semibold text-ink hover:brightness-95">{labelTombol(p)}</Link>
              ) : (
                <span aria-disabled="true" className="inline-block rounded-lg border-2 border-paper/40 px-6 py-3 font-semibold text-mist">{labelTombol(p)}</span>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
