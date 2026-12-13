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
  Sparkles,
  Users,
  X,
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
      { to: '/admin/sinkronisasi', label: 'Sync SINTA & Scholar', icon: RefreshCw },
      { to: '/admin/dosen', label: 'Data Dosen', icon: Users },
      { to: '/admin/pengguna', label: 'Pengguna', icon: BookMarked },
      { to: '/admin/publikasi', label: 'Publikasi Ilmiah', icon: BookOpen },
      { to: '/admin/penelitian', label: 'Penelitian & Abdimas', icon: LibraryBig },
      { to: '/admin/kbk', label: 'Bidang Keahlian (KBK)', icon: Network },
      { to: '/admin/berita', label: 'Berita Riset', icon: Newspaper },
      { to: '/admin/laporan', label: 'Laporan Akreditasi', icon: FileText },
    ],
  },
  dosen: {
    primary: [
      { to: '/dosen-area', label: 'Beranda', icon: LayoutDashboard, end: true },
      { to: '/dosen-area/profil', label: 'Profil & ID SINTA', icon: Settings },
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
  const secondaryLabel = user.role === 'mahasiswa' ? `NIM ${user.nim ?? '—'}` : roleLabels[user.role]

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-1 pb-5">
        <Link to="/" className="flex items-center gap-2.5" onClick={onNavigate}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-[0_8px_18px_-8px_rgba(99,102,241,0.9)]">
            <Sparkles className="size-4" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-[#111827]">
              Scholara
            </span>
            <span className="block text-[10px] font-medium tracking-wide text-[#9CA3AF] uppercase">
              {roleLabels[user.role]}
            </span>
          </span>
        </Link>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-2xl border border-[#EAECF2] bg-[#FBFCFF] p-2.5 text-left transition-colors hover:bg-white"
          >
            <Avatar className="size-9 shrink-0 bg-gradient-brand">
              <AvatarFallback className="bg-gradient-brand text-xs font-bold text-white">
                {initials(displayName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#111827]">{displayName}</p>
              <p className="truncate text-[10px] font-medium text-[#9CA3AF]">{secondaryLabel}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#CCFBF1] px-2 py-0.5 text-[9px] font-bold text-[#0F766E]">
              <span className="size-1.5 rounded-full bg-[#0F766E]" /> Online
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
        <p className="px-2 pb-1.5 text-[10px] font-bold tracking-[0.16em] text-[#9CA3AF] uppercase">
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
                'flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[12.5px] font-semibold transition-all',
                isActive
                  ? 'bg-[#F1F0FE] text-[#4338CA] shadow-[inset_0_0_0_1px_rgba(124,111,246,0.12)]'
                  : 'text-[#6B7280] hover:bg-[#F6F7FB] hover:text-[#111827]',
              )
            }
          >
            <item.icon className="size-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        ))}

        {kbks?.data?.length ? (
          <>
            <div className="flex items-center justify-between px-2 pt-4 pb-1.5">
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#9CA3AF] uppercase">
                Kelompok Keahlian
              </p>
              <span className="text-[10px] font-bold text-[#9CA3AF]">{kbks.data.length}</span>
            </div>
            <div className="space-y-0.5">
              {kbks.data.map((kbk) => (
                <Link
                  key={kbk.id}
                  to={`/dosen?kbk=${kbk.id}`}
                  onClick={onNavigate}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium text-[#6B7280] hover:bg-[#F6F7FB] hover:text-[#111827]"
                >
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: kbk.color_tag }}
                  />
                  <span className="truncate">{kbk.name}</span>
                  <span className="ml-auto text-[10px] text-[#9CA3AF]">
                    {kbk.lecturers_count ?? 0}
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : null}
      </nav>

      {user.role === 'admin' || isDosen ? (
        <div className="rounded-2xl bg-gradient-brand p-3.5 text-white shadow-[0_14px_30px_-16px_rgba(99,102,241,0.9)]">
          <p className="text-xs font-bold">Auto-Sync SINTA</p>
          <p className="mt-1 text-[10px] leading-relaxed text-white/80">
            Tarik publikasi & metrik terbaru dari SINTA dan Google Scholar.
          </p>
          <Link
            to="/admin/sinkronisasi"
            onClick={onNavigate}
            className="mt-2.5 inline-flex h-7 items-center gap-1.5 rounded-full bg-white px-3 text-[11px] font-bold text-[#4338CA] hover:bg-white/90"
          >
            <RefreshCw className="size-3" /> Kelola Sync
          </Link>
        </div>
      ) : nav.cta ? (
        <Link
          to={nav.cta.to}
          onClick={onNavigate}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-brand px-3 py-3 text-xs font-bold text-white shadow-[0_14px_30px_-16px_rgba(99,102,241,0.9)]"
        >
          <nav.cta.icon className="size-3.5" /> {nav.cta.label}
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
    <div className="bg-bento-grid min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] border-r border-[#EAECF2] bg-white px-3 py-4 lg:flex lg:flex-col">
        <SidebarBody />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[272px] bg-white p-4">
          <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
          <SidebarBody onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="lg:pl-[240px]">
        <div className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-[#EAECF2]/80 bg-[#F8F9FD]/85 px-4 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-8 items-center justify-center rounded-full border border-[#EAECF2] bg-white text-[#4B5563] lg:hidden"
            aria-label="Buka menu"
          >
            <Menu className="size-4" />
          </button>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
              Scholara Workspace
            </p>
            <p className="truncate text-xs font-bold text-[#111827]">{current?.label ?? 'Dashboard'}</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/dosen"
              className="hidden items-center gap-1.5 rounded-full border border-[#EAECF2] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4B5563] hover:text-[#4338CA] sm:inline-flex"
            >
              <Search className="size-3" /> Direktori publik
            </Link>
            <Avatar className="size-8 bg-gradient-brand">
              <AvatarFallback className="bg-gradient-brand text-[10px] font-bold text-white">
                {initials(user?.name ?? '?')}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <main className="mx-auto w-full max-w-[1280px] px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function DashboardGreeting({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle: string
  actions?: React.ReactNode
}) {
  const { user } = useAuth()
  const name =
    user?.role === 'dosen' && user.lecturer ? user.lecturer.display_name : user?.name ?? 'Pengguna'

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9CA3AF] uppercase">
          {new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date())}
        </p>
        <h1 className="mt-1 truncate text-2xl font-extrabold tracking-tight text-[#111827] sm:text-[27px]">
          {title.replace('{name}', firstName(name))}
        </h1>
        <p className="mt-1 text-sm font-semibold text-gradient-brand">{subtitle}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export { X }
