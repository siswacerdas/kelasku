import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./features/auth/AuthContext";
import AppShell from "./components/AppShell";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import KelasPage from "./pages/KelasPage";
import CpPage from "./pages/CpPage";
import TujuanPage from "./pages/TujuanPage";
import AlurPage from "./pages/AlurPage";
import TanggaPage from "./pages/TanggaPage";
import RpmPage from "./pages/RpmPage";
import ModulPage from "./pages/ModulPage";
import PengaturanPage from "./pages/PengaturanPage";
import AksesAiPage from "./pages/AksesAiPage";
import AsesmenPage from "./pages/AsesmenPage";
import LandingPage from "./pages/LandingPage";

function RequireAuth({ children }: { children: React.ReactElement }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-10 text-moss">Memuat…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

/** Halaman khusus admin: bukan admin dialihkan. Hanya tampilan; data dilindungi rules dan fungsi. */
function AdminOnly({ children }: { children: React.ReactElement }) {
  const { isAdmin } = useAuth();
  return isAdmin ? children : <Navigate to="/app" replace />;
}

const ph = (title: string, description: string, akanBerisi: string[]) => (
  <PlaceholderPage title={title} description={description} akanBerisi={akanBerisi} />
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/app" element={<RequireAuth><AppShell /></RequireAuth>}>
            <Route index element={<DashboardPage />} />
            <Route path="kelas" element={<KelasPage />} />
            <Route path="perencanaan/cp" element={<CpPage />} />
            <Route path="perencanaan/tujuan" element={<TujuanPage />} />
            <Route path="perencanaan/alur" element={<AlurPage />} />
            <Route path="perencanaan/tangga" element={<TanggaPage />} />
            <Route path="perencanaan/rpm" element={<RpmPage />} />
            <Route path="perencanaan/rencana" element={<Navigate to="/app/perencanaan/rpm" replace />} />
            <Route path="perencanaan/modul" element={<ModulPage />} />
            <Route path="asesmen" element={<AsesmenPage />} />
            <Route path="asesmen/bank-soal" element={<AsesmenPage kunci="bank-soal" />} />
            <Route path="asesmen/lembar-kerja" element={<AsesmenPage kunci="lembar-kerja" />} />
            <Route path="asesmen/tugas" element={<AsesmenPage kunci="tugas" />} />
            <Route path="asesmen/kuis" element={<AsesmenPage kunci="kuis" />} />
            <Route path="nilai" element={ph("Nilai", "Input dan rekap nilai siswa.", ["Input nilai per asesmen", "Rekap per tujuan pembelajaran"])} />
            <Route path="dokumen" element={ph("Dokumen", "Semua dokumen yang pernah dibuat.", ["Daftar dokumen dan statusnya", "Unduh ulang hasil ekspor"])} />
            <Route path="pengaturan" element={<PengaturanPage />} />
            <Route path="akses-ai" element={<AdminOnly><AksesAiPage /></AdminOnly>} />
          </Route>
          <Route path="*" element={<Navigate to="/app" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
