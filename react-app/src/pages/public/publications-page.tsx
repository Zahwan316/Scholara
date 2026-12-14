import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import { BookOpen, ExternalLink, Filter, Quote, SearchX } from 'lucide-react'
import { PageHeader } from '@/components/brand/page-header'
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
    <div className="py-8">
      <PageHeader
        eyebrow="Repositori Ilmiah"
        title="Publikasi Dosen"
        subtitle="Kumpulan karya ilmiah terindeks SINTA, Google Scholar, dan Scopus."
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <aside className="rounded-lg border border-[#DDE2EB] bg-white p-4 lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5C6573] uppercase">Filter</p>
          <div className="mt-4 space-y-4">
            <div><p className="mb-1.5 text-xs font-medium text-[#2E3440]">Pencarian</p><SearchBar value={search} onChange={(value) => { setSearch(value); updateParam('search', value) }} placeholder="Judul atau jurnal…" /></div>
            <div><p className="mb-1.5 text-xs font-medium text-[#2E3440]">Tahun</p><SelectInput value={year || 'all'} onValueChange={(value) => updateParam('year', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua tahun' }, ...years.map((item) => ({ value: String(item), label: String(item) }))]} /></div>
            <div><p className="mb-1.5 text-xs font-medium text-[#2E3440]">KBK</p><SelectInput value={kbkId || 'all'} onValueChange={(value) => updateParam('kbk', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua KBK' }, ...(kbks?.data.map((kbk) => ({ value: String(kbk.id), label: kbk.name })) ?? [])]} /></div>
            <div><p className="mb-1.5 text-xs font-medium text-[#2E3440]">Sumber</p><SelectInput value={source || 'all'} onValueChange={(value) => updateParam('source', value === 'all' ? '' : value)} options={[{ value: 'all', label: 'Semua sumber' }, { value: 'sinta', label: 'SINTA' }, { value: 'scholar', label: 'Google Scholar' }, { value: 'manual', label: 'Input manual' }]} /></div>
            <div className="border-t border-[#E6E8EF] pt-3">
              <p className="mb-2 inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.12em] text-[#5C6573] uppercase"><Filter className="size-3" /> Penanda</p>
              <div className="flex flex-wrap gap-1.5">
                <ToggleChip active={scopus} onClick={() => updateParam('scopus', scopus ? '' : '1')}>Scopus</ToggleChip>
                <ToggleChip active={featured} onClick={() => updateParam('featured', featured ? '' : '1')}>Unggulan</ToggleChip>
              </div>
            </div>
          </div>
        </aside>
        <div>

          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm text-[#414752]"><span className="font-medium text-[#181C21]">{formatNumber(data?.meta.total ?? 0)}</span> karya ditemukan</p>
          </div>
          {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <div className="bento-card p-4"><LoadingRows count={6} /></div>
        ) : data?.data.length ? (
          <div className="overflow-hidden rounded-lg border border-[#DDE2EB] bg-white">
            {data.data.map((publication) => (
              <article
                key={publication.id}
                className="bento-card bento-card-hover flex flex-col gap-3 p-4 sm:flex-row sm:items-start"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F3FC] text-[#00559A]">
                  <BookOpen className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SourceBadge source={publication.source} />
                    <span className="text-[10px] font-semibold text-[#5C6573]">
                      {publication.year}
                    </span>
                    {publication.sinta_tier ? (
                      <span className="rounded-md bg-[#E9F3FC] px-2 py-0.5 text-[9px] font-medium text-[#00559A]">
                        SINTA {publication.sinta_tier}
                      </span>
                    ) : null}
                    {publication.is_scopus ? (
                      <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[9px] font-bold text-[#0369A1]">
                        SCOPUS
                      </span>
                    ) : null}
                    {publication.is_featured ? (
                      <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-bold text-[#92400E]">
                        UNGGULAN
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-1.5 text-[13px] leading-snug font-semibold text-[#181C21]">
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
      onClick={onClick}
      className={cn(
        'rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors',
        active
          ? 'bg-[#E9F3FC] text-[#00559A]'
          : 'border border-[#DDE2EB] bg-white text-[#414752] hover:text-[#00559A]',
      )}
    >
      {children}
    </button>
  )
}
