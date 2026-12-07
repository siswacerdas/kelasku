import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/AuthContext";
import { isActive, mobileTabs, visibleGroups } from "../app/nav";
import { JejakProvider } from "../features/beranda/useJejakCounts";
import Logo from "./Logo";

/**
 * Kerangka semua halaman /app/*.
 * - PC (>= lg): sidebar tetap + area isi yang MENGISI sisa lebar (tidak ditengahkan sempit).
 * - HP (< lg): bar atas + menu bawah; area isi diberi ruang agar tidak tertutup menu bawah.
 */
export default function AppShell() {
  const { user, error, logout, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const nama = user?.displayName ?? user?.email ?? "";

  return (
    <div className="min-h-dvh print:block lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] 2xl:grid-cols-[18rem_minmax(0,1fr)]">
      {/* Sidebar PC. Rapat agar seluruh menu (termasuk Admin) muat di tinggi 700px; bila tetap kurang, hanya daftar menu yang bergulir. */}
      <aside className="sticky top-0 hidden h-dvh flex-col self-start bg-ink px-5 py-6 text-paper print:hidden lg:flex">
        <Link to="/app" aria-label="Kelasku, ke beranda" className="text-2xl"><Logo /></Link>
        <nav aria-label="Menu utama" className="mt-5 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 [scrollbar-width:thin]">
          {visibleGroups(isAdmin).map((g, gi) => (
            <div key={gi}>
              {g.title && (g.to
                ? <Link to={g.to} aria-current={pathname === g.to ? "page" : undefined} className={`mb-1 block rounded px-3 text-sm hover:text-paper ${pathname === g.to ? "font-semibold text-chalk" : "text-mist/70"}`}>{g.title}</Link>
                : <p className="mb-1 px-3 text-sm text-mist/70">{g.title}</p>)}
              {/* Grup berurutan (rantai) diberi garis jahitan: urutannya memang urutan kerja. */}
              <ul className={g.rantai ? "ml-[1.15rem] space-y-0.5 border-l-2 border-dashed border-white/25" : "space-y-0.5"}>
                {g.items.map((item) => {
                  const active = isActive(pathname, item);
                  return (
                    <li key={item.to} className="relative">
                      {g.rantai && <span aria-hidden="true" className={`absolute -left-[0.4rem] top-1/2 h-[0.65rem] w-[0.65rem] -translate-y-1/2 rounded-full border-2 ${active ? "border-chalk bg-chalk" : "border-white/40 bg-ink"}`} />}
                      <Link
                        to={item.to}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-md border-l-4 py-1 transition-colors ${g.rantai ? "ml-2.5 pl-2 pr-1.5 text-[0.95rem]" : "px-3"} ${
                          active ? "border-chalk bg-white/10 font-semibold" : "border-transparent text-mist hover:bg-white/5"
                        }`}
                      >
                        {item.label}
                        {item.premium && <span className="ml-2 rounded bg-chalk/20 px-1.5 py-0.5 align-middle text-[0.65rem] font-semibold text-chalk">Premium</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-3 flex items-center gap-3 border-t border-white/15 pt-4 text-sm">
          <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-chalk font-display font-extrabold text-ink">{(nama[0] ?? "?").toUpperCase()}</span>
          <div className="min-w-0">
            <p className="truncate text-mist">{nama}</p>
            <button onClick={logout} className="font-medium text-chalk hover:underline">Keluar</button>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        {/* Bar atas HP */}
        <header className="flex items-center justify-between bg-ink px-4 py-3 text-paper print:hidden lg:hidden">
          <Link to="/app" aria-label="Kelasku, ke beranda" className="text-xl"><Logo /></Link>
          {/* key={pathname}: menu menutup sendiri saat pindah halaman */}
          <details key={pathname} className="relative">
            <summary className="cursor-pointer list-none rounded-md px-3 py-1.5 text-sm font-medium hover:bg-white/10">
              Akun
            </summary>
            <div className="absolute right-0 z-30 mt-2 w-56 rounded-md bg-paper p-2 text-ink shadow-lg">
              <p className="truncate px-3 py-2 text-sm text-moss">{nama}</p>
              <Link to="/app/dokumen" className="block rounded px-3 py-2 hover:bg-mist">Dokumen</Link>
              <Link to="/app/pengaturan" className="block rounded px-3 py-2 hover:bg-mist">Pengaturan</Link>
              {isAdmin && <Link to="/app/akses-ai" className="block rounded px-3 py-2 hover:bg-mist">Akses premium</Link>}
              <button onClick={logout} className="block w-full rounded px-3 py-2 text-left font-medium hover:bg-mist">
                Keluar
              </button>
            </div>
          </details>
        </header>

        <main className="px-4 pb-28 pt-6 print:p-0 sm:px-8 lg:pb-12 lg:pt-10 xl:px-12 2xl:px-16">
          <div className="mx-auto w-full max-w-[110rem]">
            {error && (
              <p role="alert" className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </p>
            )}
            <JejakProvider ws={user?.uid ?? ""}><Outlet /></JejakProvider>
          </div>
        </main>
      </div>

      {/* Menu bawah HP */}
      <nav
        aria-label="Menu utama"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-mist bg-paper pb-[env(safe-area-inset-bottom)] print:hidden lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {mobileTabs.map((item) => {
            const active = isActive(pathname, item);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`block border-t-4 px-1 py-3 text-center text-xs ${
                    active ? "border-chalk font-bold text-ink" : "border-transparent text-moss"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
