import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { SearchX, Users } from 'lucide-react'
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
    <div className="bg-[#F8F9FF]">
      <section className="border-b border-[#C1C7D4]/40 bg-gradient-to-b from-[#BFE8FF] via-[#E6F5FF] to-[#F8F9FF]">
        <div className="mx-auto max-w-[1200px] px-6 py-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[12px] font-semibold text-[#00559A]">Direktori Akademik</p>
              <h1 className="mt-1.5 font-[family-name:var(--font-display)] text-[32px] leading-tight font-extrabold tracking-tight text-[#181C21] sm:text-[44px]">
                Direktori Dosen
              </h1>
              <p className="mt-2.5 max-w-2xl text-[15px] leading-6 text-[#414752]">
                Telusuri profil, bidang keahlian, SINTA ID, Google Scholar ID, dan rekam jejak
                publikasi dosen Departemen Pendidikan Ilmu Komputer.
              </p>
            </div>
            <SearchBar
              value={search}
              onChange={(value) => {
                setSearch(value)
                updateParam('search', value)
              }}
              placeholder="Cari nama, NIDN, keahlian..."
              className="w-full md:w-80"
            />
          </div>

          <div
            className="mt-6 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-[24px] bg-white p-1.5 shadow-sm ring-1 ring-[#C1C7D4]/40 sm:rounded-full"
            role="tablist"
            aria-label="Filter kelompok bidang keahlian"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!kbkId}
              onClick={() => updateParam('kbk', '')}
              className={cn(
                'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors',
                !kbkId
                  ? 'bg-[#00559A] text-white'
                  : 'text-[#414752] hover:bg-[#F2F3FB] hover:text-[#181C21]',
              )}
            >
              Semua KBK
              <span className="font-[family-name:var(--font-mono)] text-[11px] opacity-80">
                {stats?.totals.lecturers ?? 0}
              </span>
            </button>
            {kbks?.data.map((kbk) => (
              <button
                key={kbk.id}
                type="button"
                role="tab"
                aria-selected={kbkId === String(kbk.id)}
                onClick={() => updateParam('kbk', String(kbk.id))}
                className={cn(
                  'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors',
                  kbkId === String(kbk.id)
                    ? 'bg-[#00559A] text-white'
                    : 'text-[#414752] hover:bg-[#F2F3FB] hover:text-[#181C21]',
                )}
              >
                <span
                  className="size-2 rounded-full"
                  style={{
                    backgroundColor: kbkId === String(kbk.id) ? '#FFFFFF' : kbk.color_tag,
                  }}
                  aria-hidden="true"
                />
                {kbk.name}
                <span className="font-[family-name:var(--font-mono)] text-[11px] opacity-80">
                  {kbk.lecturers_count ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <div className="mb-6 flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#414752]">
            <span>
              Menampilkan <strong className="text-[#181C21]">{data?.data.length ?? 0}</strong> dari{' '}
              {data?.meta.total ?? 0} dosen
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#5C6573]">
              <Users className="size-4" aria-hidden="true" />
              {stats?.totals.publications ?? 0} publikasi terindeks
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-44">
              <SelectInput
                value={sort}
                onValueChange={(value) => updateParam('sort', value)}
                options={sortOptions}
              />
            </div>
            <div className="w-40">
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
          </div>
        </div>

        {isError ? (
          <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
        ) : isLoading ? (
          <LoadingGrid count={6} />
        ) : data?.data.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.data.map((lecturer) => (
              <LecturerCard key={lecturer.id} lecturer={lecturer} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="Dosen tidak ditemukan"
            description="Coba ubah kata kunci pencarian atau pilih filter KBK dan tahun lain."
          />
        )}
      </div>
    </div>
  )
}
