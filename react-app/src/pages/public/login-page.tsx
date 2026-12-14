import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { dashboardPath, useAuth } from '@/lib/auth'

const demoAccounts = [
  { label: 'Admin Prodi', login: 'admin@scholara.test', tone: 'bg-[#E9F3FC] text-[#00559A]' },
  { label: 'Dosen', login: 'budi@scholara.test', tone: 'bg-[#F3F1EE] text-[#414752]' },
  { label: 'Mahasiswa', login: 'zahwan@scholara.test', tone: 'bg-[#FBF4E6] text-[#8A6420]' },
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
    <div className="bg-[#F8F9FF] py-8 sm:py-12">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-xl border border-[#DDE2EB] bg-white lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden flex-col justify-between border-r border-[#DDE2EB] bg-[#F8F9FF] p-8 lg:flex">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-md bg-[#00559A] text-white">
                <BookOpen className="size-4" />
              </span>
              <div>
                <p className="text-base font-semibold tracking-tight text-[#181C21]">Scholara</p>
                <p className="text-[10px] font-medium tracking-[0.14em] text-[#5C6573] uppercase">
                  Program Studi Ilmu Komputer
                </p>
              </div>
            </Link>
            <p className="mt-14 text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">
              Portal akademik
            </p>
            <h1 className="mt-3 max-w-sm font-[family-name:var(--font-heading)] text-[34px] leading-tight font-semibold tracking-tight text-[#181C21]">
              Kelola riset, publikasi, dan bimbingan.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#414752]">
              Satu tempat untuk memperbarui profil dosen, menyinkronkan metrik SINTA & Google
              Scholar, serta mengelola pengajuan topik skripsi mahasiswa.
            </p>
          </div>
          <div className="space-y-3 border-t border-[#DDE2EB] pt-5">
            {[
              'Sinkronisasi metrik SINTA & Google Scholar',
              'Katalog topik skripsi dengan kuota bimbingan',
              'Profil dosen publik yang selalu mutakhir',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-[#2E3440]">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#00559A]" />
                <span className="leading-6">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="lg:hidden">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00559A]">
              <span className="flex size-9 items-center justify-center rounded-md bg-[#00559A] text-white">
                <BookOpen className="size-4" />
              </span>
              Scholara
            </Link>
          </div>

          <div className="mt-6 lg:mt-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">Masuk</p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-semibold tracking-tight text-[#181C21]">
              Selamat datang kembali
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#414752]">
              Gunakan email/NIM dan kata sandi akun Scholara Anda.
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={submit}>
            <div className="space-y-1.5">
              <Label htmlFor="login" className="text-xs font-medium text-[#2E3440]">
                Email atau NIM
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#A8A8A3]" />
                <Input
                  id="login"
                  value={loginValue}
                  onChange={(event) => setLoginValue(event.target.value)}
                  placeholder="nama@upi.edu / 2506630"
                  className="h-10 rounded-md border-[#C1C7D4] bg-white pl-9 text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="password" className="text-xs font-medium text-[#2E3440]">
                  Kata sandi
                </Label>
                <span className="text-[11px] text-[#5C6573]">Demo: 123456</span>
              </div>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#A8A8A3]" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="h-10 rounded-md border-[#C1C7D4] bg-white pr-10 pl-9 text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5C6573] hover:bg-[#F2F1EE] hover:text-[#2E3440]"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error ? (
              <div className="rounded-md border border-[#F2D8D5] bg-[#FBF4F3] px-3 py-2 text-xs text-[#A14A42]">
                {error}
              </div>
            ) : null}

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex h-10 w-full rounded-md bg-[#00559A] text-sm font-medium text-white hover:bg-[#00457D]"
            >
              {loading ? 'Memproses…' : 'Masuk ke Portal'}
              {!loading ? <ArrowRight className="size-4" /> : null}
            </Button>
          </form>

          <div className="mt-6 border-t border-[#E6E8EF] pt-5">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5C6573] uppercase">
              Akun demo cepat
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {demoAccounts.map((account) => (
                <button
                  key={account.login}
                  type="button"
                  onClick={() => {
                    setLoginValue(account.login)
                    setPassword('123456')
                  }}
                  className="rounded-lg border border-[#DDE2EB] bg-[#F8F9FF] p-3 text-left transition-colors hover:border-[#9BB6D6] hover:bg-white"
                >
                  <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-medium ${account.tone}`}>
                    {account.label}
                  </span>
                  <p className="mt-2 truncate text-[11px] font-medium text-[#2E3440]">{account.login}</p>
                  <p className="mt-0.5 text-[10px] text-[#5C6573]">Kata sandi: 123456</p>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#5C6573]">
            Kembali ke{' '}
            <Link to="/" className="font-medium text-[#00559A] hover:underline">
              beranda publik
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
