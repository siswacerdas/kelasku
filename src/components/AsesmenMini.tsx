import { Link } from "react-router-dom";
import { ASESMEN_ITEMS, type AsesmenKey } from "../app/asesmen";

/** Posisi halaman dalam menu Asesmen: bank soal sebagai sumber (titik pertama), lalu tiga turunannya. Butir Premium diberi tanda. */
export default function AsesmenMini({ current }: { current?: AsesmenKey }) {
  return (
    <nav aria-label="Menu Asesmen" className="mt-4 print:hidden">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
        {ASESMEN_ITEMS.map((it, i) => {
          const aktif = it.key === current;
          return (
            <li key={it.key} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true" className="w-4 border-t-2 border-dashed border-ink/30" />}
              <Link to={it.to} aria-current={aktif ? "page" : undefined} className={`flex items-center gap-1.5 rounded px-1.5 py-0.5 hover:bg-mist ${aktif ? "font-semibold text-ink" : "text-moss"}`}>
                <span aria-hidden="true" className={`h-3 w-3 rounded-full border-2 border-dashed border-ink/50 bg-paper ${aktif ? "ring-4 ring-chalk/60" : ""}`} />
                {it.label}
                {it.premium && <span className="rounded bg-chalk px-1.5 text-[0.65rem] font-bold text-ink">Premium</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
