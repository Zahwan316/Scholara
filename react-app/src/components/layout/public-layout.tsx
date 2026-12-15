import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { GraduationCap, LogIn, Menu, X } from 'lucide-react'
import { ThemeSwitcher } from '@/components/app/theme-switcher'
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

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <div className="flex min-h-[100dvh] flex-col bg-[#FFFDF5] text-[#111111]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:border-2 focus:border-[#111111] focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111111]"
      >
        Loncat ke konten
      </a>

      <header data-ui="public-header" className="sticky top-0 z-40 border-b-[3px] border-[#111111] bg-white">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-6 py-3">
          <Link to="/" className="flex items-center gap-3 py-0.5">
            <div data-ui="brand-pill" className="flex items-center gap-2 rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-3 py-1.5 shadow-[3px_3px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111]">
              <GraduationCap className="size-4 text-[#111111]" strokeWidth={2.5} aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[15px] font-extrabold tracking-tight text-[#111111]">
                Scholara
              </span>
            </div>
            <div className="hidden leading-none sm:block">
              <p className="font-[family-name:var(--font-display)] text-[13px] font-extrabold tracking-tight text-[#111111]">
                Scholara
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#4B5563]">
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
                    'inline-flex min-h-[40px] items-center border-b-[3px] text-[14px] font-bold transition-colors duration-150',
                    isActive
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#4B5563] hover:border-[#111111]/40 hover:text-[#111111]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeSwitcher />
            {user ? (
              <Link
                to={roleHome(user.role)}
                className="brutal-btn inline-flex min-h-[40px] items-center gap-2 rounded-[4px] bg-[#FACC15] px-4 py-2 text-[13px] font-extrabold text-[#111111] uppercase"
              >
                Buka Dashboard
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="brutal-btn inline-flex min-h-[40px] items-center gap-2 rounded-[4px] bg-[#38BDF8] px-4 py-2 text-[13px] font-extrabold text-[#111111] uppercase"
              >
                <LogIn className="size-4" strokeWidth={2.5} aria-hidden="true" />
                Masuk
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitcher />
            <button
              type="button"
              aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={open}
              aria-controls="public-mobile-nav"
              onClick={() => setOpen((value) => !value)}
              className="brutal-btn inline-flex size-10 items-center justify-center rounded-[4px] bg-white text-[#111111]"
            >
              {open ? <X className="size-5" strokeWidth={2.5} aria-hidden="true" /> : <Menu className="size-5" strokeWidth={2.5} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav id="public-mobile-nav" className="mx-auto max-w-[1200px] px-6 pb-4 md:hidden" aria-label="Navigasi seluler">
            <div className="rounded-[6px] border-2 border-[#111111] bg-white p-3 shadow-[4px_4px_0px_#111111]">
              <div className="flex flex-col gap-1.5">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-[42px] items-center rounded-[4px] border-2 px-3.5 text-[14px] font-bold transition-colors',
                        isActive
                          ? 'border-[#111111] bg-[#FACC15] text-[#111111]'
                          : 'border-transparent text-[#4B5563] hover:border-[#111111] hover:bg-[#FFFDF5] hover:text-[#111111]',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-3 border-t-2 border-[#111111] pt-3">
                {user ? (
                  <Link
                    to={roleHome(user.role)}
                    onClick={() => setOpen(false)}
                    className="brutal-btn inline-flex min-h-[42px] w-full items-center justify-center rounded-[4px] bg-[#FACC15] px-4 py-2 text-[13px] font-extrabold text-[#111111] uppercase"
                  >
                    Buka Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/masuk"
                    onClick={() => setOpen(false)}
                    className="brutal-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#38BDF8] px-4 py-2 text-[13px] font-extrabold text-[#111111] uppercase"
                  >
                    <LogIn className="size-4" strokeWidth={2.5} aria-hidden="true" /> Masuk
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

      <footer data-ui="public-footer" className="mt-20 border-t-[3px] border-[#111111] bg-[#111111] text-white">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-6 pt-14 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-3 py-1.5 text-[#111111]">
              <GraduationCap className="size-4" strokeWidth={2.5} />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-extrabold">
                Scholara
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-neutral-300">
              Portal akademik untuk profil dosen, publikasi SINTA & Google Scholar, KBK, dan topik skripsi Departemen Pendidikan Ilmu Komputer FPMIPA UPI.
            </p>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[#FACC15] uppercase">
              Navigasi
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-neutral-200">
              <li><Link className="hover:text-[#FACC15] hover:underline" to="/dosen">Direktori Dosen</Link></li>
              <li><Link className="hover:text-[#FACC15] hover:underline" to="/publikasi">Publikasi</Link></li>
              <li><Link className="hover:text-[#FACC15] hover:underline" to="/topik">Topik Skripsi</Link></li>
              <li><Link className="hover:text-[#FACC15] hover:underline" to="/berita">Berita</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[#FACC15] uppercase">
              Program Studi
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-neutral-200">
              <li>S1 Ilmu Komputer</li>
              <li>S1 Pendidikan Ilmu Komputer</li>
              <li>S2 Pendidikan Ilmu Komputer</li>
            </ul>
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[#FACC15] uppercase">
              Kontak
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-neutral-200">
              <li>FPMIPA, Universitas Pendidikan Indonesia</li>
              <li>Jl. Dr. Setiabudhi No. 229, Bandung</li>
              <li><span className="font-[family-name:var(--font-mono)] text-[12px] text-[#38BDF8]">cs@upi.edu</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-6 py-5 font-[family-name:var(--font-mono)] text-[11px] text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Departemen Pendidikan Ilmu Komputer, FPMIPA UPI.</p>
            <p>SINTA &amp; Google Scholar Academic Portal.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
