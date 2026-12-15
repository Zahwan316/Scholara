import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Compass, Home } from 'lucide-react'
import { Toaster } from '@/components/ui/sonner'
import { AppShell } from '@/components/layout/app-shell'
import { PublicLayout } from '@/components/layout/public-layout'
import { RequireAuth } from '@/components/app/require-auth'
import { AuthProvider } from '@/lib/auth'
import { ThemeProvider } from '@/lib/theme'
import { HomePage } from '@/pages/public/home-page'
import { LecturersPage } from '@/pages/public/lecturers-page'
import { LecturerDetailPage } from '@/pages/public/lecturer-detail-page'
import { PublicationsPage } from '@/pages/public/publications-page'
import { TopicsPage } from '@/pages/public/topics-page'
import { NewsDetailPage, NewsPage } from '@/pages/public/news-page'
import { LoginPage } from '@/pages/public/login-page'
import { AdminDashboardPage } from '@/pages/admin/dashboard-page'
import { AdminSyncPage } from '@/pages/admin/sync-page'
import { AdminLecturersPage } from '@/pages/admin/lecturers-page'
import { AdminUsersPage } from '@/pages/admin/users-page'
import { AdminPublicationsPage } from '@/pages/admin/publications-page'
import { AdminResearchesPage } from '@/pages/admin/researches-page'
import { AdminKbkPage } from '@/pages/admin/kbk-page'
import { AdminNewsPage } from '@/pages/admin/news-page'
import { AdminReportsPage } from '@/pages/admin/reports-page'
import { DosenDashboardPage } from '@/pages/dosen/dashboard-page'
import { DosenProfilePage } from '@/pages/dosen/profile-page'
import { DosenPublicationsPage } from '@/pages/dosen/publications-page'
import { DosenResearchesPage } from '@/pages/dosen/researches-page'
import { DosenTopicsPage } from '@/pages/dosen/topics-page'
import { DosenApplicationsPage } from '@/pages/dosen/applications-page'
import { DosenSyncPage } from '@/pages/dosen/sync-page'
import { MahasiswaDashboardPage } from '@/pages/mahasiswa/dashboard-page'
import { MahasiswaTopicsPage } from '@/pages/mahasiswa/topics-page'
import { MahasiswaApplicationsPage } from '@/pages/mahasiswa/applications-page'
import { MahasiswaBookmarksPage } from '@/pages/mahasiswa/bookmarks-page'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
})

function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-xl bg-[#E9F3FC] text-[#00559A]">
        <Compass className="size-7" />
      </span>
      <p className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-[#5C6573] uppercase">
        Kesalahan 404
      </p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#181C21]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-[#414752]">
        Tautan yang Anda buka mungkin sudah dipindahkan atau tidak pernah ada.
      </p>
      <a
        href="/"
        className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-md bg-[#00559A] px-4 text-xs font-medium text-white "
      >
        <Home className="size-3.5" /> Kembali ke Beranda
      </a>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    document.title = 'Scholara — Portal Riset Ilmu Komputer'
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<HomePage />} />
              <Route path="dosen" element={<LecturersPage />} />
              <Route path="dosen/:id" element={<LecturerDetailPage />} />
              <Route path="publikasi" element={<PublicationsPage />} />
              <Route path="topik" element={<TopicsPage />} />
              <Route path="berita" element={<NewsPage />} />
              <Route path="berita/:id" element={<NewsDetailPage />} />
              <Route path="masuk" element={<LoginPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            <Route
              path="admin"
              element={
                <RequireAuth roles={['admin']}>
                  <AppShell />
                </RequireAuth>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="sinkronisasi" element={<AdminSyncPage />} />
              <Route path="dosen" element={<AdminLecturersPage />} />
              <Route path="pengguna" element={<AdminUsersPage />} />
              <Route path="publikasi" element={<AdminPublicationsPage />} />
              <Route path="penelitian" element={<AdminResearchesPage />} />
              <Route path="kbk" element={<AdminKbkPage />} />
              <Route path="berita" element={<AdminNewsPage />} />
              <Route path="laporan" element={<AdminReportsPage />} />
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>

            <Route
              path="dosen-area"
              element={
                <RequireAuth roles={['dosen']}>
                  <AppShell />
                </RequireAuth>
              }
            >
              <Route index element={<DosenDashboardPage />} />
              <Route path="profil" element={<DosenProfilePage />} />
              <Route path="publikasi" element={<DosenPublicationsPage />} />
              <Route path="penelitian" element={<DosenResearchesPage />} />
              <Route path="topik" element={<DosenTopicsPage />} />
              <Route path="pengajuan" element={<DosenApplicationsPage />} />
              <Route path="sinkronisasi" element={<DosenSyncPage />} />
              <Route path="*" element={<Navigate to="/dosen-area" replace />} />
            </Route>

            <Route
              path="mahasiswa-area"
              element={
                <RequireAuth roles={['mahasiswa']}>
                  <AppShell />
                </RequireAuth>
              }
            >
              <Route index element={<MahasiswaDashboardPage />} />
              <Route path="topik" element={<MahasiswaTopicsPage />} />
              <Route path="pengajuan" element={<MahasiswaApplicationsPage />} />
              <Route path="rujukan" element={<MahasiswaBookmarksPage />} />
              <Route path="*" element={<Navigate to="/mahasiswa-area" replace />} />
            </Route>
          </Routes>
          <Toaster richColors position="top-right" />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
