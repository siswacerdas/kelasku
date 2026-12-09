import type { ReactNode } from "react";

/** Gaya tombol aksi pada baris dokumen: utama berbingkai, lainnya berupa teks bergaris bawah. */
export const tombolUtama = "btn btn-sekunder btn-kecil";

/**
 * Baris dokumen seragam (RPM, modul, pustaka): keterangan kecil, judul, penanda status, dan aksi di kolom kanan pada layar lebar.
 * Isi tiap slot disediakan halaman (termasuk konfirmasi hapus), sehingga perilaku halaman tidak berubah.
 */
export default function BarisDokumen({ meta, judul, penanda, ringkas, utama, lain }: { meta: ReactNode; judul: ReactNode; penanda?: ReactNode; ringkas?: ReactNode; utama?: ReactNode; lain?: ReactNode }) {
  return (
    <li className="grid gap-3 border-b border-garis px-5 py-4 last:border-b-0 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center xl:gap-10">
      <div className="min-w-0">
        <p className="text-sm font-medium text-moss">{meta}</p>
        <p className="mt-0.5 max-w-[70ch] text-[1.05rem] font-semibold leading-snug">{judul}</p>
        {(penanda || ringkas) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {penanda}
            {ringkas}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {utama}
        {lain}
      </div>
    </li>
  );
}
