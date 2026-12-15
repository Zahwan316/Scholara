import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { dashboardPath, useAuth } from '@/lib/auth'

const demoAccounts = [
  { label: 'Admin Prodi', login: 'admin@scholara.test', tone: 'bg-[#38BDF8] text-[#111111]' },
  { label: 'Dosen', login: 'budi@scholara.test', tone: 'bg-[#C084FC] text-[#111111]' },
  { label: 'Mahasiswa', login: 'zahwan@scholara.test', tone: 'bg-[#4ADE80] text-[#111111]' },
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

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const loggedIn = await login(loginValue, password)
      toast.success(`Selamat datang, ${loggedIn.name.split(' ')[0]}.`)
      navigate(from ?? dashboardPath(loggedIn.role), { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="brutal-dots flex min-h-[calc(100dvh-12rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[4px] border-[3px] border-[#111111] bg-white p-6 shadow-[8px_8px_0px_#111111] sm:p-8">
        <div>
          <span className="inline-block rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
            Scholara • FPMIPA UPI
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-[26px] leading-tight font-extrabold tracking-tight text-[#111111] uppercase">
            Masuk Portal Riset
          </h1>
          <p className="mt-1.5 text-[13px] font-medium text-[#4B5563]">
            Akses khusus Admin Prodi, Dosen, dan Mahasiswa.
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div className="space-y-1.5">
            <Label htmlFor="login" className="text-xs font-bold text-[#111111] uppercase">
              Email UPI atau NIM
            </Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#111111]" strokeWidth={2.5} />
              <Input
                id="login"
                value={loginValue}
                onChange={(event) => setLoginValue(event.target.value)}
                placeholder="nama@upi.edu / 2506630"
                className="h-11 rounded-[4px] border-2 border-[#111111] bg-white pl-10 text-sm font-medium focus-visible:shadow-[3px_3px_0px_#38BDF8]"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="password" className="text-xs font-bold text-[#111111] uppercase">
                Password
              </Label>
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#4B5563]">
                Demo: 123456
              </span>
            </div>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#111111]" strokeWidth={2.5} />
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Masukkan password"
                className="h-11 rounded-[4px] border-2 border-[#111111] bg-white pr-10 pl-10 text-sm font-medium focus-visible:shadow-[3px_3px_0px_#38BDF8]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-[4px] p-1 text-[#111111] hover:bg-[#FACC15]"
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
              >
                {showPassword ? <EyeOff className="size-4" strokeWidth={2.5} /> : <Eye className="size-4" strokeWidth={2.5} />}
              </button>
            </div>
          </div>

          {error ? (
            <div className="rounded-[4px] border-2 border-[#111111] bg-[#FB7185] px-3 py-2 text-xs font-bold text-[#111111]">
              {error}
            </div>
          ) : null}

          <Button
            type="submit"
            disabled={loading}
            className="mt-2 h-11 w-full rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] text-sm font-extrabold text-[#111111] uppercase shadow-[4px_4px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_#111111]"
          >
            {loading ? 'Memproses…' : 'Masuk Sekarang'}
            {!loading ? <ArrowRight className="size-4" strokeWidth={2.5} /> : null}
          </Button>
        </form>

        <div className="mt-6 border-t-2 border-[#111111] pt-5">
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wide text-[#111111] uppercase">
            Akun Demo Cepat
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            {demoAccounts.map((account) => (
              <button
                key={account.login}
                type="button"
                onClick={() => {
                  setLoginValue(account.login)
                  setPassword('123456')
                }}
                className="rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5] p-2.5 text-left shadow-[2px_2px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:bg-white hover:shadow-[1px_1px_0px_#111111]"
              >
                <span
                  className={`inline-flex rounded-[4px] border border-[#111111] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[9.5px] font-bold uppercase ${account.tone}`}
                >
                  {account.label}
                </span>
                <p className="mt-1.5 truncate font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#111111]">
                  {account.login}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-[4px] border-2 border-dashed border-[#111111] bg-[#FFFDF5] p-3.5 text-xs text-[#4B5563]">
          <p className="font-bold text-[#111111]">4 Peran Portal Scholara:</p>
          <p className="mt-1 leading-relaxed">
            <strong>Admin Prodi</strong> (Sync &amp; CRUD), <strong>Dosen</strong> (Portofolio &amp; Bimbingan),{' '}
            <strong>Mahasiswa</strong> (Topik Skripsi), dan <strong>Guest</strong> (Publik).
          </p>
          <Link
            to="/"
            className="mt-2.5 inline-flex items-center gap-1.5 font-extrabold text-[#111111] underline underline-offset-4 hover:text-[#0284C7]"
          >
            <ArrowLeft className="size-3.5" strokeWidth={2.5} /> Kembali ke Halaman Publik
          </Link>
        </div>
      </div>
    </div>
  )
}
