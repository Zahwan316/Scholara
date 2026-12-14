import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, CalendarDays, Newspaper, SearchX, UserRound } from 'lucide-react'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { SearchBar } from '@/components/app/primitives'
import { api } from '@/lib/api'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

export function NewsPage() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') ?? '')
  const category = params.get('category') ?? ''

  const { data, isLoading, isError, refetch, error } = useQuery({
    queryKey: ['public', 'news', { search, category }],
    queryFn: () =>
      api.public.news({ search: search || undefined, category: category || undefined }),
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
          <p className="text-[12px] font-semibold tracking-[0.08em] text-[#5C6573] uppercase">Kabar</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[36px] font-extrabold tracking-tight text-[#181C21] sm:text-[44px]">Berita Riset</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#414752]">Pengumuman dan agenda kegiatan Departemen Pendidikan Ilmu Komputer UPI.</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-6 py-8">
      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={(value) => {
            setSearch(value)
            updateParam('search', value)
          }}
          placeholder="Cari berita riset…"
          className="flex-1"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => updateParam('category', '')}
            className={cn(
              'inline-flex min-h-[40px] items-center rounded-full px-4 text-[12px] font-semibold transition-colors',
              !category
                ? 'bg-[#00559A] text-white'
                : 'border border-[#C1C7D4]/60 bg-white text-[#414752] hover:bg-[#E9F3FC] hover:text-[#00559A]',
            )}
          >
            Semua
          </button>
          {data?.meta.categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => updateParam('category', item)}
              className={cn(
                'inline-flex min-h-[40px] items-center rounded-full px-4 text-[12px] font-semibold transition-colors',
                category === item
                  ? 'bg-[#00559A] text-white'
                  : 'border border-[#C1C7D4]/60 bg-white text-[#414752] hover:bg-[#E9F3FC] hover:text-[#00559A]',
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <div className="bento-card p-4">
            <LoadingRows count={4} />
          </div>
        ) : data?.data.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.data.map((item, index) => (
              <Link
                key={item.id}
                to={`/berita/${item.id}`}
                className={cn(
                  'bento-card bento-card-hover flex flex-col p-6',
                  index === 0 && 'md:col-span-2 xl:col-span-2',
                )}
              >
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#414752]">
                  <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[#00559A]">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3.5" aria-hidden="true" /> {formatDate(item.published_at)}
                  </span>
                </div>
                <h3
                  className={cn(
                    'mt-3 font-[family-name:var(--font-display)] font-bold tracking-tight text-[#181C21]',
                    index === 0 ? 'text-[22px] sm:text-[26px]' : 'text-[18px]',
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    'mt-2 flex-1 leading-6 text-[#414752]',
                    index === 0 ? 'line-clamp-4 text-[14px]' : 'line-clamp-3 text-[13px]',
                  )}
                >
                  {item.content}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#ECEEF5] pt-3.5 text-[12px]">
                  <span className="flex items-center gap-1.5 font-medium text-[#414752]">
                    <UserRound className="size-3.5" aria-hidden="true" /> {item.author ?? 'Prodi Ilmu Komputer'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#00559A]">
                    Baca artikel <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="Berita tidak ditemukan"
            description="Coba kata kunci lain atau pilih kategori berbeda."
          />
        )}
      </div>
      </div>
    </div>
  )
}

export function NewsDetailPage() {
  const { id } = useParams()
  const { data, isLoading, isError, refetch, error } = useQuery({
    queryKey: ['public', 'news', id],
    queryFn: () => api.public.newsDetail(id as string),
    enabled: Boolean(id),
  })

  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
      </div>
    )
  }

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="bento-card h-64 animate-pulse" />
      </div>
    )
  }

  const news = data.data

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <Link
        to="/berita"
        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#414752] hover:text-[#00559A]"
      >
        <ArrowLeft className="size-3.5" /> Semua berita
      </Link>
      <div className="bento-card mt-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold text-[#5C6573]">
          <span className="rounded-md bg-[#E9F3FC] px-2.5 py-1 text-[#00559A]">
            {news.category}
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" /> {formatDate(news.published_at)}
          </span>
          <span className="flex items-center gap-1">
            <UserRound className="size-3.5" /> {news.author ?? 'Prodi Ilmu Komputer'}
          </span>
        </div>
        <h1 className="mt-3 text-2xl leading-tight font-semibold tracking-tight text-[#181C21] sm:text-[28px]">
          {news.title}
        </h1>
        <div className="mt-4 h-px bg-[#DDE2EB]" />
        <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-[#2E3440]">
          {news.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2 rounded-xl bg-[#F8F9FF] p-3 text-[11px] text-[#414752]">
          <Newspaper className="size-4 shrink-0 text-[#00559A]" />
          Berita ini dipublikasikan oleh staf prodi melalui portal Scholara.
        </div>
      </div>
    </article>
  )
}
