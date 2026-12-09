import type { ReactNode } from "react";
import { SOAL_LABEL, TINGKAT_LABEL, type ModulFields, type Soal, type Tingkat } from "./model";

const Garis = ({ n = 3 }: { n?: number }) => <div className="garis-buku mt-1" style={{ height: `${n * 2.25}rem` }} aria-hidden="true" />;

function SoalBlok({ soal, mulai = 1 }: { soal: Soal[]; mulai?: number }) {
  const list = soal.filter((s) => s.teks.trim());
  return (
    <ol className="mt-3 space-y-5" start={mulai}>
      {list.map((s, i) => (
        <li key={i} className="break-inside-avoid">
          {s.tingkat && (i === 0 || list[i - 1].tingkat !== s.tingkat) && (
            <p className="mb-2 inline-block border-2 border-ink px-3 py-0.5 text-sm font-bold">Pembelajaran Berdiferensiasi: {TINGKAT_LABEL[s.tingkat as Exclude<Tingkat, "">]}</p>
          )}
          <p className="flex items-start justify-between gap-4 font-medium"><span>{s.teks}</span>{s.poin > 0 && <span className="shrink-0 border-2 border-ink px-2 text-sm">{s.poin} poin</span>}</p>
          {s.opsi.trim() && <ul className="mt-1 ml-5 list-[lower-alpha]">{s.opsi.split("\n").filter(Boolean).map((o, j) => <li key={j}>{o.replace(/^[a-z][.)]\s*/i, "")}</li>)}</ul>}
          {(s.jenis === "uraian" || s.jenis === "penerapan") && <Garis n={3} />}
          {(s.jenis === "isian" || s.jenis === "bs") && <Garis n={1} />}
        </li>
      ))}
    </ol>
  );
}
const Judul = ({ children }: { children: ReactNode }) => <h2 className="mt-8 border-b-4 border-ink pb-1 font-display text-2xl font-extrabold">{children}</h2>;
const Kotak = ({ judul, children }: { judul: string; children: ReactNode }) => (
  <section className="mt-5 break-inside-avoid border-2 border-ink p-4"><h3 className="font-display text-lg font-bold">{judul}</h3>{children}</section>
);

