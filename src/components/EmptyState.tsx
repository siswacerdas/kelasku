import type { ReactNode } from "react";

const bar = (w: string, tone = "bg-mist") => <div className={`h-2.5 rounded-sm ${tone} ${w}`} />;

/** Bayangan samar dari isi sebenarnya (bukan ilustrasi): pengguna melihat bentuk hasil yang akan mengisi halaman ini. */
export function Bayangan({ jenis }: { jenis: "lembar" | "tabel" | "daftar" }) {
  if (jenis === "tabel") {
    return (
      <div className="border border-mist bg-white/60 p-3">
        <div className="grid grid-cols-[2fr_1fr_1fr] gap-3 border-b-2 border-ink/20 pb-2">{bar("w-3/4", "bg-ink/15")}{bar("w-1/2", "bg-ink/15")}{bar("w-2/3", "bg-ink/15")}</div>
        {[0, 1, 2, 3].map((i) => <div key={i} className="grid grid-cols-[2fr_1fr_1fr] gap-3 border-b border-mist py-3">{bar("w-full")}{bar("w-1/2")}{bar("w-2/3")}</div>)}
      </div>
    );
  }
  if (jenis === "daftar") {
    return (
      <div className="border border-mist bg-white/60 p-3">
        {[0, 1, 2, 3].map((i) => <div key={i} className="flex items-center gap-3 border-b border-mist py-3 last:border-b-0"><div className="h-6 w-6 shrink-0 rounded-full bg-mist" />{bar(i % 2 ? "w-2/3" : "w-full")}</div>)}
      </div>
    );
  }
  return (
    <div className="lembar space-y-3 p-5 pl-12">
      {bar("w-1/2 !h-4", "bg-pena/25")}
      <div className="space-y-2 pt-1">{bar("w-full")}{bar("w-[92%]")}{bar("w-[96%]")}{bar("w-2/3")}</div>
      <div className="space-y-2 pt-3">{bar("w-1/3 !h-3", "bg-pena/25")}{bar("w-full")}{bar("w-4/5")}</div>
    </div>
  );
}

/** Keadaan kosong yang menunjuk aksi pertama. Kalimat mengalir wajar (tidak dipecah per baris), bayangan disembunyikan di HP. */
export default function EmptyState({ judul, children, aksi, bayangan = "lembar" }: { judul: string; children: ReactNode; aksi?: ReactNode; bayangan?: "lembar" | "tabel" | "daftar" }) {
  return (
    <div className="mt-10 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] xl:grid-cols-[minmax(0,1fr)_26rem]">
      <div>
        <h2 className="font-display text-2xl font-semibold">{judul}</h2>
        <p className="mt-2 max-w-[55ch] text-lg text-moss">{children}</p>
        {aksi && <div className="mt-6 flex flex-wrap gap-3">{aksi}</div>}
      </div>
      <div aria-hidden="true" className="max-sm:hidden"><Bayangan jenis={bayangan} /></div>
    </div>
  );
}
