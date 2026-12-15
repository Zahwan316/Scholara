import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { GraduationCap, LogIn, Menu, X } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { roleHome } from '@/lib/format'
import { cn } from '@/lib/utils'

const links = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/dosen', label: 'Direktori Dosen' },
  { to: '/publikasi', label: 'Publikasi' },
  { to: '/topik', label: 'Topik Skripsi' },
  { to: '/berita', label: 'Berita' },
]

export function PublicLayout() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#F8F9FF] text-[#181C21]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#00559A]"
      >
        Loncat ke konten
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
          scrolled
            ? 'bg-[#F8F9FF]/85 backdrop-blur-md shadow-[0_4px_24px_rgba(0,85,154,0.06)]'
            : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-6 py-3.5">
          <Link to="/" className="flex items-center gap-3 rounded-xl py-1">
            <div className="flex size-10 items-center justify-center rounded-[12px] bg-[#00559A] text-white">
              <GraduationCap className="size-5" aria-hidden="true" />
            </div>
            <div className="leading-none">
              <p className="font-[family-name:var(--font-display)] text-[18px] font-extrabold tracking-tight text-[#181C21]">
                Scholara
              </p>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.06em] text-[#476082]">
                FPMIPA UPI
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi utama">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'inline-flex min-h-[44px] items-center border-b-2 text-[14px] font-semibold transition-colors duration-150',
                    isActive
                      ? 'border-[#00559A] text-[#00559A]'
                      : 'border-transparent text-[#414752] hover:text-[#181C21]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <Link
                to={roleHome(user.role)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#181C21] px-5 py-2.5 text-[14px] font-semibold text-[#EFF0F8] transition-colors duration-150 hover:bg-[#476082]"
              >
                Buka Dashboard
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#181C21] px-5 py-2.5 text-[14px] font-semibold text-[#EFF0F8] transition-colors duration-150 hover:bg-[#476082]"
              >
                <LogIn className="size-4" aria-hidden="true" />
                Masuk
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={open}
            aria-controls="public-mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-[#C1C7D4]/60 bg-white/90 text-[#181C21] md:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        {open ? (
          <nav id="public-mobile-nav" className="mx-auto max-w-[1200px] px-6 pb-4 md:hidden" aria-label="Navigasi seluler">
            <div className="rounded-[24px] border border-[#C1C7D4]/40 bg-white p-3 shadow-sm">
              <div className="flex flex-col gap-1">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[44px] items-center rounded-full px-4 text-[14px] font-semibold transition-colors',
                        isActive ? 'bg-[#E9F3FC] text-[#00559A]' : 'text-[#414752] hover:bg-[#F2F3FB]',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-3 border-t border-[#ECEEF5] pt-3">
                {user ? (
                  <Link
                    to={roleHome(user.role)}
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#181C21] px-4 py-2.5 text-[14px] font-semibold text-[#EFF0F8]"
                  >
                    Buka Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/masuk"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#181C21] px-4 py-2.5 text-[14px] font-semibold text-[#EFF0F8]"
                  >
                    <LogIn className="size-4" aria-hidden="true" /> Masuk
                  </Link>
                )}
              </div>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content" className="min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className="mt-20 bg-gradient-to-b from-[#F8F9FF] via-[#F2F3FB] to-[#F2F3FB]">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-[12px] bg-[#00559A] text-white">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-[15px] font-extrabold text-[#181C21]">Scholara</p>
                <p className="text-[11px] text-[#5C6573]">Departemen Pendidikan Ilmu Komputer</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-[#414752]">
              Portal akademik untuk profil dosen, publikasi, KBK, dan topik skripsi Departemen Pendidikan Ilmu Komputer FPMIPA UPI.
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#181C21]">Navigasi</p>
            <ul className="mt-3 space-y-2 text-[13px] text-[#414752]">
              <li><Link className="hover:text-[#00559A]" to="/dosen">Direktori Dosen</Link></li>
              <li><Link className="hover:text-[#00559A]" to="/publikasi">Publikasi</Link></li>
              <li><Link className="hover:text-[#00559A]" to="/topik">Topik Skripsi</Link></li>
              <li><Link className="hover:text-[#00559A]" to="/berita">Berita</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#181C21]">Program Studi</p>
            <ul className="mt-3 space-y-2 text-[13px] text-[#414752]">
              <li>S1 Ilmu Komputer</li>
              <li>S1 Pendidikan Ilmu Komputer</li>
              <li>S2 Pendidikan Ilmu Komputer</li>
            </ul>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#181C21]">Kontak</p>
            <ul className="mt-3 space-y-2 text-[13px] text-[#414752]">
              <li>FPMIPA, Universitas Pendidikan Indonesia</li>
              <li>Jl. Dr. Setiabudhi No. 229, Bandung</li>
              <li><span className="font-mono text-[12px]">cs@upi.edu</span></li>
            </ul>
          </div>
        </div>
        <div>
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-6 py-6 text-[12px] text-[#5C6573] sm:flex-row sm:items-center sm:justify-between">
            <p>Departemen Pendidikan Ilmu Komputer, FPMIPA UPI.</p>
            <p>Metrik publikasi dibaca dari cache lokal.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
