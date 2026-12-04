import { useEffect, useMemo, useState } from "react";
import type { CpData } from "../cp/data";
import { subscribeClasses } from "../kelas/api";
import type { ClassDoc } from "../kelas/types";
import type { FormatModul } from "../modul/model";
import { subscribeScaffolds } from "../scaffold/api";
import { mergedProfile, type ScaffoldDoc } from "../scaffold/model";
import { subscribeWorkspace, type WorkspaceDoc } from "../settings/api";
import { subscribeTp } from "../tp/api";
import { faseOfGrade, type TpDoc } from "../tp/model";
import { explainAiError, generateModulAi } from "./client";
import { DAILY_LIMIT } from "./config";
import { buildModulGenInput } from "./context";
import { validateModulGenInput } from "./validate";

const sel = "mt-1 block w-full rounded-md border-2 border-mist bg-white px-3 py-2.5 focus:border-ink";
const FORMAT_LABEL: Record<FormatModul, string> = { cetak: "Cetak", digital: "Digital", keduanya: "Cetak dan digital" };

/** Panel pembuat modul siswa dengan AI. Hanya dirender untuk admin; pemeriksaan sebenarnya tetap di fungsi dan rules. */
export default function ModulAiPanel({ ws, cp, onDone }: { ws: string; cp: CpData | null; onDone: (msg: string) => void }) {
  const [tps, setTps] = useState<TpDoc[]>([]);
  const [classes, setClasses] = useState<ClassDoc[]>([]);
  const [scaffolds, setScaffolds] = useState<ScaffoldDoc[]>([]);
  const [wsDoc, setWsDoc] = useState<WorkspaceDoc | null>(null);
  const [pick, setPick] = useState("");
  const [judulUnit, setJudulUnit] = useState("");
  const [format, setFormat] = useState<FormatModul>("cetak");
  const [elemenPak, setElemenPak] = useState("");
  const [arahan, setArahan] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const off = [subscribeTp(ws, setTps, () => {}), subscribeClasses(ws, setClasses, () => {}), subscribeScaffolds(ws, setScaffolds, () => {}), subscribeWorkspace(ws, setWsDoc, () => {})];
    return () => off.forEach((f) => f());
  }, [ws]);

  const islami = wsDoc?.school?.islami !== false;
  const mapelNama = (id: string) => cp?.mapel.find((m) => m.id === id)?.nama ?? id;

  // Hanya TP berstatus siap yang boleh menjadi dasar; jumlah subunit otomatis mengikuti jumlah tangga alternatif.
  const options = useMemo(() => scaffolds.flatMap((sc) => {
    const tp = tps.find((t) => t.id === sc.tpId && t.status === "siap");
    if (!tp) return [];
    const kelas = classes.find((c) => c.id === sc.classId)?.name ?? "kelas?";
    return sc.alternatif.map((a, ai) => ({ a, ai })).filter(({ a }) => a.tangga.length > 0)
      .map(({ a, ai }) => ({ value: `${sc.id}|${ai}`, label: `${mapelNama(tp.mapelId)}, ${kelas}, ${a.nama || `Alternatif ${ai + 1}`}: ${a.tangga.length} subunit` }));
  }), [scaffolds, tps, classes, cp]); // eslint-disable-line react-hooks/exhaustive-deps

  async function run() {
    const [scId, ai] = pick.split("|");
    const sc = scaffolds.find((s) => s.id === scId);
    const tp = tps.find((t) => t.id === sc?.tpId);
    if (!sc || !tp) return setError("Pilih alternatif tangga scaffolding dari TP yang sudah siap.");
    setError(null);
    const cls = classes.find((c) => c.id === sc.classId);
    const f = faseOfGrade(tp.grade);
    const cpText = (f && cp?.mapel.find((m) => m.id === tp.mapelId)?.elemen.find((e) => e.nama === tp.cpElemen)?.cp[f]) || "";
    let input;
    try {
      input = buildModulGenInput({ tp, scaffold: sc, altIdx: Number(ai), mapelNama: mapelNama(tp.mapelId), cpText, profile: mergedProfile(wsDoc?.profile, cls?.profile), judulUnit, format, islami, elemenPak, arahan });
      validateModulGenInput(input);
    } catch (e) { return setError(e instanceof Error ? e.message : "Masukan belum sah."); }
    setBusy(true);
    try {
      const r = await generateModulAi(input);
      onDone(`"${r.judul}" masuk pustaka modul sebagai DRAF. ${r.remaining.length ? `Sisa temuan yang perlu Anda tinjau: ${r.remaining.join(", ")}.` : "Lolos ceklis otomatis."} Audit mandiri Materi Pintu Masuk menunggu Anda. Tinjau isinya (bahasa, kewajaran contoh, kekonkretan pemantik), ubah, lalu terbitkan.`);
    } catch (e) {
      setError(explainAiError(e));
    }
    setBusy(false);
  }

  return (
    <section aria-label="Susun modul siswa dengan AI" className="mt-6 border-y-4 border-ink py-6">
      <h2 className="font-display text-xl font-semibold">Susun dengan AI (khusus admin)</h2>
      <p className="mt-1 max-w-[70ch] text-moss">Hasil masuk pustaka sebagai draf dan tidak pernah langsung terbit. Anda yang meninjau, mengubah, dan menerbitkan. Satu subunit dibuat untuk setiap tangga, sehingga prosesnya memerlukan sekitar 3 sampai 8 menit; jangan menutup halaman. Batas {DAILY_LIMIT} pembuatan per hari, dibagi bersama pembuat RPM.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block md:col-span-2"><span className="font-medium">Alternatif tangga scaffolding (hanya dari TP yang siap)</span>
          <select className={sel} value={pick} onChange={(e) => setPick(e.target.value)}>
            <option value="">Pilih alternatif</option>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select></label>
        <label className="block"><span className="font-medium">Judul unit (opsional)</span><input className={sel} value={judulUnit} onChange={(e) => setJudulUnit(e.target.value)} maxLength={200} placeholder="Kosongkan agar AI mengusulkan" /></label>
        <label className="block"><span className="font-medium">Format modul</span>
          <select className={sel} value={format} onChange={(e) => setFormat(e.target.value as FormatModul)}>
            {(Object.keys(FORMAT_LABEL) as FormatModul[]).map((k) => <option key={k} value={k}>{FORMAT_LABEL[k]}</option>)}
          </select></label>
        <label className="block md:col-span-2"><span className="font-medium">Elemen PAK (opsional)</span><input className={sel} value={elemenPak} onChange={(e) => setElemenPak(e.target.value)} maxLength={600} placeholder="Kosong berarti tidak ada catatan PAK pada modul" /></label>
        <label className="block md:col-span-2"><span className="font-medium">Arahan tambahan (opsional)</span>
          <textarea className={sel} rows={3} value={arahan} onChange={(e) => setArahan(e.target.value)} maxLength={2000} placeholder="mis. gunakan contoh kantin sekolah; hindari kegiatan yang butuh banyak alat" /></label>
      </div>
      <p className="mt-3 text-sm text-moss">Nilai Islami: {islami ? "aktif" : "nonaktif"} (mengikuti Pengaturan sekolah).</p>
      {error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button onClick={run} disabled={busy || !pick} className="rounded-lg bg-chalk px-5 py-3 font-semibold text-ink hover:brightness-95 disabled:opacity-50">{busy ? "Menyusun, mohon tunggu..." : "Susun dengan AI"}</button>
        {busy && <p role="status" className="text-sm text-moss">Sedang bekerja bagian demi bagian. Jangan menutup halaman ini.</p>}
        {options.length === 0 && <p className="text-sm text-moss">Belum ada tangga scaffolding dari TP berstatus siap di ruang kerja Anda.</p>}
      </div>
    </section>
  );
}