/** Tampilan teks siswa untuk dibaca atau dicetak. Hanya memuat isi siswa; kunci jawaban opsional dan hanya untuk guru. */
export default function ModulPreview({ m, mapelNama, sekolah, showKunci, onToggleKunci, onBack }: { m: ModulFields; mapelNama: string; sekolah: string; showKunci: boolean; onToggleKunci: (v: boolean) => void; onBack: () => void }) {
  const fase = m.grade <= 2 ? "A" : m.grade <= 4 ? "B" : "C";
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 print:hidden">
        <button onClick={onBack} className="text-moss underline">Kembali ke penyusunan</button>
        <button onClick={() => window.print()} className="btn btn-utama">Cetak atau simpan PDF</button>
        <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={showKunci} onChange={(e) => onToggleKunci(e.target.checked)} /><span>Sertakan kunci jawaban (halaman guru)</span></label>
      </div>
      <p className="mt-2 text-sm text-moss print:hidden">Gunakan menu cetak peramban lalu pilih "Simpan sebagai PDF". Hanya teks siswa yang tercetak.</p>

      <div className="mt-6 rounded-lg bg-mist/50 px-2 py-6 sm:px-8 print:mt-0 print:bg-transparent print:p-0">
      <article className="font-sans [--font-sans:'Public_Sans',ui-sans-serif,system-ui,sans-serif] [--font-display:'Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif] mx-auto max-w-[48rem] border border-mist bg-kertas p-6 leading-relaxed shadow-sm sm:p-10 print:max-w-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        <header className="break-after-page border-4 border-ink p-8 text-center">
          <p className="font-display text-lg">{mapelNama}</p>
          <h1 className="mt-6 font-display text-5xl font-extrabold">{m.judul || "(judul unit)"}</h1>
          <p className="mt-6 text-lg">Kelas {m.grade || "?"}, Fase {fase}</p>
          {sekolah && <p className="mt-2 text-lg">{sekolah}</p>}
          <p className="mt-16 text-left">Nama: <span className="inline-block w-2/3 border-b-2 border-ink align-bottom">&nbsp;</span></p>
        </header>

        {(m.halamanGuru.cp.trim() || m.halamanGuru.tp.length > 0 || m.halamanGuru.materi.length > 0) && (
          <section className="break-after-page">
            <p className="text-sm italic">Halaman informasi untuk guru dan pengawas</p>
            {m.halamanGuru.cp.trim() && <Kotak judul="Capaian Pembelajaran"><p>{m.halamanGuru.cp}</p></Kotak>}
            {m.halamanGuru.tp.length > 0 && (
              <Kotak judul="Tujuan Pembelajaran">
                <table className="w-full border-collapse text-sm"><thead><tr><th className="border border-ink p-1 text-left">Kode TP</th><th className="border border-ink p-1 text-left">Tujuan Pembelajaran</th><th className="border border-ink p-1 text-left">Asesmen</th></tr></thead>
                  <tbody>{m.halamanGuru.tp.map((x, j) => <tr key={j}><td className="border border-ink p-1">{x.kode}</td><td className="border border-ink p-1">{x.teks}</td><td className="border border-ink p-1">{x.asesmen}</td></tr>)}</tbody></table>
              </Kotak>
            )}
            {m.halamanGuru.materi.length > 0 && <Kotak judul="Materi dan Sub-Materi"><ol className="ml-5 list-decimal">{m.halamanGuru.materi.map((x, j) => <li key={j}>{x}</li>)}</ol></Kotak>}
          </section>
        )}

        <section className="break-after-page">
          <Judul>Pengantar</Judul>
          {[m.pengantar.salam, m.pengantar.tentang, m.pengantar.mengapa, m.pengantar.caraPakai].filter(Boolean).map((p, i) => <p key={i} className="mt-3">{p}</p>)}
          {m.pengantar.tujuan && <Kotak judul="Tujuan kita">{<p>{m.pengantar.tujuan}</p>}</Kotak>}
          {m.pengantar.produk && <Kotak judul="Karya yang akan kamu buat"><p>{m.pengantar.produk}</p></Kotak>}
        </section>

        <section className="break-after-page">
          <Judul>Yuk, Uji Kesiapan Belajarmu!</Judul>
          <SoalBlok soal={m.asesmenAwal.soal} />
          {m.asesmenAwal.motivasi && <p className="mt-6 italic">{m.asesmenAwal.motivasi}</p>}
        </section>

        {m.subunit.map((s, i) => (
          <section key={i} className="break-before-page">
            <Judul>{`Bagian ${i + 1}: ${s.judul}`}</Judul>
            {s.jembatan && i > 0 && <p className="mt-3 italic">{s.jembatan}</p>}
            <p className="mt-3">{s.orientasi}</p>
            <Kotak judul="Sebelum Kita Mulai">
              <ol className="ml-5 list-decimal space-y-3">{s.pemantik.filter(Boolean).map((q, j) => <li key={j}>{q}<Garis n={2} /></li>)}</ol>
            </Kotak>
            {s.bacaan.filter(Boolean).map((p, j) => <p key={j} className="mt-4">{p}</p>)}
            {s.aktivitas.filter((a) => a.judul.trim() || a.tujuan.trim()).map((a, j) => (
              <Kotak key={j} judul={`${a.kode ? `Aktivitas ${a.kode} - ` : ""}${a.judul || "Yuk, Mencoba"}${a.durasi ? `   (${a.durasi} menit)` : ""}`}>
                <p>{a.tujuan}</p>
                <ol className="mt-2 ml-5 list-decimal">{a.langkah.filter(Boolean).map((l, k) => <li key={k}>{l}</li>)}</ol>
                <p className="mt-2 font-medium">{a.tugas}</p>
                <Garis n={4} />
              </Kotak>
            ))}
            <h3 className="mt-6 font-display text-xl font-bold">Latihan</h3>
            <SoalBlok soal={s.formatif} />
            <Kotak judul="Refleksiku">
              <ol className="ml-5 list-decimal space-y-3">{s.refleksi.filter(Boolean).map((q, j) => <li key={j}>{q}<Garis n={2} /></li>)}</ol>
            </Kotak>
            {s.tugasRumah.trim() && <Kotak judul="Tugas di Rumah"><p>{s.tugasRumah}</p></Kotak>}
          </section>
        ))}

        <section className="break-before-page">
          <Judul>Latihan Akhir Unit</Judul>
          <p className="mt-2 flex gap-8 text-sm"><span>Nama: ____________________</span><span>Tanggal: ____________</span><span className="ml-auto border-2 border-ink px-3">Skor / Paraf Guru</span></p>
          <SoalBlok soal={m.asesmenAkhir} />
          {m.produk.deskripsi && <Kotak judul={`Karyaku: ${m.produk.jenis}`}><p>{m.produk.deskripsi}</p><Garis n={6} /></Kotak>}
          {m.produk.rincian.filter((r) => r.judul.trim() || r.isi.trim()).map((r, j) => <Kotak key={j} judul={r.judul}><p>{r.isi}</p></Kotak>)}
          {m.refleksiAkhir.some(Boolean) && <Kotak judul="Refleksi Akhir Unit"><ol className="ml-5 list-decimal space-y-3">{m.refleksiAkhir.filter(Boolean).map((q, j) => <li key={j}>{q}<Garis n={2} /></li>)}</ol></Kotak>}
          {m.glosarium.some((g) => g.istilah) && <Kotak judul="Glosarium"><dl>{m.glosarium.filter((g) => g.istilah).map((g, j) => <div key={j} className="mt-1"><dt className="inline font-bold">{g.istilah}</dt>: <dd className="inline">{g.arti}</dd></div>)}</dl></Kotak>}
        </section>

        {showKunci && (
          <section className="break-before-page">
            <Judul>Kunci Jawaban (khusus guru)</Judul>
            {([["Asesmen awal", m.asesmenAwal.soal], ...m.subunit.map((s, i) => [`Bagian ${i + 1}`, s.formatif] as const), ["Latihan akhir unit", m.asesmenAkhir]] as const).map(([nama, soal]) => (
              <div key={nama} className="mt-4"><h3 className="font-bold">{nama}</h3>
                <ol className="ml-5 list-decimal">{(soal as Soal[]).filter((s) => s.teks.trim()).map((s, i) => <li key={i}><span className="text-sm text-moss">({SOAL_LABEL[s.jenis]})</span> {s.kunci || "(belum ada kunci)"}</li>)}</ol></div>
            ))}
          </section>
        )}
      </article>
      </div>
    </div>
  );
}
