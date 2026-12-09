import type { ReactNode } from "react";
import type { AsesmenKey } from "../app/asesmen";
import type { JejakKey } from "../app/jejak";
import AsesmenMini from "./AsesmenMini";
import JejakMini from "./JejakMini";
import { padX, padXNeg } from "./tata";

/**
 * Toolbar halaman, bergaya macOS: judul dan aksi di satu baris, garis halus, lengket di atas isi (latar putih berkabut).
 * Pakai di SETIAP halaman aplikasi. Posisi dalam rantai (jejak atau asesmen) tampil tepat di bawahnya.
 */
export default function PageHeader({
  title,
  description,
  actions,
  jejak,
  asesmen,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  /** Langkah rantai dokumen yang diwakili halaman ini; bila diisi, posisi halaman tampil di bawah judul. */
  jejak?: JejakKey;
  /** Butir menu Asesmen yang diwakili halaman ini; posisi tampil di bawah judul. */
  asesmen?: AsesmenKey;
}) {
  return (
    <>
      <header className={`sticky top-0 z-10 ${padXNeg} ${padX} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-garis bg-white/90 py-4 backdrop-blur-md print:static print:border-0 print:py-0 lg:py-5`}>
        <div className="min-w-0">
          <h1 className="text-[1.6rem] font-bold leading-tight sm:text-[1.8rem]">{title}</h1>
          {description && <p className="mt-1 max-w-[72ch] text-[0.95rem] leading-snug text-moss">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </header>
      <div className="pt-4">
        {jejak && <JejakMini current={jejak} />}
        {asesmen && <AsesmenMini current={asesmen} />}
      </div>
    </>
  );
}
