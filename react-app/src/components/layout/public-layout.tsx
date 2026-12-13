import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  LogIn,
  Menu,
  Newspaper,
  Sparkles,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useAuth, dashboardPath } from '@/lib/auth'
import { cn } from '@/lib/utils'

const navigation = [
  { to: '/dosen', label: 'Direktori Dosen', icon: Users },
  { to: '/publikasi', label: 'Publikasi', icon: BookOpen },
  { to: '/topik', label: 'Topik Skripsi', icon: GraduationCap },
  { to: '/berita', label: 'Berita Riset', icon: Newspaper },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-[0_8px_18px_-8px_rgba(99,102,241,0.9)]">
        <Sparkles className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-extrabold tracking-tight text-[#111827]">
          Scholara
        </span>
        <span className="block text-[10px] font-medium tracking-wide text-[#9CA3AF] uppercase">
          Portal Riset Ilkom
        </span>
      </span>
    </Link>
  )
}

export function PublicLayout() {
  const { user } = useAuth()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-bento-grid min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[#EAECF2]/80 bg-[#F8F9FD]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors',
                    isActive || location.pathname.startsWith(`${item.to}/`)
                      ? 'bg-white text-[#4338CA] shadow-sm ring-1 ring-[#EAECF2]'
                      : 'text-[#6B7280] hover:bg-white/70 hover:text-[#111827]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <Button
                asChild
                className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-semibold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
              >
                <Link to={dashboardPath(user.role)}>
                  Dashboard <ArrowUpRight className="size-3.5" />
                </Link>
              </Button>
            ) : (
              <Button
                asChild
                className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-semibold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
              >
                <Link to="/masuk">
                  <LogIn className="size-3.5" /> Masuk
                </Link>
              </Button>
            )}

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 rounded-full border-[#EAECF2] bg-white lg:hidden"
                  aria-label="Buka menu navigasi"
                >
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-[#F8F9FD] p-5">
                <SheetTitle className="text-left text-base font-bold text-[#111827]">
                  Navigasi
                </SheetTitle>
                <div className="mt-4 space-y-1">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                          isActive
                            ? 'bg-white text-[#4338CA] shadow-sm'
                            : 'text-[#4B5563] hover:bg-white/70',
                        )
                      }
                    >
                      <item.icon className="size-4" />
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="min-h-[70vh]">
        <Outlet />
      </main>

      <footer className="border-t border-[#EAECF2] bg-white/70">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
          <div>
            <Logo />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6B7280]">
              Portal profil akademik, riset, dan publikasi dosen Program Studi Ilmu Komputer,
              FPMIPA UPI. Data terintegrasi secara berkala dengan SINTA dan Google Scholar.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#9CA3AF] uppercase">
              Jelajahi
            </p>
            <div className="mt-3 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block text-xs font-medium text-[#6B7280] hover:text-[#4338CA]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#9CA3AF] uppercase">
              Program Studi
            </p>
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#6B7280]">
              <CalendarDays className="mt-0.5 size-3.5 shrink-0" />
              Gedung FPMIPA, Jl. Dr. Setiabudi No. 229, Bandung 40154
            </p>
            <p className="mt-2 flex items-center gap-2 text-xs text-[#6B7280]">
              <GraduationCap className="size-3.5" /> Ilmu Komputer · FPMIPA UPI
            </p>
          </div>
        </div>
        <div className="border-t border-[#EAECF2] py-4 text-center text-[11px] text-[#9CA3AF]">
          © {new Date().getFullYear()} Scholara · Tugas Besar Pemrograman Internet
        </div>
      </footer>
    </div>
  )
}
