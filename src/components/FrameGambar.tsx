import { useState } from "react";
import { GAMBAR, type SlotId } from "../app/gambar";

/** Isi bingkai bila gambar belum ada atau gagal dimuat: petunjuk jelas mau menaruh apa dan di mana, bukan ikon gambar rusak. */
function Kosong({ slot, hp }: { slot: SlotId; hp: boolean }) {
  const g = GAMBAR[slot];
  return (
    <div className={`grid h-full w-full place-items-center border-2 border-dashed border-ink/40 bg-mist/50 p-4 text-center ${hp ? "text-sm" : ""}`}>
      <div>
        <p className="font-tulisan text-3xl leading-none text-pena">Taruh gambar di sini</p>
        <p className="mt-2 font-semibold">{g.label}</p>
        <p className="mt-1 text-sm text-moss">{g.ukuran}</p>
        <p className="mt-2 font-mono text-xs text-moss">public/gambar/{g.berkas}</p>
      </div>
    </div>
  );
}

/**
 * Bingkai gambar tetap: `layar` (jendela peramban) atau `hp` (bingkai ponsel). Ukuran bingkai tidak berubah apa pun gambarnya
 * (rasio dikunci), sehingga mengganti gambar tidak menggeser susunan halaman. Isi diambil dari `app/gambar.ts`.
 */
export default function FrameGambar({ slot, jenis = "layar", className = "" }: { slot: SlotId; jenis?: "layar" | "hp"; className?: string }) {
  const g = GAMBAR[slot];
  const [rusak, setRusak] = useState(false);
  const ada = Boolean(g.src) && !rusak;

  if (jenis === "hp") {
    return (
      <figure className={`mx-auto w-full max-w-[16rem] rounded-[2.2rem] border-[7px] border-ink bg-ink ${className}`}>
        <div className="relative aspect-[390/844] overflow-hidden rounded-[1.6rem] bg-kertas">
          {ada ? <img src={g.src!} alt={g.alt} width={780} height={1688} loading="lazy" onError={() => setRusak(true)} className="h-full w-full object-cover object-top" /> : <Kosong slot={slot} hp />}
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1.5 h-1.5 w-14 -translate-x-1/2 rounded-full bg-ink/80" />
        </div>
      </figure>
    );
  }
  return (
    <figure className={`overflow-hidden border-2 border-ink bg-kertas ${className}`}>
      <div className="flex items-center gap-1.5 border-b-2 border-ink bg-mist px-3 py-2" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full border-2 border-ink" />)}
      </div>
      <div className="aspect-[1440/860]">
        {ada ? <img src={g.src!} alt={g.alt} width={1440} height={860} loading="lazy" onError={() => setRusak(true)} className="block h-full w-full object-cover object-top" /> : <Kosong slot={slot} hp={false} />}
      </div>
    </figure>
  );
}
