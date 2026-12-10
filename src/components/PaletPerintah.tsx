import { CornerDownLeft, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { buatPerintah, saring } from "../app/palet";

/** Lembar pencarian halaman (Ctrl+K atau Cmd+K): ketik, panah atas bawah, Enter. Esc atau klik di luar menutup; fokus kembali ke tempat semula. */
export default function PaletPerintah({ terbuka, onTutup, isAdmin }: { terbuka: boolean; onTutup: () => void; isAdmin: boolean }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [aktif, setAktif] = useState(0);
  const asal = useRef<HTMLElement | null>(null);
  const daftar = useMemo(() => saring(buatPerintah(isAdmin), q), [isAdmin, q]);

  useEffect(() => {
    if (terbuka) { asal.current = document.activeElement as HTMLElement | null; setQ(""); setAktif(0); }
    else asal.current?.focus?.();
  }, [terbuka]);
  useEffect(() => { setAktif(0); }, [q]);
  useEffect(() => { document.getElementById(`palet-${aktif}`)?.scrollIntoView({ block: "nearest" }); }, [aktif]);

  if (!terbuka) return null;
  const pilih = (i: number) => { const p = daftar[i]; if (p) { onTutup(); navigate(p.to); } };

  return (
    <div className="fixed inset-0 z-50 grid justify-items-center bg-ink/40 px-3 pt-[12vh] backdrop-blur-[2px] print:hidden" onMouseDown={(e) => { if (e.target === e.currentTarget) onTutup(); }}>
      <div role="dialog" aria-modal="true" aria-label="Cari halaman" className="kartu h-fit w-full max-w-xl overflow-hidden shadow-[0_24px_64px_rgb(20_48_43/0.28)]">
        <div className="flex items-center gap-3 border-b border-garis px-4">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-moss" />
          <input
            autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari halaman: atp, rpm, kuis, pengaturan..."
            role="combobox" aria-expanded="true" aria-controls="palet-daftar" aria-activedescendant={daftar.length ? `palet-${aktif}` : undefined}
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.preventDefault(); onTutup(); }
              else if (e.key === "ArrowDown") { e.preventDefault(); setAktif((a) => Math.min(a + 1, Math.max(daftar.length - 1, 0))); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setAktif((a) => Math.max(a - 1, 0)); }
              else if (e.key === "Enter") { e.preventDefault(); pilih(aktif); }
            }}
            className="w-full bg-transparent py-3.5 text-base outline-none focus-visible:outline-none placeholder:text-moss/70"
          />
        </div>
        <ul id="palet-daftar" role="listbox" aria-label="Hasil pencarian" className="max-h-[50vh] overflow-y-auto p-1.5">
          {daftar.length === 0 && <li className="px-3 py-6 text-center text-moss">Tidak ada halaman yang cocok.</li>}
          {daftar.map((p, i) => (
            <li key={p.to} id={`palet-${i}`} role="option" aria-selected={i === aktif} onMouseMove={() => setAktif(i)} onClick={() => pilih(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 ${i === aktif ? "bg-aksen text-white" : ""}`}>
              <span className="font-medium">{p.label}</span>
              <span className={`text-xs ${i === aktif ? "text-white/80" : "text-moss"}`}>{p.grup}</span>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 border-t border-garis bg-sisi px-4 py-2 text-xs text-moss">
          <CornerDownLeft aria-hidden="true" className="h-3.5 w-3.5" />Enter untuk membuka, panah untuk memilih, Esc untuk menutup
        </p>
      </div>
    </div>
  );
}
