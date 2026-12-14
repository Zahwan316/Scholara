import { useState } from 'react'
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

  return (
    <div className="min-h-screen bg-[#F8F9FF] text-[#181C21]">
      <div className="bg-gradient-to-b from-[#BFE8FF] via-[#E6F5FF] to-[#F8F9FF]">
        <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-6 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-[12px] bg-[#00559A] text-white">
              <GraduationCap className="size-5" />
            </div>
            <div className="leading-none">
              <p className="font-[family-name:var(--font-display)] text-[15px] font-extrabold tracking-tight text-[#181C21]">
                cs.upi.edu
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-[0.06em] text-[#414752]">
                FPMIPA Universitas Pendidikan Indonesia
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 md:flex">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'border-b-2 pb-1 text-[14px] font-semibold transition-colors',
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
            <span className="rounded-full border border-[#C1C7D4]/60 bg-white/70 px-3 py-2 text-[12px] font-semibold text-[#414752]">
              ID
            </span>
            {user ? (
              <Link
                to={roleHome(user.role)}
                className="inline-flex items-center gap-2 rounded-full bg-[#181C21] px-4 py-2.5 text-[14px] font-semibold text-[#EFF0F8] transition-colors hover:bg-[#2C313A]"
              >
                Buka Dashboard
              </Link>
            ) : (
              <Link
                to="/masuk"
                className="inline-flex items-center gap-2 rounded-full bg-[#181C21] px-4 py-2.5 text-[14px] font-semibold text-[#EFF0F8] transition-colors hover:bg-[#2C313A]"
              >
                <LogIn className="size-4" />
                Masuk
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="public-mobile-nav"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-[#C1C7D4]/60 bg-white/80 text-[#414752] md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </header>

        {open ? (
          <nav id="public-mobile-nav" className="mx-auto max-w-[1200px] px-6 pb-4 md:hidden">
            <div className="rounded-2xl border border-[#DDE2EB] bg-white/95 p-3 shadow-sm">
              <div className="flex flex-col">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-3 py-2.5 text-sm font-medium',
                        isActive ? 'bg-[#E9F3FC] text-[#00559A]' : 'text-[#414752] hover:bg-[#F2F3FB]',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-3 border-t border-[#E6E8EF] pt-3">
                {user ? (
                  <Link to={roleHome(user.role)} onClick={() => setOpen(false)} className="inline-flex w-full items-center justify-center rounded-full bg-[#181C21] px-4 py-2.5 text-sm font-semibold text-[#EFF0F8]">
                    Buka Dashboard
                  </Link>
                ) : (
                  <Link to="/masuk" onClick={() => setOpen(false)} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181C21] px-4 py-2.5 text-sm font-semibold text-[#EFF0F8]">
                    <LogIn className="size-4" /> Masuk
                  </Link>
                )}
              </div>
            </div>
          </nav>
        ) : null}
      </div>

      <main className="min-w-0 flex-1">
        <Outlet />
      </main>

      <footer className="mt-12 border-t border-[#DDE2EB] bg-[#F2F3FB]">
        <div className="mx-auto grid w-full max-w-[1200px] gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-[12px] bg-[#00559A] text-white">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-[15px] font-extrabold text-[#181C21]">cs.upi.edu</p>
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
        <div className="border-t border-[#DDE2EB]">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-6 py-4 text-[12px] text-[#5C6573] sm:flex-row sm:items-center sm:justify-between">
            <p>Departemen Pendidikan Ilmu Komputer, FPMIPA UPI.</p>
            <p>Metrik publikasi dibaca dari cache lokal.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
