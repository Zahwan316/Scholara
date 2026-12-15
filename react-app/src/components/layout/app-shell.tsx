import { useState, type ReactNode } from 'react'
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
import { ThemeSwitcher } from '@/components/app/theme-switcher'
import { api } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { firstName, roleLabels } from '@/lib/format'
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
      { to: '/admin/sinkronisasi', label: 'Sync SINTA & Scholar', icon: RefreshCw },
      { to: '/admin/dosen', label: 'Data Dosen', icon: Users },
      { to: '/admin/pengguna', label: 'Pengguna', icon: BookMarked },
      { to: '/admin/publikasi', label: 'Publikasi Ilmiah', icon: BookOpen },
      { to: '/admin/penelitian', label: 'Penelitian & Abdimas', icon: LibraryBig },
      { to: '/admin/kbk', label: 'KBK', icon: Network },
      { to: '/admin/berita', label: 'Berita & Pengumuman', icon: Newspaper },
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
      { to: '/mahasiswa-area/rujukan', label: 'Dosen Tersimpan', icon: BookMarked },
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
  const secondaryLabel =
    user.role === 'mahasiswa' ? `NIM ${user.nim ?? '-'}` : roleLabels[user.role]

  return (
    <div className="flex h-full flex-col">
      <div className="pb-4">
        <Link
          to="/"
          onClick={onNavigate}
          data-ui="sidebar-brand"
          className="flex items-center gap-2.5 rounded-[6px] border-2 border-[#111111] bg-[#FACC15] px-3 py-2 shadow-[3px_3px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111]"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#111111] bg-white text-[#111111]">
            <GraduationCap className="size-4" strokeWidth={2.5} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-[family-name:var(--font-display)] text-[14px] font-extrabold tracking-tight text-[#111111]">
              Scholara
            </span>
            <span className="block truncate font-[family-name:var(--font-mono)] text-[9.5px] font-bold text-[#111111] uppercase">
              {roleLabels[user.role]}
            </span>
          </span>
        </Link>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            data-ui="sidebar-profile"
            className="flex w-full items-center gap-2.5 rounded-[6px] border-2 border-[#111111] bg-[#FFFDF5] p-2.5 text-left shadow-[3px_3px_0px_#111111] transition-all hover:bg-[#FACC15]/20"
          >
            <Avatar className="size-9 shrink-0 rounded-[4px] border-2 border-[#111111] bg-[#38BDF8]">
              <AvatarFallback className="rounded-[4px] bg-[#38BDF8] p-0">
                <img src="/user.svg" alt="" width={96} height={96} className="size-full object-cover" />
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-bold text-[#111111]">{displayName}</p>
              <p className="truncate font-[family-name:var(--font-mono)] text-[10px] font-medium text-[#4B5563]">
                {secondaryLabel}
              </p>
            </div>
            <span className="rounded-[4px] border-2 border-[#111111] bg-[#4ADE80] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-bold text-[#111111]">
              AKTIF
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56 border-2 border-[#111111] bg-white shadow-[4px_4px_0px_#111111]">
          <DropdownMenuLabel className="font-[family-name:var(--font-mono)] text-xs">{user.email}</DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-[#111111]" />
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

      <nav className="mt-5 flex-1 space-y-1.5 overflow-y-auto pr-1 pb-4 scrollbar-soft">
        <p className="px-2 pb-1 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.12em] text-[#4B5563] uppercase">
          Menu Utama
        </p>
        {nav.primary.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            data-ui="sidebar-nav-link"
            className={({ isActive }) =>
              cn(
                'flex min-h-[40px] items-center gap-2.5 rounded-[4px] border-2 px-3 py-1.5 text-[12.5px] font-bold transition-all duration-150',
                isActive
                  ? user.role === 'admin'
                    ? 'border-[#111111] bg-[#38BDF8] text-[#111111] shadow-[3px_3px_0px_#111111]'
                    : 'border-[#111111] bg-[#FACC15] text-[#111111] shadow-[3px_3px_0px_#111111]'
                  : 'border-transparent text-[#4B5563] hover:border-[#111111] hover:bg-[#FFFDF5] hover:text-[#111111]',
              )
            }
          >
            <item.icon className="size-4 shrink-0" strokeWidth={2.4} />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}

        {kbks?.data?.length ? (
          <>
            <div className="flex items-center justify-between px-2 pt-4 pb-1">
              <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.12em] text-[#4B5563] uppercase">
                KBK
              </p>
              <span className="rounded-[4px] border border-[#111111] bg-[#C084FC] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-bold text-[#111111]">
                {kbks.data.length}
              </span>
            </div>
            <div className="space-y-0.5">
              {kbks.data.map((kbk) => (
                <Link
                  key={kbk.id}
                  to={`/dosen?kbk=${kbk.id}`}
                  onClick={onNavigate}
                  className="flex items-center gap-2 rounded-[4px] border border-transparent px-2.5 py-1.5 text-[12px] font-semibold text-[#4B5563] hover:border-[#111111] hover:bg-[#FFFDF5] hover:text-[#111111]"
                >
                  <span className="truncate">{kbk.name}</span>
                  <span className="ml-auto font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#111111]">
                    {kbk.lecturers_count ?? 0}
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : null}
      </nav>

      {user.role === 'admin' ? (
        <div data-ui="sidebar-sync-box" className="rounded-[6px] border-2 border-[#111111] bg-[#111111] p-3.5 text-white shadow-[4px_4px_0px_#FACC15]">
          <p className="font-[family-name:var(--font-display)] text-[12px] font-extrabold tracking-wide text-[#FACC15] uppercase">
            AUTO-SYNC SINTA
          </p>
          <p className="mt-1 text-[11px] leading-4 text-neutral-300">
            Sinkronkan publikasi & metrik terbaru SINTA dan Scholar.
          </p>
          <Link
            to="/admin/sinkronisasi"
            onClick={onNavigate}
            className="mt-2.5 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-3 text-[11px] font-extrabold text-[#111111] uppercase hover:bg-[#fde047]"
          >
            <RefreshCw className="size-3.5" strokeWidth={2.5} /> Kelola Sync
          </Link>
        </div>
      ) : isDosen ? (
        <div data-ui="sidebar-sync-box" className="rounded-[6px] border-2 border-[#111111] bg-[#38BDF8] p-3.5 text-[#111111] shadow-[4px_4px_0px_#111111]">
          <p className="font-[family-name:var(--font-display)] text-[12px] font-extrabold uppercase">
            Sinkronisasi SINTA
          </p>
          <p className="mt-1 text-[11px] leading-4 font-medium text-[#111111]">
            Tarik publikasi & metrik terbaru dari SINTA dan Scholar.
          </p>
          <Link
            to="/dosen-area/sinkronisasi"
            onClick={onNavigate}
            className="mt-2.5 inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[4px] border-2 border-[#111111] bg-[#111111] px-3 text-[11px] font-extrabold text-white uppercase hover:bg-neutral-800"
          >
            <RefreshCw className="size-3.5" strokeWidth={2.5} /> Sync SINTA
          </Link>
        </div>
      ) : nav.cta ? (
        <Link
          to={nav.cta.to}
          onClick={onNavigate}
          className="brutal-btn flex items-center justify-center gap-2 rounded-[4px] bg-[#FACC15] px-4 py-2.5 text-[12.5px] font-extrabold text-[#111111] uppercase"
        >
          <nav.cta.icon className="size-4" strokeWidth={2.5} /> {nav.cta.label}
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
    <div className="min-h-[100dvh] bg-[#FFFDF5] text-[#111111]">
      <aside data-ui="app-sidebar" className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r-[3px] border-[#111111] bg-white px-4 py-5 lg:flex lg:flex-col">
        <SidebarBody />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[280px] border-r-[3px] border-[#111111] bg-white p-4">
          <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
          <SidebarBody onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="lg:pl-[260px]">
        <div data-ui="app-topbar" className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b-[3px] border-[#111111] bg-white px-6 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="brutal-btn flex size-10 items-center justify-center rounded-[4px] bg-white text-[#111111] lg:hidden"
            aria-label="Buka menu navigasi"
          >
            <Menu className="size-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-[family-name:var(--font-display)] text-[16px] font-extrabold tracking-tight text-[#111111] uppercase">
              {current?.label ?? 'Dashboard'}
            </p>
            <p className="hidden font-[family-name:var(--font-mono)] text-[10.5px] text-[#4B5563] sm:block">
              Scholara — Portal Akademik Depdikilkom FPMIPA UPI
            </p>
          </div>
          <ThemeSwitcher />
          <Link
            to="/"
            className="brutal-btn hidden min-h-[38px] items-center gap-2 rounded-[4px] bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#111111] sm:inline-flex"
          >
            <Search className="size-3.5" strokeWidth={2.5} aria-hidden="true" /> Halaman publik
          </Link>
        </div>

        <main className="min-w-0 p-6 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-[1360px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export function DashboardGreeting({ actions }: { actions?: ReactNode }) {
  const { user } = useAuth()
  if (!user) return null
  const name = user.role === 'dosen' && user.lecturer ? user.lecturer.display_name : user.name
  return (
    <div className="brutal-hero flex flex-col gap-5 bg-[#38BDF8] p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <span className="inline-block rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
          Portal Akademik • Scholara
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[26px] font-extrabold tracking-tight text-[#111111] uppercase sm:text-[32px]">
          Halo, {firstName(name)}!
        </h1>
        <p className="mt-1 text-[14px] font-medium text-[#111111]">
          Ringkasan data dan aktivitas akademik Anda.
        </p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  )
}
