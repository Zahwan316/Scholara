import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ClipboardList, MessageSquareText, Search, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard } from '@/components/brand/bento-card'
import { StatusPill } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/app/primitives'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate } from '@/lib/format'
import type { Application } from '@/lib/types'
import { cn } from '@/lib/utils'

export function MahasiswaApplicationsPage() {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState('all')
  const [cancelling, setCancelling] = useState<Application | null>(null)
  const [cancelLoading, setCancelLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['mahasiswa', 'applications'],
    queryFn: () => api.mahasiswa.applications(),
  })

  const rows = data?.data ?? []
  const counts = useMemo(
    () => ({
      all: rows.length,
      menunggu: rows.filter((row) => row.status === 'menunggu').length,
      disetujui: rows.filter((row) => row.status === 'disetujui').length,
      revisi: rows.filter((row) => row.status === 'revisi').length,
      ditolak: rows.filter((row) => row.status === 'ditolak').length,
    }),
    [rows],
  )
  const filtered = rows.filter((row) => filter === 'all' || row.status === filter)

  const cancel = async () => {
    if (!cancelling) return
    setCancelLoading(true)
    try {
      await api.mahasiswa.cancelApplication(cancelling.id)
      toast.success('Pengajuan berhasil dibatalkan.')
      setCancelling(null)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['mahasiswa'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (cancelError) {
      toast.error(getErrorMessage(cancelError))
    } finally {
      setCancelLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Bimbingan Skripsi"
        title="Status Pengajuan"
        subtitle="Pantau keputusan dosen dan catatan revisi untuk setiap pengajuan minat topik."
        actions={
          <Link
            to="/mahasiswa-area/topik"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)]"
          >
            <Search className="size-3.5" /> Cari Topik Baru
          </Link>
        }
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
      </div>

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <BentoCard className="p-5">
          <LoadingRows count={4} />
        </BentoCard>
      ) : filtered.length ? (
        <div className="space-y-3">
          {filtered.map((application) => (
            <BentoCard key={application.id} className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <PersonAvatar
                  name={application.topic?.lecturer?.display_name ?? 'Dosen'}
                  src={application.topic?.lecturer?.photo_url}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-[12.5px] leading-snug font-extrabold text-[#111827]">
                        {application.topic?.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#9CA3AF]">
                        {application.topic?.lecturer?.display_name} ·{' '}
                        {application.topic?.lecturer?.kbk?.name ?? 'Tanpa KBK'}
                      </p>
                    </div>
                    <StatusPill status={application.status} />
                  </div>

                  <div className="mt-2 rounded-xl bg-[#F8F9FD] px-3 py-2">
                    <p className="text-[9.5px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Ringkasan Rencana
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-relaxed text-[#4B5563]">
                      {application.proposal_summary}
                    </p>
                  </div>

                  {application.lecturer_note ? (
                    <div className="mt-2 rounded-xl border border-[#E0E7FF] bg-[#F8F7FF] px-3 py-2">
                      <p className="flex items-center gap-1 text-[9.5px] font-bold tracking-wide text-[#4338CA] uppercase">
                        <MessageSquareText className="size-3" /> Catatan Dosen
                      </p>
                      <p className="mt-0.5 text-[10.5px] leading-relaxed text-[#4B5563]">
                        {application.lecturer_note}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[9.5px] text-[#9CA3AF]">
                      Diajukan {formatDate(application.submitted_at, true)}
                    </span>
                    {application.status === 'menunggu' ? (
                      <Button
                        variant="outline"
                        onClick={() => setCancelling(application)}
                        className="h-7 rounded-full border-[#FECACA] px-3 text-[10.5px] font-bold text-[#B91C1C] hover:bg-[#FEF2F2]"
                      >
                        <Trash2 className="size-3" /> Batalkan
                      </Button>
                    ) : null}
                  </div>
                </div>
              </div>
            </BentoCard>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title="Belum ada pengajuan"
          description="Ajukan minat pada topik skripsi dosen untuk memulai proses bimbingan."
          action={
            <Link
              to="/mahasiswa-area/topik"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-[11px] font-bold text-white"
            >
              <Search className="size-3" /> Jelajahi Topik
            </Link>
          }
        />
      )}

      <ConfirmDialog
        open={Boolean(cancelling)}
        onOpenChange={(open) => !open && setCancelling(null)}
        title="Batalkan pengajuan ini?"
        description="Pengajuan akan dihapus dan Anda dapat mengajukan kembali topik yang sama."
        confirmLabel="Batalkan Pengajuan"
        loading={cancelLoading}
        onConfirm={() => void cancel()}
      />
    </div>
  )
}
