import { Link } from "react-router-dom";
import { JEJAK_STEPS, ringkasan, statusOf, type JejakCounts, type JejakKey, type JejakStatus } from "../app/jejak";

const marker: Record<JejakStatus | "muat", string> = {
  kosong: "border-2 border-dashed border-ink/50 bg-paper",
  proses: "border-2 border-ink bg-chalk",
  siap: "border-2 border-ink bg-ink",
  acuan: "border-2 border-moss bg-moss",
  muat: "border-2 border-mist bg-mist",
};
const kataStatus: Record<JejakStatus, string> = { kosong: "belum ada", proses: "berjalan", siap: "siap", acuan: "acuan" };

/**
 * Jejak dokumen: rantai langkah kerja dengan garis jahitan. Horizontal di layar lebar (>= xl), vertikal di bawahnya.
 * `current` menandai halaman yang sedang dibuka; `nextKey` menandai langkah berikutnya yang disarankan.
 */
export default function Jejak({ counts, current, nextKey }: { counts: JejakCounts | null; current?: JejakKey; nextKey?: JejakKey }) {
  return (
    <ol aria-label="Jejak dokumen" className="ml-2.5 border-l-2 border-dashed border-ink/30 xl:ml-0 xl:grid xl:grid-cols-7 xl:border-l-0 xl:border-t-2">
      {JEJAK_STEPS.map((s) => {
        const st = counts ? statusOf(s.key, counts) : null;
        return (
          <li key={s.key} className="relative pb-6 pl-8 last:pb-0 xl:pb-0 xl:pl-0 xl:pr-3 xl:pt-6">
            <span
              aria-hidden="true"
              className={`absolute -left-[0.8rem] top-1 grid h-[1.4rem] w-[1.4rem] place-items-center rounded-full xl:-top-[0.8rem] xl:left-0 ${marker[st ?? "muat"]} ${current === s.key ? "ring-4 ring-chalk/60" : ""}`}
            >
              {st === "siap" && (
                <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l2.6 2.6L9 1" fill="none" stroke="#F3F6F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              )}
            </span>
            <Link to={s.to} aria-current={current === s.key ? "page" : undefined} className="font-display text-lg font-semibold hover:underline">
              {s.label}
            </Link>
            <p className="text-sm text-moss">
              {counts ? ringkasan(s.key, counts) : "Memuat..."}
              {st && <span className="sr-only"> ({kataStatus[st]})</span>}
            </p>
            {nextKey === s.key && <p className="mt-1"><span className="rounded bg-chalk px-1.5 py-0.5 text-xs font-semibold text-ink">berikutnya</span></p>}
          </li>
        );
      })}
    </ol>
  );
}
