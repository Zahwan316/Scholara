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
    <div className="py-8">
      <PageHeader
        eyebrow="Direktori Akademik"
        title="Direktori Dosen"
        subtitle="Telusuri profil, bidang keahlian, dan rekam jejak riset dosen Ilmu Komputer."
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
        <aside className="rounded-lg border border-[#DDE2EB] bg-white p-4 lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-[#5C6573] uppercase">Filter</p>
          <div className="mt-4 space-y-4">
            <div>
              <p className="mb-1.5 text-xs font-medium text-[#2E3440]">Pencarian</p>
              <SearchBar
                value={search}
                onChange={(value) => {
                  setSearch(value)
                  updateParam('search', value)
                }}
                placeholder="Nama, NIDN, keahlian…"
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-[#2E3440]">Urutkan</p>
              <SelectInput value={sort} onValueChange={(value) => updateParam('sort', value)} options={sortOptions} />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-[#2E3440]">Tahun publikasi</p>
              <SelectInput
                value={year || 'all'}
                onValueChange={(value) => updateParam('year', value === 'all' ? '' : value)}
                placeholder="Semua tahun"
                options={[{ value: 'all', label: 'Semua tahun' }, ...years.map((item) => ({ value: String(item), label: `Tahun ${item}` }))]}
              />
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-[#2E3440]">Kelompok bidang keahlian</p>
              <div className="flex flex-col gap-1">
                <button type="button" onClick={() => updateParam('kbk', '')}
                  className={cn('flex items-center justify-between rounded-md px-2.5 py-2 text-left text-[12px] transition-colors', !kbkId ? 'bg-[#E9F3FC] text-[#00559A]' : 'text-[#414752] hover:bg-[#F7F7F5] hover:text-[#181C21]')}>
                  <span className="flex items-center gap-2"><SlidersHorizontal className="size-3.5" /> Semua KBK</span>
                  <span className="text-[10px] text-[#5C6573]">{stats?.totals.lecturers ?? 0}</span>
                </button>
                {kbks?.data.map((kbk) => (
                  <button key={kbk.id} type="button" onClick={() => updateParam('kbk', String(kbk.id))}
                    className={cn('flex items-center justify-between rounded-md px-2.5 py-2 text-left text-[12px] transition-colors', kbkId === String(kbk.id) ? 'bg-[#E9F3FC] text-[#00559A]' : 'text-[#414752] hover:bg-[#F7F7F5] hover:text-[#181C21]')}>
                    <span className="flex items-center gap-2"><span className="size-1.5 rounded-full" style={{ backgroundColor: kbk.color_tag }} />{kbk.name}</span>
                    <span className="text-[10px] text-[#5C6573]">{kbk.lecturers_count}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div>

          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm text-[#414752]">Menampilkan <span className="font-medium text-[#181C21]">{data?.data.length ?? 0}</span> dari {data?.meta.total ?? 0} dosen</p>
            <p className="text-[11px] text-[#5C6573]">{stats?.totals.publications ?? 0} publikasi terindeks</p>
          </div>
          {isError ? (
            <ErrorState message={(error as Error)?.message} onRetry={() => void refetch()} />
          ) : isLoading ? (
            <LoadingGrid count={6} />
          ) : data?.data.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
              {data.data.map((lecturer) => (
                <LecturerCard key={lecturer.id} lecturer={lecturer} />
              ))}
            </div>
          ) : (
            <EmptyState icon={SearchX} title="Dosen tidak ditemukan" description="Coba ubah kata kunci pencarian atau pilih filter KBK/tahun lain." />
          )}
        </div>
      </div>
    </div>
  )
}
