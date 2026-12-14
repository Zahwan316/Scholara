import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { BookOpen, GraduationCap, SearchX, LogIn } from 'lucide-react'
import { PersonAvatar } from '@/components/brand/avatar'
import { QuotaBar } from '@/components/brand/progress-row'
import { StatusPill } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { SelectInput } from '@/components/app/form'
import { SearchBar } from '@/components/app/primitives'
import { api } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { cn } from '@/lib/utils'

export function TopicsPage() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') ?? '')
  const status = params.get('status') ?? 'tersedia'
  const kbkId = params.get('kbk') ?? ''
  const { user } = useAuth()

  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const { data, isLoading, isError, refetch, error } = useQuery({
    queryKey: ['public', 'topics', { search, status, kbkId }],
    queryFn: () =>
      api.public.topics({
        search: search || undefined,
        status: status === 'semua' ? undefined : status,
        kbk_id: kbkId || undefined,
      }),
  })

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="bg-[#F8F9FF]">
      <section className="border-b border-[#DDE2EB] bg-gradient-to-b from-[#BFE8FF] via-[#E6F5FF] to-[#F8F9FF]">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <p className="text-[12px] font-semibold tracking-[0.08em] text-[#5C6573] uppercase">Bimbingan</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="mt-2 font-[family-name:var(--font-display)] text-[36px] font-extrabold tracking-tight text-[#181C21] sm:text-[44px]">Topik Skripsi</h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#414752]">Topik penelitian yang dibuka dosen. Mahasiswa dapat mengajukan minat pada topik yang tersedia.</p>
            </div>
            {user?.role === 'mahasiswa' ? (
              <Link to="/mahasiswa-area/pengajuan" className="inline-flex h-10 items-center gap-2 rounded-full border border-[#C1C7D4] bg-white px-5 text-[13px] font-semibold text-[#00559A] hover:bg-[#F8F9FF]">
                Status Pengajuan
              </Link>
            ) : !user ? (
              <Link to="/masuk" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]">
                <LogIn className="size-4" /> Masuk untuk Mengajukan
              </Link>
            ) : null}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-6 py-8">
      <div className="grid gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm lg:grid-cols-[1fr_190px_200px]">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value)
            updateParam('search', value)
          }}
          placeholder="Cari topik, deskripsi, atau nama dosen…"
        />
        <SelectInput
          value={status}
          onValueChange={(value) => updateParam('status', value)}
          options={[
            { value: 'tersedia', label: 'Tersedia' },
            { value: 'penuh', label: 'Kuota penuh' },
            { value: 'ditutup', label: 'Ditutup' },
            { value: 'semua', label: 'Semua status' },
          ]}
        />
        <SelectInput
          value={kbkId || 'all'}
          onValueChange={(value) => updateParam('kbk', value === 'all' ? '' : value)}
          options={[
            { value: 'all', label: 'Semua KBK' },
            ...(kbks?.data.map((kbk) => ({ value: String(kbk.id), label: kbk.name })) ?? []),
          ]}
        />
      </div>

      <div className="mt-5">
        {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <div className="bento-card p-4">
            <LoadingRows count={5} />
          </div>
        ) : data?.data.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {data.data.map((topic) => (
              <article key={topic.id} className="bento-card bento-card-hover flex flex-col p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {topic.lecturer?.kbk ? (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: `${topic.lecturer.kbk.color_tag}14`,
                          color: topic.lecturer.kbk.color_tag,
                        }}
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: topic.lecturer.kbk.color_tag }}
                          aria-hidden="true"
                        />
                        {topic.lecturer.kbk.name}
                      </span>
                    ) : null}
                    <StatusPill status={topic.status} />
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                      topic.remaining_quota > 0
                        ? 'bg-[#E9F3FC] text-[#00559A]'
                        : 'bg-[#FFDAD6] text-[#BA1A1A]',
                    )}
                  >
                    Sisa {topic.remaining_quota} kuota
                  </span>
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-display)] text-[17px] leading-snug font-bold text-[#181C21]">
                  {topic.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 flex-1 text-[13px] leading-6 text-[#414752]">
                  {topic.description}
                </p>

                <div className="mt-4 flex items-center gap-3 rounded-[16px] bg-[#F2F3FB] p-3">
                  <PersonAvatar
                    name={topic.lecturer?.display_name ?? '?'}
                    src={topic.lecturer?.photo_url}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#181C21]">
                      {topic.lecturer?.display_name}
                    </p>
                    <p className="text-[11px] text-[#414752]">
                      {topic.applications_count} pengajuan masuk
                    </p>
                  </div>
                  <GraduationCap className="size-4 text-[#00559A]" aria-hidden="true" />
                </div>

                <div className="mt-3.5">
                  <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <Link
                    to={`/dosen/${topic.lecturer?.id}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#C1C7D4]/70 bg-white px-4 text-[13px] font-semibold text-[#181C21] transition-colors hover:bg-[#F2F3FB] hover:text-[#00559A]"
                  >
                    Profil Dosen
                  </Link>
                  <Link
                    to={
                      user?.role === 'mahasiswa'
                        ? `/mahasiswa-area/topik?apply=${topic.id}`
                        : '/masuk'
                    }
                    className={cn(
                      'inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 text-[13px] font-semibold transition-colors',
                      topic.status === 'tersedia'
                        ? 'bg-[#00559A] text-white hover:bg-[#006EC4]'
                        : 'pointer-events-none bg-[#ECEEF5] text-[#5C6573]',
                    )}
                  >
                    {topic.status === 'tersedia' ? 'Ajukan Minat' : 'Tidak tersedia'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="Belum ada topik yang cocok"
            description="Coba ubah filter status atau pilih KBK lain."
          />
        )}
      </div>
      </div>
    </div>
  )
}
