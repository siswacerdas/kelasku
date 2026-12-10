import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { isActive, mobileTabs, visibleGroups } from "../app/nav";
import { JejakProvider } from "../features/beranda/useJejakCounts";
import Ikon, { type IkonKey } from "./Ikon";
import Logo from "./Logo";
import PaletPerintah from "./PaletPerintah";
import { padX } from "./tata";

const IKON_TAB: Record<string, IkonKey> = { "/app": "beranda", "/app/kelas": "kelas", "/app/perencanaan/rpm": "rpm", "/app/asesmen": "bank-soal", "/app/nilai": "nilai" };

/**
 * Kerangka semua halaman /app/*, bergaya jendela macOS.
 * - PC (>= lg): jendela membulat di atas "meja", tinggi penuh layar; sidebar terang di kiri; isi bergulir di dalam jendela
 *   dengan toolbar (PageHeader) lengket di atas. Saat cetak, jendela dilepas dan isi mengalir biasa.
 * - HP (< lg): bar atas, isi bergulir seperti biasa, menu bawah berikon.
 */
export default function AppShell() {
  const { user, error, logout, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const nama = user?.displayName ?? user?.email ?? "";
  const [palet, setPalet] = useState(false);
  const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  // Ctrl+K atau Cmd+K membuka palet perintah dari halaman mana pun.
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalet((v) => !v); } };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, []);

  // Pindah halaman: isi kembali ke atas (isi bergulir di dalam jendela, bukan di dokumen).
  useEffect(() => {
    document.getElementById("isi-utama")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="tema-meja min-h-dvh bg-meja print:bg-white lg:p-3 print:lg:p-0">
      <div className="min-h-dvh bg-white print:block lg:grid lg:h-[calc(100dvh-1.5rem)] lg:min-h-0 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:overflow-hidden lg:rounded-xl lg:border lg:border-garis-kuat lg:shadow-[0_1px_2px_rgb(20_48_43/0.06),0_18px_48px_rgb(20_48_43/0.12)] 2xl:grid-cols-[17rem_minmax(0,1fr)] print:h-auto print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
        {/* Sidebar PC */}
        <aside className="hidden min-h-0 flex-col border-r border-garis bg-sisi px-3 pb-3 pt-5 print:hidden lg:flex">
          <Link to="/app" aria-label="Kelasku, ke beranda" className="px-2.5 text-[1.35rem]"><Logo tone="gelap" /></Link>
          <button onClick={() => setPalet(true)} className="mt-4 flex w-full items-center gap-2 rounded-lg border border-garis-kuat bg-white px-2.5 py-1.5 text-sm text-moss shadow-sm hover:bg-mist">
            <Search aria-hidden="true" className="h-4 w-4" />
            <span className="flex-1 text-left">Cari halaman</span>
            <kbd className="rounded border border-garis-kuat bg-sisi px-1.5 text-[0.7rem] font-medium">{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <nav aria-label="Menu utama" className="mt-4 min-h-0 flex-1 space-y-4 overflow-y-auto pr-0.5 [scrollbar-width:thin]">
            {visibleGroups(isAdmin).map((g, gi) => (
              <div key={gi}>
                {g.title && (g.to
                  ? <Link to={g.to} aria-current={pathname === g.to ? "page" : undefined} className={`mb-1 block px-2.5 text-[0.6875rem] font-semibold uppercase tracking-wider hover:text-ink ${pathname === g.to ? "text-aksen" : "text-moss"}`}>{g.title}</Link>
                  : <p className="mb-1 px-2.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-moss">{g.title}</p>)}
                {/* Grup berurutan (rantai): jahitan tipis di sisi kiri, karena urutannya memang urutan kerja. */}
                <ul className={`space-y-0.5 ${g.rantai ? "relative before:absolute before:bottom-2 before:left-[0.35rem] before:top-2 before:border-l-2 before:border-dashed before:border-ink/20" : ""}`}>
                  {g.items.map((item) => {
                    const active = isActive(pathname, item);
                    return (
                      <li key={item.to} className="relative">
                        <Link
                          to={item.to}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-2.5 rounded-lg py-1.5 text-[0.9rem] transition-colors ${g.rantai ? "ml-3 pl-2 pr-2" : "px-2.5"} ${active ? "bg-aksen font-semibold text-white" : "text-ink/85 hover:bg-black/5"}`}
                        >
                          {item.ikon && <Ikon nama={item.ikon} className={active ? "text-white" : "text-moss"} />}
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {item.premium && <span className={`lencana ${active ? "bg-white/25 text-white" : "lencana-kuning"} !text-[0.65rem]`}>Premium</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-2 flex items-center gap-2.5 border-t border-garis px-1.5 pt-3 text-sm">
            <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-aksen text-[0.8rem] font-bold text-white">{(nama[0] ?? "?").toUpperCase()}</span>
            <div className="min-w-0">
              <p className="truncate font-medium leading-tight">{nama}</p>
              <button onClick={logout} className="text-xs font-medium text-aksen-tua hover:underline">Keluar</button>
            </div>
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-col">
          {/* Bar atas HP */}
          <header className="flex items-center justify-between border-b border-garis bg-white px-4 py-2.5 print:hidden lg:hidden">
            <Link to="/app" aria-label="Kelasku, ke beranda" className="text-xl"><Logo tone="gelap" /></Link>
            <button onClick={() => setPalet(true)} aria-label="Cari halaman" className="btn btn-sekunder btn-kecil ml-auto mr-2"><Search aria-hidden="true" className="h-4 w-4" /></button>
            {/* key={pathname}: menu menutup sendiri saat pindah halaman */}
            <details key={pathname} className="relative">
              <summary className="btn btn-sekunder btn-kecil list-none">Akun</summary>
              <div className="kartu absolute right-0 z-30 mt-2 w-56 p-1.5 shadow-lg">
                <p className="truncate px-3 py-2 text-sm text-moss">{nama}</p>
                <Link to="/app/dokumen" className="block rounded-md px-3 py-2 hover:bg-mist">Dokumen</Link>
                <Link to="/app/pengaturan" className="block rounded-md px-3 py-2 hover:bg-mist">Pengaturan</Link>
                {isAdmin && <Link to="/app/akses-ai" className="block rounded-md px-3 py-2 hover:bg-mist">Akses premium</Link>}
                <button onClick={logout} className="block w-full rounded-md px-3 py-2 text-left font-medium hover:bg-mist">Keluar</button>
              </div>
            </details>
          </header>

          <main id="isi-utama" className={`min-h-0 flex-1 ${padX} pb-28 print:overflow-visible print:p-0 lg:overflow-y-auto lg:pb-12`}>
            <div className="mx-auto w-full max-w-[110rem]">
              {error && (
                <p role="alert" className="mt-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>
              )}
              <JejakProvider ws={user?.uid ?? ""}><Outlet /></JejakProvider>
            </div>
          </main>
        </div>

        {/* Menu bawah HP */}
        <nav aria-label="Menu utama" className="fixed inset-x-0 bottom-0 z-20 border-t border-garis bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur print:hidden lg:hidden">
          <ul className="grid grid-cols-5">
            {mobileTabs.map((item) => {
              const active = isActive(pathname, item);
              return (
                <li key={item.to}>
                  <Link to={item.to} aria-current={active ? "page" : undefined} className={`flex flex-col items-center gap-0.5 px-1 pb-2 pt-2.5 text-[0.7rem] ${active ? "font-semibold text-aksen" : "text-moss"}`}>
                    {IKON_TAB[item.to] && <Ikon nama={IKON_TAB[item.to]} className="h-[1.2rem] w-[1.2rem]" />}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <PaletPerintah terbuka={palet} onTutup={() => setPalet(false)} isAdmin={isAdmin} />
    </div>
  );
}
