import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../features/auth/AuthContext";
import { saveAiAccess, subscribeAiAccess, subscribeAiUsage, type AiAccessRow, type AiUsageRow } from "../features/ai-access/api";
import { AI_FEATURES, AKSES_FEATURES, FEATURE_LABEL, GRANT_DEFAULTS, GRANT_MAX, LMS_FEATURES, OWNER_LIMITS, periodKeys, type AksesFitur } from "../features/ai-access/policy";
import { explainAiError } from "../features/rpm-ai/client";

const field = "mt-1 block w-full rounded-md border-2 border-mist bg-white px-3 py-2.5 focus:border-ink";
const nf = new Intl.NumberFormat("id-ID");
type Form = { email: string; enabled: boolean; dailyLimit: number; monthlyLimit: number; fitur: AksesFitur[]; catatan: string };
const kosong: Form = { email: "", enabled: true, dailyLimit: GRANT_DEFAULTS.daily, monthlyLimit: GRANT_DEFAULTS.monthly, fitur: [...AKSES_FEATURES], catatan: "" };

/** Halaman admin: siapa boleh memakai AI, fitur apa, dan berapa batasnya. Ide visual: buku daftar hadir, satu baris per akun dengan jatah bulan ini sebagai garis isi. */
export default function AksesAiPage() {
  const { user } = useAuth();
  const month = useMemo(() => periodKeys(new Date()).month, []);
  const [rows, setRows] = useState<AiAccessRow[]>([]);
  const [usage, setUsage] = useState<AiUsageRow[]>([]);
  const [form, setForm] = useState<Form>(kosong);
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => {
    const off = [
      subscribeAiAccess(setRows, () => setError("Daftar akses tidak dapat dibaca. Pastikan aturan Firestore terbaru sudah dipublikasikan.")),
      subscribeAiUsage(month, setUsage, () => setError("Pemakaian tidak dapat dibaca. Pastikan aturan Firestore terbaru sudah dipublikasikan.")),
    ];
    return () => off.forEach((f) => f());
  }, [month]);

  const usageOf = (uid: string) => usage.find((u) => u.uid === uid);
  const own = usageOf(user?.uid ?? "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null); setInfo(null);
    try {
      const r = await saveAiAccess(form);
      setInfo(`Akses ${r.email} disimpan.`);
      setForm(kosong);
    } catch (err) { setError(explainAiError(err)); }
    setBusy(false);
  }

  async function remove(email: string) {
    setBusy(true); setError(null); setInfo(null); setConfirmDel(null);
    try { await saveAiAccess({ email, hapus: true }); setInfo(`Akses ${email} dicabut.`); }
    catch (err) { setError(explainAiError(err)); }
    setBusy(false);
  }

  const edit = (r: AiAccessRow) => { setForm({ email: r.email, enabled: r.enabled, dailyLimit: r.dailyLimit, monthlyLimit: r.monthlyLimit, fitur: r.fitur, catatan: r.catatan }); setInfo(null); setError(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const toggleFeature = (f: AksesFitur) => setForm((s) => ({ ...s, fitur: s.fitur.includes(f) ? s.fitur.filter((x) => x !== f) : [...s.fitur, f] }));

  return (
    <div className="pb-28 lg:pb-10">
      <PageHeader title="Akses premium" description="Tentukan siapa yang boleh memakai fitur Premium (penyusun dokumen AI, tugas, dan kuis), fitur apa saja, dan berapa jatah AI-nya. Batas ditegakkan di server." />
      <div aria-live="polite">
        {error && <p role="alert" className="mt-4 text-sm font-medium text-red-800">{error}</p>}
        {info && <p role="status" className="mt-4 text-sm font-medium text-moss">{info}</p>}
      </div>

      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_26rem] 2xl:grid-cols-[minmax(0,1fr)_30rem]">
        <section aria-label="Daftar akses">
          <div className="border-b-2 border-ink py-3">
            <p className="font-display text-lg font-semibold">Pemilik (Anda)</p>
            <p className="text-moss">Selalu diizinkan, tanpa perlu diatur. Jatah {OWNER_LIMITS.daily} per hari dan {OWNER_LIMITS.monthly} per bulan.</p>
            <p className="mt-1 text-sm">Bulan {month}: <strong>{own?.count ?? 0}</strong> pembuatan, {nf.format((own?.tokensIn ?? 0) + (own?.tokensOut ?? 0))} token.</p>
          </div>

          {rows.length === 0 ? (
            <div className="garis-buku py-10">
              <p className="max-w-[60ch] text-lg">Belum ada akun lain yang diberi akses. Sampai ada, hanya pemilik yang dapat memakai AI.</p>
            </div>
          ) : (
            <ul>
              {rows.map((r) => {
                const u = usageOf(r.uid);
                const used = u?.count ?? 0;
                const pct = Math.min(100, Math.round((used / Math.max(1, r.monthlyLimit)) * 100));
                return (
                  <li key={r.uid} className="border-b border-mist py-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="break-all font-semibold">{r.email} {!r.enabled && <span className="ml-2 rounded bg-mist px-2 py-0.5 text-sm font-medium text-moss">dinonaktifkan</span>}</p>
                        {r.nama && <p className="text-sm text-moss">{r.nama}</p>}
                        <p className="mt-1 text-sm">{r.fitur.map((f) => FEATURE_LABEL[f]).join(", ")}; {r.dailyLimit} per hari, {r.monthlyLimit} per bulan</p>
                        {r.catatan && <p className="mt-1 text-sm text-moss">{r.catatan}</p>}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => edit(r)} disabled={busy} className="rounded-md border-2 border-ink px-3 py-1.5 text-sm font-medium hover:bg-mist disabled:opacity-50">Ubah</button>
                        {confirmDel === r.uid ? (
                          <>
                            <button onClick={() => remove(r.email)} disabled={busy} className="rounded-md bg-ink px-3 py-1.5 text-sm font-semibold text-paper disabled:opacity-50">Ya, cabut</button>
                            <button onClick={() => setConfirmDel(null)} className="rounded-md px-3 py-1.5 text-sm font-medium hover:bg-mist">Batal</button>
                          </>
                        ) : (
                          <button onClick={() => setConfirmDel(r.uid)} disabled={busy} className="rounded-md px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-mist disabled:opacity-50">Cabut</button>
                        )}
                      </div>
                    </div>
                    <div className="mt-3" role="img" aria-label={`Terpakai ${used} dari ${r.monthlyLimit} bulan ini`}>
                      <div className="h-2 w-full max-w-md bg-mist"><div className="h-2 bg-moss" style={{ width: `${pct}%` }} /></div>
                      <p className="mt-1 text-sm text-moss">Bulan {month}: {used} dari {r.monthlyLimit}; {nf.format((u?.tokensIn ?? 0) + (u?.tokensOut ?? 0))} token</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-6 max-w-[65ch] text-sm text-moss">Akun non-admin yang diberi akses tercatat di sini. Penyusun AI baru dapat dipakai mereka setelah penyimpanan ke ruang kerja pribadi dibuka; tugas dan kuis dibuka saat fiturnya selesai dibangun.</p>
        </section>

        <form onSubmit={submit} aria-label="Beri atau ubah akses" className="h-fit border-t-4 border-ink pt-5 xl:border-l-4 xl:border-t-0 xl:pl-6 xl:pt-0">
          <h2 className="font-display text-xl font-semibold">Beri atau ubah akses</h2>
          <label className="mt-4 block"><span className="font-medium">Surel Google akun</span>
            <input className={field} type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nama@gmail.com" autoComplete="off" />
            <span className="mt-1 block text-sm text-moss">Akun harus pernah masuk ke Kelasku. Surel yang sudah terdaftar akan diubah.</span></label>
          <fieldset className="mt-4"><legend className="font-medium">Fitur yang boleh dipakai</legend>
            {[["Penyusun dokumen AI", AI_FEATURES], ["LMS untuk guru", LMS_FEATURES]].map(([judul, daftar]) => (
              <div key={judul as string} className="mt-2">
                <p className="text-sm text-moss">{judul as string}</p>
                <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                  {(daftar as readonly AksesFitur[]).map((f) => <label key={f} className="flex items-center gap-2"><input type="checkbox" checked={form.fitur.includes(f)} onChange={() => toggleFeature(f)} />{FEATURE_LABEL[f]}</label>)}
                </div>
              </div>
            ))}
          </fieldset>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <label className="block"><span className="font-medium">AI per hari</span><input className={field} type="number" min={1} max={GRANT_MAX.daily} required value={form.dailyLimit} onChange={(e) => setForm({ ...form, dailyLimit: Number(e.target.value) })} /></label>
            <label className="block"><span className="font-medium">AI per bulan</span><input className={field} type="number" min={1} max={GRANT_MAX.monthly} required value={form.monthlyLimit} onChange={(e) => setForm({ ...form, monthlyLimit: Number(e.target.value) })} /></label>
          </div>
          <p className="mt-1 text-sm text-moss">Batas hanya untuk penyusun AI: satu hitungan = satu kali menyusun dokumen (termasuk yang gagal di tengah jalan). Tugas dan kuis tidak memakai batas ini.</p>
          <label className="mt-4 block"><span className="font-medium">Catatan (opsional)</span><input className={field} maxLength={300} value={form.catatan} onChange={(e) => setForm({ ...form, catatan: e.target.value })} placeholder="mis. paket premium sampai Juni" /></label>
          <label className="mt-4 flex items-center gap-2"><input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} />Akses aktif</label>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" disabled={busy} className="rounded-lg bg-chalk px-5 py-3 font-semibold text-ink hover:brightness-95 disabled:opacity-50">{busy ? "Menyimpan..." : "Simpan akses"}</button>
            <button type="button" onClick={() => setForm(kosong)} disabled={busy} className="rounded-lg px-4 py-3 font-medium hover:bg-mist disabled:opacity-50">Kosongkan</button>
          </div>
        </form>
      </div>
    </div>
  );
}
