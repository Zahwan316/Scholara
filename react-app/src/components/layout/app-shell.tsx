import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  BookMarked,
  BookOpen,
  ClipboardList,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  LogOut,
  Menu,
  Network,
  Newspaper,
  RefreshCw,
  Search,
  Settings,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { api } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { firstName, initials, roleLabels } from '@/lib/format'
import { cn } from '@/lib/utils'
import type { Role } from '@/lib/types'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const navByRole: Record<Role, { primary: NavItem[]; secondary?: NavItem[]; cta?: NavItem }> = {
  admin: {
    primary: [
      { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/admin/sinkronisasi', label: 'Sinkronisasi SINTA & Scholar', icon: RefreshCw },
      { to: '/admin/dosen', label: 'Data Dosen', icon: Users },
      { to: '/admin/pengguna', label: 'Pengguna', icon: BookMarked },
      { to: '/admin/publikasi', label: 'Publikasi Ilmiah', icon: BookOpen },
      { to: '/admin/penelitian', label: 'Penelitian & Abdimas', icon: LibraryBig },
      { to: '/admin/kbk', label: 'Kelompok Bidang Keahlian', icon: Network },
      { to: '/admin/berita', label: 'Berita Riset', icon: Newspaper },
      { to: '/admin/laporan', label: 'Laporan Akreditasi', icon: FileText },
    ],
  },
  dosen: {
    primary: [
      { to: '/dosen-area', label: 'Beranda', icon: LayoutDashboard, end: true },
      { to: '/dosen-area/profil', label: 'Profil & ID Akademik', icon: Settings },
      { to: '/dosen-area/publikasi', label: 'Publikasi Saya', icon: BookOpen },
      { to: '/dosen-area/penelitian', label: 'Penelitian & Abdimas', icon: LibraryBig },
      { to: '/dosen-area/topik', label: 'Topik Skripsi', icon: GraduationCap },
      { to: '/dosen-area/pengajuan', label: 'Pengajuan Mahasiswa', icon: ClipboardList },
      { to: '/dosen-area/sinkronisasi', label: 'Riwayat Sinkronisasi', icon: RefreshCw },
    ],
  },
  mahasiswa: {
    primary: [
      { to: '/mahasiswa-area', label: 'Beranda', icon: LayoutDashboard, end: true },
      { to: '/mahasiswa-area/topik', label: 'Katalog Topik Skripsi', icon: GraduationCap },
      { to: '/dosen', label: 'Direktori Dosen', icon: Users },
      { to: '/mahasiswa-area/rujukan', label: 'Dosen Rujukan', icon: BookMarked },
      { to: '/mahasiswa-area/pengajuan', label: 'Status Pengajuan', icon: ClipboardList },
    ],
    cta: { to: '/mahasiswa-area/topik', label: 'Cari Topik', icon: Search },
  },
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth()
  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const nav = user ? navByRole[user.role] : null
  const isDosen = user?.role === 'dosen'

  if (!user || !nav) return null

  const displayName = isDosen && user.lecturer ? user.lecturer.display_name : user.name
  const secondaryLabel = user.role === 'mahasiswa' ? `NIM ${user.nim ?? '-'}` : roleLabels[user.role]

  return (
    <div className="flex h-full flex-col">
      <div className="px-1 pb-5">
        <Link to="/" className="flex items-center gap-3" onClick={onNavigate}>
          <span className="flex size-10 items-center justify-center rounded-[12px] bg-[#00559A] text-white">
            <GraduationCap className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-[15px] font-extrabold tracking-tight text-[#181C21]">
              cs.upi.edu
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.08em] text-[#5C6573] uppercase">
              {roleLabels[user.role]}
            </span>
          </span>
        </Link>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-xl border border-[#DDE2EB] bg-[#F8F9FF] p-3 text-left transition-colors hover:bg-[#F2F3FB]"
          >
            <Avatar className="size-9 shrink-0 bg-[#00559A]">
              <AvatarFallback className="bg-[#00559A] text-xs font-semibold text-white">
                {initials(displayName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-[#181C21]">{displayName}</p>
              <p className="truncate text-[11px] text-[#5C6573]">{secondaryLabel}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#E8F7F0] px-2 py-0.5 text-[10px] font-semibold text-[#15803D]">
              <span className="size-1.5 rounded-full bg-[#15803D]" /> Aktif
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel className="text-xs">{user.email}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/" onClick={onNavigate}>
              <Search className="size-3.5" /> Lihat halaman publik
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => void logout()}>
            <LogOut className="size-3.5" /> Keluar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <nav className="mt-5 flex-1 space-y-1 overflow-y-auto pr-1 pb-4 scrollbar-soft">
        <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">
          Menu Utama
        </p>
        {nav.primary.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-full px-3 py-2.5 text-[13px] font-medium transition-colors',
                isActive
                  ? 'bg-[#E9F3FC] font-semibold text-[#00559A]'
                  : 'text-[#414752] hover:bg-[#F2F3FB] hover:text-[#181C21]',
              )
            }
          >
            <item.icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}

        {kbks?.data?.length ? (
          <>
            <div className="flex items-center justify-between px-3 pt-5 pb-1.5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">
                Kelompok Keahlian
              </p>
              <span className="text-[10px] font-semibold text-[#5C6573]">{kbks.data.length}</span>
            </div>
            <div className="space-y-0.5">
              {kbks.data.map((kbk) => (
                <Link
                  key={kbk.id}
                  to={`/dosen?kbk=${kbk.id}`}
                  onClick={onNavigate}
                  className="flex items-center gap-2.5 rounded-full px-3 py-2 text-[12px] font-medium text-[#414752] hover:bg-[#F2F3FB] hover:text-[#181C21]"
                >
                  <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: kbk.color_tag }} />
                  <span className="truncate">{kbk.name}</span>
                  <span className="ml-auto font-mono text-[10px] text-[#7A8594]">{kbk.lecturers_count ?? 0}</span>
                </Link>
              ))}
            </div>
          </>
        ) : null}
      </nav>

      {user.role === 'admin' || isDosen ? (
        <div className="rounded-xl border border-[#DDE2EB] bg-[#E9F3FC] p-4">
          <p className="font-[family-name:var(--font-display)] text-[13px] font-bold text-[#181C21]">Sinkronisasi SINTA</p>
          <p className="mt-1 text-[11px] leading-5 text-[#414752]">
            Tarik publikasi dan metrik terbaru dari SINTA dan Google Scholar.
          </p>
          <Link
            to={user.role === 'admin' ? '/admin/sinkronisasi' : '/dosen-area/sinkronisasi'}
            onClick={onNavigate}
            className="mt-3 inline-flex h-8 items-center gap-2 rounded-full bg-[#00559A] px-3.5 text-[11px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <RefreshCw className="size-3.5" /> Kelola Sinkronisasi
          </Link>
        </div>
      ) : nav.cta ? (
        <Link
          to={nav.cta.to}
          onClick={onNavigate}
          className="flex items-center justify-center gap-2 rounded-full bg-[#00559A] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
        >
          <nav.cta.icon className="size-4" /> {nav.cta.label}
        </Link>
      ) : null}
    </div>
  )
}

export function AppShell() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const location = useLocation()

  const nav = user ? navByRole[user.role] : null
  const current =
    nav?.primary.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to),
    ) ?? nav?.primary[0]

  return (
    <div className="min-h-screen bg-[#F8F9FF]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-[#DDE2EB] bg-white px-4 py-5 lg:flex lg:flex-col">
        <SidebarBody />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[280px] bg-white p-4">
          <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
          <SidebarBody onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="lg:pl-[260px]">
        <div className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-[#DDE2EB] bg-gradient-to-r from-[#E6F5FF] to-[#F8F9FF]/95 px-4 backdrop-blur-md sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/60 bg-white text-[#414752] lg:hidden"
            aria-label="Buka menu"
          >
            <Menu className="size-4" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-[family-name:var(--font-display)] text-[15px] font-bold tracking-tight text-[#181C21]">
              {current?.label ?? 'Dashboard'}
            </p>
            <p className="hidden text-[11px] text-[#5C6573] sm:block">Portal akademik Departemen Pendidikan Ilmu Komputer FPMIPA UPI</p>
          </div>
          <Link
            to="/"
            className="hidden items-center gap-2 rounded-full border border-[#C1C7D4]/60 bg-white px-3 py-2 text-[12px] font-medium text-[#414752] hover:bg-[#F2F3FB] sm:inline-flex"
          >
            <Search className="size-3.5" /> Halaman publik
          </Link>
        </div>

        <main className="min-w-0 p-4 sm:p-6">
          <div className="mx-auto max-w-[1400px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}


export function DashboardGreeting() {
  const { user } = useAuth()
  if (!user) return null
  const name = user.role === 'dosen' && user.lecturer ? user.lecturer.display_name : user.name
  return (
    <div className="mb-6">
      <p className="text-[12px] font-semibold tracking-[0.12em] text-[#5C6573] uppercase">Portal Akademik</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-[28px] font-extrabold tracking-tight text-[#181C21] sm:text-[36px]">
        Selamat datang, {firstName(name)}.
      </h1>
      <p className="mt-2 text-[14px] text-[#414752]">Kelola data akademik, publikasi, dan aktivitas riset dari satu tempat.</p>
    </div>
  )
}
