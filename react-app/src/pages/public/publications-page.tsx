import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ExternalLink, Filter, Quote, SearchX } from 'lucide-react'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { SourceBadge } from '@/components/brand/status-pill'
import { SelectInput } from '@/components/app/form'
import { SearchBar } from '@/components/app/primitives'
import { api } from '@/lib/api'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

export function PublicationsPage() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') ?? '')
  const year = params.get('year') ?? ''
  const kbkId = params.get('kbk') ?? ''
  const source = params.get('source') ?? ''
  const scopus = params.get('scopus') === '1'
  const featured = params.get('featured') === '1'

  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })

  const { data, isLoading, isError, refetch, error } = useQuery({
    queryKey: ['public', 'publications', { search, year, kbkId, source, scopus, featured }],
    queryFn: () =>
      api.public.publications({
        search: search || undefined,
        year: year || undefined,
        kbk_id: kbkId || undefined,
        source: source || undefined,
        scopus: scopus ? 1 : undefined,
        featured: featured ? 1 : undefined,
      }),
  })

  useEffect(() => {
    setSearch(params.get('search') ?? '')
  }, [params])

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const years = data?.meta.years?.length
    ? data.meta.years
    : Array.from({ length: 7 }, (_, index) => new Date().getFullYear() - index)

  return (
    <div className="bg-[#F8F9FF]">
      <section className="border-b border-[#DDE2EB] bg-gradient-to-b from-[#BFE8FF] via-[#E6F5FF] to-[#F8F9FF]">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <p className="text-[12px] font-semibold tracking-[0.08em] text-[#5C6573] uppercase">Katalog</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[36px] font-extrabold tracking-tight text-[#181C21] sm:text-[44px]">Publikasi Ilmiah</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#414752]">Kumpulan karya ilmiah terindeks SINTA, Google Scholar, dan Scopus.</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-6 py-8">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <aside className="rounded-[24px] border border-[#C1C7D4]/40 bg-white p-5 lg:sticky lg:top-24">
          <p className="text-[12px] font-semibold text-[#00559A]">Filter Publikasi</p>
          <div className="mt-4 space-y-4">
            <div><p className="mb-1.5 text-xs font-semibold text-[#181C21]">Pencarian</p><SearchBar value={search} onChange={(value) => { setSearch(value); updateParam('search', value) }} placeholder="Judul atau jurnal…" /></div>
            <div><p className="mb-1.5 text-xs font-semibold text-[#181C21]">Tahun</p><SelectInput value={year || 'all'} onValueChange={(value) => updateParam('year', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua tahun' }, ...years.map((item) => ({ value: String(item), label: String(item) }))]} /></div>
            <div><p className="mb-1.5 text-xs font-semibold text-[#181C21]">KBK</p><SelectInput value={kbkId || 'all'} onValueChange={(value) => updateParam('kbk', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua KBK' }, ...(kbks?.data.map((kbk) => ({ value: String(kbk.id), label: kbk.name })) ?? [])]} /></div>
            <div><p className="mb-1.5 text-xs font-semibold text-[#181C21]">Sumber</p><SelectInput value={source || 'all'} onValueChange={(value) => updateParam('source', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua sumber' }, { value: 'sinta', label: 'SINTA' }, { value: 'scholar', label: 'Google Scholar' }, { value: 'manual', label: 'Input manual' }]} /></div>
            <div className="border-t border-[#ECEEF5] pt-4">
              <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#414752]"><Filter className="size-3.5" aria-hidden="true" /> Penanda</p>
              <div className="flex flex-wrap gap-2">
                <ToggleChip active={scopus} onClick={() => updateParam('scopus', scopus ? '' : '1')}>Scopus</ToggleChip>
                <ToggleChip active={featured} onClick={() => updateParam('featured', featured ? '' : '1')}>Unggulan</ToggleChip>
              </div>
            </div>
          </div>
        </aside>
        <div>

          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-[14px] text-[#414752]"><span className="font-semibold text-[#181C21]">{formatNumber(data?.meta.total ?? 0)}</span> karya ditemukan</p>
          </div>
          {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <div className="bento-card p-5"><LoadingRows count={6} /></div>
        ) : data?.data.length ? (
          <div className="space-y-3">
            {data.data.map((publication) => (
              <article
                key={publication.id}
                className="bento-card bento-card-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-start"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E9F3FC] text-[#00559A]">
                  <BookOpen className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SourceBadge source={publication.source} />
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#414752]">
                      {publication.year}
                    </span>
                    {publication.sinta_tier ? (
                      <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#00559A]">
                        SINTA {publication.sinta_tier}
                      </span>
                    ) : null}
                    {publication.is_scopus ? (
                      <span className="rounded-full bg-[#E8F7F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                        Scopus
                      </span>
                    ) : null}
                    {publication.is_featured ? (
                      <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                        Unggulan
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-[15px] leading-snug font-bold text-[#181C21]">
                    {publication.link ? (
                      <a
                        href={publication.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-start gap-1 hover:text-[#00559A]"
                      >
                        {publication.title}
                        <ExternalLink className="mt-0.5 size-3 shrink-0 opacity-50" />
                      </a>
                    ) : (
                      publication.title
                    )}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[#414752]">
                    <Link
                      to={`/dosen/${publication.lecturer?.id}`}
                      className="font-semibold text-[#00559A] hover:underline"
                    >
                      {publication.lecturer?.display_name}
                    </Link>
                    <span className="text-[#D1D5DB]">·</span>
                    <span>{publication.venue}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end">
                  <div className="rounded-xl bg-[#F8F9FF] px-3 py-1.5 text-center">
                    <p className="flex items-center justify-center gap-1 text-[9px] font-semibold text-[#5C6573] uppercase">
                      <Quote className="size-2.5" /> Sitasi
                    </p>
                    <p className="text-base font-semibold text-[#181C21]">
                      {publication.citations}
                    </p>
                  </div>
                  {publication.lecturer?.kbk ? (
                    <span
                      className="hidden items-center gap-1 rounded-md px-2 py-0.5 text-[9.5px] font-semibold sm:inline-flex"
                      style={{
                        backgroundColor: `${publication.lecturer.kbk.color_tag}14`,
                        color: publication.lecturer.kbk.color_tag,
                      }}
                    >
                      {publication.lecturer.kbk.name}
                    </span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState icon={SearchX} title="Publikasi tidak ditemukan" description="Coba kosongkan sebagian filter atau gunakan kata kunci lain." />
        )}
        </div>
      </div>
      </div>
    </div>
  )
}

function ToggleChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-[40px] items-center rounded-full px-4 text-[12px] font-semibold transition-colors',
        active
          ? 'bg-[#00559A] text-white'
          : 'border border-[#C1C7D4]/60 bg-white text-[#414752] hover:bg-[#E9F3FC] hover:text-[#00559A]',
      )}
    >
      {children}
    </button>
  )
}
