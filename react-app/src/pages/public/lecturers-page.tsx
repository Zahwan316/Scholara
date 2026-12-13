import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { SearchX, SlidersHorizontal, Users } from 'lucide-react'
import { PageHeader } from '@/components/brand/page-header'
import { EmptyState, ErrorState, LoadingGrid } from '@/components/brand/states'
import { SearchBar } from '@/components/app/primitives'
import { SelectInput } from '@/components/app/form'
import { LecturerCard } from '@/components/app/lecturer-card'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'

const sortOptions = [
  { value: 'sinta', label: 'SINTA tertinggi' },
  { value: 'citations', label: 'Sitasi terbanyak' },
  { value: 'name', label: 'NIDN' },
]

export function LecturersPage() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') ?? '')
  const kbkId = params.get('kbk') ?? ''
  const year = params.get('year') ?? ''
  const sort = params.get('sort') ?? 'sinta'

  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const { data: stats } = useQuery({ queryKey: ['public', 'stats'], queryFn: api.public.stats })
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['public', 'lecturers', { search, kbkId, year, sort }],
    queryFn: () =>
      api.public.lecturers({
        search: search || undefined,
        kbk_id: kbkId || undefined,
        year: year || undefined,
        sort,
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

  const years = Array.from({ length: 7 }, (_, index) => new Date().getFullYear() - index)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Direktori Akademik"
        title="Direktori Dosen"
        subtitle="Telusuri profil, bidang keahlian, dan rekam jejak riset dosen Ilmu Komputer."
      />

      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#EAECF2] bg-white p-3 shadow-[0_8px_24px_rgba(17,24,39,0.04)] lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value)
              updateParam('search', value)
            }}
            placeholder="Cari nama dosen, NIDN, bidang keahlian, atau judul publikasi…"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-[170px]">
            <SelectInput
              value={sort}
              onValueChange={(value) => updateParam('sort', value)}
              options={sortOptions}
            />
          </div>
          <div className="w-[150px]">
            <SelectInput
              value={year || 'all'}
              onValueChange={(value) => updateParam('year', value === 'all' ? '' : value)}
              placeholder="Semua tahun"
              options={[
                { value: 'all', label: 'Semua tahun' },
                ...years.map((item) => ({ value: String(item), label: `Tahun ${item}` })),
              ]}
            />
          </div>
          <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F8F9FD] px-3 text-[11px] font-semibold text-[#6B7280]">
            <Users className="size-3.5" /> {data?.meta.total ?? 0} dosen
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => updateParam('kbk', '')}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors',
            !kbkId
              ? 'bg-[#F1F0FE] text-[#4338CA]'
              : 'border border-[#EAECF2] bg-white text-[#6B7280] hover:text-[#4338CA]',
          )}
        >
          <SlidersHorizontal className="size-3" /> Semua KBK
        </button>
        {kbks?.data.map((kbk) => (
          <button
            key={kbk.id}
            type="button"
            onClick={() => updateParam('kbk', String(kbk.id))}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors',
              kbkId === String(kbk.id)
                ? 'text-[#111827]'
                : 'border border-[#EAECF2] bg-white text-[#6B7280] hover:text-[#111827]',
            )}
            style={
              kbkId === String(kbk.id)
                ? { backgroundColor: `${kbk.color_tag}18`, color: kbk.color_tag }
                : undefined
            }
          >
            <span className="size-1.5 rounded-full" style={{ backgroundColor: kbk.color_tag }} />
            {kbk.name}
            <span className="text-[10px] opacity-70">{kbk.lecturers_count}</span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <LoadingGrid count={6} />
        ) : data?.data.length ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {data.data.map((lecturer) => (
              <LecturerCard key={lecturer.id} lecturer={lecturer} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="Dosen tidak ditemukan"
            description="Coba ubah kata kunci pencarian atau pilih filter KBK/tahun lain."
          />
        )}
      </div>

      <p className="mt-6 text-center text-[10.5px] text-[#9CA3AF]">
        Menampilkan {data?.data.length ?? 0} dari {data?.meta.total ?? 0} dosen ·{' '}
        {stats?.totals.publications ?? 0} publikasi terindeks
      </p>
    </div>
  )
}
