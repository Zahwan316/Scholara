import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, ClipboardList, MessageSquareText, RotateCcw, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard } from '@/components/brand/bento-card'
import { StatusPill } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { TextArea } from '@/components/app/form'
import { SearchBar } from '@/components/app/primitives'
import { api, getErrorMessage } from '@/lib/api'
import type { Application, ApplicationStatus } from '@/lib/types'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

const statusOptions: Array<{ value: ApplicationStatus; label: string; tone: string }> = [
  { value: 'menunggu', label: 'Menunggu', tone: 'bg-[#FEF3C7] text-[#92400E]' },
  { value: 'disetujui', label: 'Setujui', tone: 'bg-[#CCFBF1] text-[#0F766E]' },
  { value: 'revisi', label: 'Minta Revisi', tone: 'bg-[#E0E7FF] text-[#3730A3]' },
  { value: 'ditolak', label: 'Tolak', tone: 'bg-[#FECACA] text-[#991B1B]' },
]

export function DosenApplicationsPage() {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Application | null>(null)
  const [status, setStatus] = useState<ApplicationStatus>('menunggu')
  const [note, setNote] = useState('')
  const [saving, setSaving] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['dosen', 'applications'],
    queryFn: () => api.dosen.applications(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((application) => {
      const matchesStatus = filter === 'all' || application.status === filter
      const matchesSearch =
        !keyword ||
        (application.student?.name ?? '').toLowerCase().includes(keyword) ||
        (application.student?.nim ?? '').toLowerCase().includes(keyword) ||
        (application.topic?.title ?? '').toLowerCase().includes(keyword)
      return matchesStatus && matchesSearch
    })
  }, [data, filter, search])

  const counts = useMemo(() => {
    const rows = data?.data ?? []
    return {
      all: rows.length,
      menunggu: rows.filter((row) => row.status === 'menunggu').length,
      disetujui: rows.filter((row) => row.status === 'disetujui').length,
      revisi: rows.filter((row) => row.status === 'revisi').length,
      ditolak: rows.filter((row) => row.status === 'ditolak').length,
    }
  }, [data])

  const openReview = (application: Application) => {
    setSelected(application)
    setStatus(application.status)
    setNote(application.lecturer_note ?? '')
  }

  const save = async () => {
    if (!selected) return
    setSaving(true)
    try {
      await api.dosen.updateApplication(selected.id, {
        status,
        lecturer_note: note || undefined,
      })
      toast.success('Status pengajuan berhasil diperbarui.')
      setSelected(null)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['dosen'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (saveError) {
      toast.error(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Bimbingan Skripsi"
        title="Pengajuan Mahasiswa"
        subtitle="Tinjau minat mahasiswa pada topik Anda, setujui, minta revisi, atau tolak dengan catatan."
      />

      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#EAECF2] bg-white p-2 shadow-[0_8px_24px_rgba(17,24,39,0.04)]">
        {[
          { key: 'all', label: 'Semua', count: counts.all },
          { key: 'menunggu', label: 'Menunggu', count: counts.menunggu },
          { key: 'disetujui', label: 'Disetujui', count: counts.disetujui },
          { key: 'revisi', label: 'Revisi', count: counts.revisi },
          { key: 'ditolak', label: 'Ditolak', count: counts.ditolak },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-colors',
              filter === item.key
                ? 'bg-[#F1F0FE] text-[#4338CA]'
                : 'text-[#6B7280] hover:bg-[#F6F7FB]',
            )}
          >
            {item.label}
            <span
              className={cn(
                'rounded-full px-1.5 text-[10px] font-bold',
                filter === item.key ? 'bg-white text-[#4338CA]' : 'bg-[#F3F4F6] text-[#6B7280]',
              )}
            >
              {item.count}
            </span>
          </button>
        ))}
        <div className="ml-auto w-full sm:w-64">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Cari mahasiswa atau topik…"
          />
        </div>
      </div>

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <BentoCard className="p-5">
          <LoadingRows count={5} />
        </BentoCard>
      ) : filtered.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {filtered.map((application) => (
            <BentoCard key={application.id} className="p-4" hover>
              <div className="flex items-start gap-3">
                <PersonAvatar name={application.student?.name ?? 'Mahasiswa'} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-extrabold text-[#111827]">
                        {application.student?.name}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF]">
                        NIM {application.student?.nim ?? '—'} · {application.student?.email}
                      </p>
                    </div>
                    <StatusPill status={application.status} />
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#374151]">
                    {application.topic?.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                    {application.proposal_summary}
                  </p>
                  {application.lecturer_note ? (
                    <p className="mt-2 rounded-lg bg-[#F8F9FD] px-2.5 py-1.5 text-[10px] leading-relaxed text-[#4B5563]">
                      <MessageSquareText className="mr-1 inline size-3 text-[#6366F1]" />
                      {application.lecturer_note}
                    </p>
                  ) : null}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[9.5px] text-[#9CA3AF]">
                      Diajukan {formatDate(application.submitted_at, true)}
                    </span>
                    <Button
                      variant="outline"
                      onClick={() => openReview(application)}
                      className="h-7 rounded-full border-[#EAECF2] px-3 text-[10.5px] font-bold"
                    >
                      Tinjau Pengajuan
                    </Button>
                  </div>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title="Tidak ada pengajuan"
          description="Belum ada pengajuan minat mahasiswa pada filter ini."
        />
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base">Tinjau Pengajuan</DialogTitle>
            <DialogDescription className="text-xs">
              {selected?.student?.name} · {selected?.topic?.title}
            </DialogDescription>
          </DialogHeader>

          {selected ? (
            <div className="space-y-3.5">
              <div className="rounded-xl bg-[#F8F9FD] p-3">
                <p className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Ringkasan Rencana
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-[#374151]">
                  {selected.proposal_summary}
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-[11.5px] font-semibold text-[#374151]">Keputusan</p>
                <div className="grid grid-cols-2 gap-2">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setStatus(option.value)}
                      className={cn(
                        'flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-semibold transition-all',
                        status === option.value
                          ? 'border-[#7C6FF6] bg-[#F8F7FF] text-[#4338CA]'
                          : 'border-[#EAECF2] bg-white text-[#6B7280] hover:border-[#D6D9E6]',
                      )}
                    >
                      {option.value === 'disetujui' ? (
                        <CheckCircle2 className="size-3.5" />
                      ) : option.value === 'revisi' ? (
                        <RotateCcw className="size-3.5" />
                      ) : option.value === 'ditolak' ? (
                        <XCircle className="size-3.5" />
                      ) : (
                        <ClipboardList className="size-3.5" />
                      )}
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11.5px] font-semibold text-[#374151]">
                  Catatan untuk mahasiswa
                </p>
                <TextArea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  rows={4}
                  placeholder="Contoh: Silakan lengkapi studi literatur dan ajukan kembali."
                />
              </div>
            </div>
          ) : null}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setSelected(null)}
              className="h-9 rounded-full text-xs"
            >
              Batal
            </Button>
            <Button
              onClick={() => void save()}
              disabled={saving}
              className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white hover:opacity-95"
            >
              {saving ? 'Menyimpan…' : 'Simpan Keputusan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
