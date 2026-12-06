import { Link } from "react-router-dom";
import type { JejakTpItem } from "../app/jejak";

/** Jejak satu TP ke hilir (alur, tangga, RPM, modul): titik penuh bila sudah ada, putus-putus bila belum; tiap butir menaut ke halamannya. */
export default function TpJejak({ items }: { items: JejakTpItem[] }) {
  return (
    <ol aria-label="Jejak TP ini ke dokumen turunan" className="flex flex-wrap items-center gap-y-2 text-sm xl:flex-nowrap xl:justify-end">
      {items.map((it, i) => (
        <li key={it.key} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="mx-1 w-3 border-t-2 border-dashed border-ink/30" />}
          <Link to={it.to} className="flex items-center gap-1.5 whitespace-nowrap rounded px-1 py-0.5 hover:bg-mist">
            <span aria-hidden="true" className={`h-3 w-3 rounded-full ${it.jumlah > 0 ? "border-2 border-ink bg-ink" : "border-2 border-dashed border-ink/50 bg-paper"}`} />
            <span className={it.jumlah > 0 ? "font-medium" : "text-moss"}>{it.label}{it.ringkas && <span className="ml-1 text-moss">{it.ringkas}</span>}{it.jumlah === 0 && <span className="sr-only"> belum ada</span>}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
