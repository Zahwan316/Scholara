import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { dashboardPath, useAuth } from '@/lib/auth'

const demoAccounts = [
  { label: 'Admin Prodi', login: 'admin@scholara.test', tone: 'bg-[#F1F0FE] text-[#4338CA]' },
  { label: 'Dosen', login: 'budi@scholara.test', tone: 'bg-[#E6FBFB] text-[#0F766E]' },
  { label: 'Mahasiswa', login: 'zahwan@scholara.test', tone: 'bg-[#FEF3C7] text-[#92400E]' },
]

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [loginValue, setLoginValue] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: string } | null)?.from

  if (user) {
    return <Navigate to={from ?? dashboardPath(user.role)} replace />
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const loggedIn = await login(loginValue.trim(), password)
      toast.success(`Selamat datang, ${loggedIn.name.split(',')[0]}!`)
      navigate(from ?? dashboardPath(loggedIn.role), { replace: true })
    } catch (submitError) {
      setError((submitError as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-bento-grid flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[24px] border border-[#EAECF2] bg-white shadow-[0_24px_60px_-30px_rgba(17,24,39,0.35)] lg:grid-cols-[0.95fr_1fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-brand p-8 text-white lg:flex">
          <div className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-[#29C7C9]/25 blur-3xl" />

          <Link to="/" className="relative flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Sparkles className="size-4" />
            </span>
            <span>
              <span className="block text-[15px] font-extrabold tracking-tight">Scholara</span>
              <span className="block text-[10px] font-medium tracking-wide text-white/70 uppercase">
                Portal Riset Ilkom
              </span>
            </span>
          </Link>

          <div className="relative">
            <p className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase">
              Portal Akademik Terpadu
            </p>
            <h1 className="mt-2 text-[26px] leading-tight font-extrabold tracking-tight">
              Kelola profil, riset, dan publikasi dalam satu ruang kerja.
            </h1>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-white/80">
              Terintegrasi otomatis dengan SINTA dan Google Scholar untuk data akademik yang selalu
              relevan.
            </p>
            <div className="mt-5 space-y-2">
              {[
                'Sinkronisasi metrik SINTA & Scholar',
                'Portofolio publikasi dan penelitian',
                'Katalog topik skripsi & bimbingan',
              ].map((item) => (
                <p key={item} className="flex items-center gap-2 text-[11.5px] font-medium text-white/90">
                  <ShieldCheck className="size-3.5" /> {item}
                </p>
              ))}
            </div>
          </div>

          <p className="relative text-[10px] text-white/60">
            © {new Date().getFullYear()} Program Studi Ilmu Komputer · FPMIPA UPI
          </p>
        </div>

        <div className="p-6 sm:p-9">
          <div className="lg:hidden">
            <Link to="/" className="mb-6 flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <Sparkles className="size-4" />
              </span>
              <span className="text-[15px] font-extrabold tracking-tight text-[#111827]">
                Scholara
              </span>
            </Link>
          </div>

          <p className="text-[10px] font-bold tracking-[0.18em] text-[#9CA3AF] uppercase">
            Masuk ke akun
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827]">
            Selamat datang kembali
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Gunakan email, NIM, atau NIDN beserta password Anda.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="login" className="text-[11.5px] font-semibold text-[#374151]">
                Email / NIM / NIDN
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#9CA3AF]" />
                <Input
                  id="login"
                  value={loginValue}
                  onChange={(event) => setLoginValue(event.target.value)}
                  placeholder="nama@scholara.test"
                  required
                  autoComplete="username"
                  className="h-10 rounded-xl border-[#E2E4EC] pl-9 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-[11.5px] font-semibold text-[#374151]">
                Password
              </Label>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#9CA3AF]" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••"
                  required
                  autoComplete="current-password"
                  className="h-10 rounded-xl border-[#E2E4EC] pr-10 pl-9 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4B5563]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                </button>
              </div>
            </div>

            {error ? (
              <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[11px] font-medium text-[#B91C1C]">
                {error}
              </div>
            ) : null}

            <Button
              type="submit"
              disabled={loading}
              className="h-10 w-full rounded-full bg-gradient-brand text-xs font-bold text-white shadow-[0_12px_24px_-12px_rgba(99,102,241,0.9)] hover:opacity-95"
            >
              {loading ? 'Memproses…' : 'Masuk ke Dashboard'}
              {!loading ? <ArrowRight className="size-3.5" /> : null}
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-dashed border-[#E1E4EE] bg-[#FBFCFF] p-3">
            <p className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
              Akun demo · password 123456
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {demoAccounts.map((account) => (
                <button
                  key={account.login}
                  type="button"
                  onClick={() => {
                    setLoginValue(account.login)
                    setPassword('123456')
                    setError(null)
                  }}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${account.tone}`}
                >
                  {account.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-[10.5px] text-[#9CA3AF]">
            Belum punya akun? Hubungi admin prodi untuk pendaftaran.
          </p>
        </div>
      </div>
    </div>
  )
}
