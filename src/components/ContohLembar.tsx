import type { ReactNode } from "react";

/** Catatan tepi biru pena: dari langkah mana bagian lembar ini berasal. Di layar lebar di margin kanan; di HP menjadi baris kecil di bawah judul bagian. */
function Tepi({ asal, children, judul }: { asal: string; judul: string; children: ReactNode }) {
  return (
    <section className="relative">
      <h3 className="font-display text-[0.95rem] font-semibold text-ink">{judul}</h3>
      <p className="mt-0.5 text-xs text-pena lg:absolute lg:left-full lg:top-0.5 lg:ml-6 lg:mt-0 lg:w-44 lg:border-l-2 lg:border-pena lg:pl-2.5">
        <span className="font-sans">dari <strong className="font-semibold">{asal}</strong></span>
      </p>
      <div className="mt-1">{children}</div>
    </section>
  );
}

/**
 * Lembar contoh RPM (data rekaan, ditandai "Contoh"): bukti bahwa isian dari langkah sebelumnya muncul lagi di dokumen.
 * Dipakai halaman depan dan halaman masuk. `ringkas` membuang bagian bawah untuk ruang sempit.
 */
export default function ContohLembar({ ringkas = false, className = "" }: { ringkas?: boolean; className?: string }) {
  return (
    <div className={`relative lg:mr-52 ${className}`} role="img" aria-label="Contoh lembar RPM: setiap bagian menunjukkan dari langkah mana isinya berasal">
      <div className="lembar font-dokumen py-6 pl-12 pr-5 text-[0.82rem] leading-relaxed text-ink sm:pr-8 sm:text-[0.88rem]" aria-hidden="true">
        <p className="font-sans text-xs font-semibold text-moss">Contoh, bukan data nyata</p>
        <h2 className="mt-1 font-display text-xl font-extrabold leading-tight">Rencana Pembelajaran Mendalam</h2>
        <div className="mt-4"><Tepi judul="Identitas" asal="Kelas & siswa">
          <p>IPAS, Kelas 5A, Fase C. Perubahan wujud benda, pertemuan 3 dari 4, 2 × 35 menit.</p>
        </Tepi></div>
        <div className="mt-4"><Tepi judul="Tujuan pembelajaran" asal="Tujuan">
          <p>Peserta didik menjelaskan perubahan wujud benda melalui percobaan sederhana dan mengaitkannya dengan peristiwa sehari-hari.</p>
        </Tepi></div>
        <div className="mt-4"><Tepi judul="Kondisi awal murid" asal="Profil kelas">
          <p>Sebagian besar mengenal es mencair, tetapi belum menyebut penguapan dan pengembunan. Dua murid perlu bantuan kosakata.</p>
        </Tepi></div>
        <div className="mt-4"><Tepi judul="Kegiatan inti" asal="Tangga pertemuan">
          <table className="mt-1 w-full border-collapse text-left">
            <tbody>
              <tr className="border-t border-mist"><td className="w-28 py-1 pr-2 align-top font-semibold">Memahami</td><td className="w-16 whitespace-nowrap py-1 pr-2 align-top">10 mnt</td><td className="py-1">Menebak apa yang terjadi pada es dalam gelas tertutup.</td></tr>
              <tr className="border-t border-mist"><td className="py-1 pr-2 align-top font-semibold">Mengaplikasi</td><td className="whitespace-nowrap py-1 pr-2 align-top">40 mnt</td><td className="py-1">Mengamati, mencatat, dan menjelaskan perubahan yang terlihat.</td></tr>
              {!ringkas && <tr className="border-t border-mist"><td className="py-1 pr-2 align-top font-semibold">Merefleksi</td><td className="whitespace-nowrap py-1 pr-2 align-top">20 mnt</td><td className="py-1">Mengaitkan hasil pengamatan dengan embun di jendela.</td></tr>}
            </tbody>
          </table>
        </Tepi></div>
        {!ringkas && (
          <div className="mt-4"><Tepi judul="Asesmen" asal="Tujuan (cara asesmen)">
            <p>Diagnostik: tebak dan jelaskan dua gambar. Formatif: lembar pengamatan dengan rubrik empat level.</p>
          </Tepi></div>
        )}
      </div>
    </div>
  );
}
