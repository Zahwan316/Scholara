import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { BookOpen, GraduationCap, SearchX, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/brand/page-header'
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
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Katalog Bimbingan"
        title="Topik Skripsi Tersedia"
        subtitle="Temukan topik riset dosen dan ajukan minat bimbingan skripsi Anda."
        actions={
          user?.role === 'mahasiswa' ? (
            <Link
              to="/mahasiswa-area/pengajuan"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_8px_16px_-8px_rgba(99,102,241,0.9)]"
            >
              <BookOpen className="size-3.5" /> Status Pengajuan
            </Link>
          ) : (
            <Link
              to="/masuk"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_8px_16px_-8px_rgba(99,102,241,0.9)]"
            >
              <Sparkles className="size-3.5" /> Masuk untuk Mengajukan
            </Link>
          )
        }
      />

      <div className="mt-5 grid gap-2 rounded-2xl border border-[#EAECF2] bg-white p-3 shadow-[0_8px_24px_rgba(17,24,39,0.04)] lg:grid-cols-[1fr_190px_200px]">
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
          <div className="grid gap-3 md:grid-cols-2">
            {data.data.map((topic) => (
              <article key={topic.id} className="bento-card bento-card-hover flex flex-col p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {topic.lecturer?.kbk ? (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
                        style={{
                          backgroundColor: `${topic.lecturer.kbk.color_tag}14`,
                          color: topic.lecturer.kbk.color_tag,
                        }}
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: topic.lecturer.kbk.color_tag }}
                        />
                        {topic.lecturer.kbk.name}
                      </span>
                    ) : null}
                    <StatusPill status={topic.status} />
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2 py-0.5 text-[9.5px] font-bold',
                      topic.remaining_quota > 0
                        ? 'bg-[#CCFBF1] text-[#0F766E]'
                        : 'bg-[#FEE2E2] text-[#991B1B]',
                    )}
                  >
                    Sisa {topic.remaining_quota} kuota
                  </span>
                </div>

                <h3 className="mt-2 text-[14px] leading-snug font-bold text-[#111827]">
                  {topic.title}
                </h3>
                <p className="mt-1 line-clamp-3 flex-1 text-[11px] leading-relaxed text-[#6B7280]">
                  {topic.description}
                </p>

                <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8F9FD] p-2">
                  <PersonAvatar
                    name={topic.lecturer?.display_name ?? '?'}
                    src={topic.lecturer?.photo_url}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-bold text-[#111827]">
                      {topic.lecturer?.display_name}
                    </p>
                    <p className="text-[9.5px] text-[#9CA3AF]">
                      {topic.applications_count} pengajuan masuk
                    </p>
                  </div>
                  <GraduationCap className="size-4 text-[#9CA3AF]" />
                </div>

                <div className="mt-3">
                  <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <Link
                    to={`/dosen/${topic.lecturer?.id}`}
                    className="inline-flex h-8 flex-1 items-center justify-center rounded-full border border-[#EAECF2] bg-white text-[11px] font-semibold text-[#4B5563] hover:text-[#4338CA]"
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
                      'inline-flex h-8 flex-1 items-center justify-center rounded-full text-[11px] font-bold',
                      topic.status === 'tersedia'
                        ? 'bg-gradient-brand text-white hover:opacity-95'
                        : 'pointer-events-none bg-[#F3F4F6] text-[#9CA3AF]',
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
  )
}
