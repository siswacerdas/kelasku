import { Link } from "react-router-dom";
import { JEJAK_STEPS, statusOf, type JejakKey } from "../app/jejak";
import { useJejakCounts } from "../features/beranda/useJejakCounts";

const dot = { kosong: "border-2 border-dashed border-ink/50 bg-paper", proses: "border-2 border-ink bg-chalk", siap: "border-2 border-ink bg-ink", acuan: "border-2 border-moss bg-moss", muat: "border-2 border-mist bg-mist" } as const;

/**
 * Posisi halaman ini dalam rantai dokumen, dipasang di kepala halaman kerja lewat PageHeader.
 * PC: deretan titik berjahit dengan label; HP: satu baris "langkah N dari 7" dengan tautan ke langkah sebelumnya dan berikutnya.
 */
export default function JejakMini({ current }: { current: JejakKey }) {
  const counts = useJejakCounts();
  const idx = JEJAK_STEPS.findIndex((s) => s.key === current);
  const prev = idx > 0 ? JEJAK_STEPS[idx - 1] : null;
  const next = idx < JEJAK_STEPS.length - 1 ? JEJAK_STEPS[idx + 1] : null;
  return (
    <nav aria-label="Posisi dalam jejak dokumen" className="mt-4 print:hidden">
      <p className="text-sm text-moss md:hidden">
        Langkah {idx + 1} dari {JEJAK_STEPS.length}
        {prev && <>, sebelumnya <Link to={prev.to} className="underline">{prev.label}</Link></>}
        {next && <>, berikutnya <Link to={next.to} className="underline">{next.label}</Link></>}
      </p>
      <ol className="hidden items-center gap-x-1 text-sm md:flex md:flex-wrap">
        {JEJAK_STEPS.map((s, i) => {
          const st = counts ? statusOf(s.key, counts) : "muat";
          const aktif = s.key === current;
          return (
            <li key={s.key} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true" className="w-5 border-t-2 border-dashed border-ink/30" />}
              <Link to={s.to} aria-current={aktif ? "page" : undefined} className={`flex items-center gap-1.5 rounded px-1.5 py-0.5 hover:bg-mist ${aktif ? "font-semibold text-ink" : "text-moss"}`}>
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${dot[st]} ${aktif ? "ring-4 ring-chalk/60" : ""}`} />
                {s.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
