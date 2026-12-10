/** Sakelar bergaya macOS untuk pilihan aktif atau tidak. Peran `switch`, dapat dioperasikan dengan keyboard (Spasi atau Enter). */
export default function Sakelar({ aktif, onChange, label, deskripsi }: { aktif: boolean; onChange: (v: boolean) => void; label: string; deskripsi?: string }) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        <p id={`sakelar-${label}`} className="font-medium">{label}</p>
        {deskripsi && <p className="mt-0.5 max-w-[60ch] text-sm text-moss">{deskripsi}</p>}
      </div>
      <button
        type="button" role="switch" aria-checked={aktif} aria-labelledby={`sakelar-${label}`} onClick={() => onChange(!aktif)}
        className={`relative mt-0.5 h-6 w-11 shrink-0 rounded-full border transition-colors ${aktif ? "border-aksen bg-aksen" : "border-garis-kuat bg-mist"}`}
      >
        <span aria-hidden="true" className={`absolute left-0.5 top-0.5 h-[1.15rem] w-[1.15rem] rounded-full bg-white shadow transition-transform ${aktif ? "translate-x-5" : ""}`} />
      </button>
    </div>
  );
}
