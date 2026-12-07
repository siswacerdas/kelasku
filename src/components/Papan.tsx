import type { ReactNode } from "react";

/** Papan warna ber-offset di belakang bingkai gambar: kedalaman tanpa bayangan lembut. Dipakai halaman depan dan halaman masuk. */
export default function Papan({ warna, children }: { warna: string; children: ReactNode }) {
  return (
    <div className="relative">
      <span aria-hidden="true" className={`absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-5 sm:translate-y-5 ${warna}`} />
      <div className="relative">{children}</div>
    </div>
  );
}
