import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  RefreshCw,
  ServerCog,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { StatusPill } from '@/components/brand/status-pill'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { SyncButton } from '@/components/app/sync-button'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatNumber, relativeTime, statusLabels } from '@/lib/format'
import type { SyncLog, SyncQueue } from '@/lib/types'
import { cn } from '@/lib/utils'

const queueMeta: Array<{
  key: keyof SyncQueue
  title: string
  description: string
  tone: 'rose' | 'amber' | 'teal'
  icon: typeof Clock
}> = [
  {
    key: 'perlu_sync',
    title: 'Perlu Sinkronisasi',
    description: 'Belum pernah sync atau data sudah kedaluwarsa (>30 hari).',
    tone: 'rose',
    icon: AlertTriangle,
  },
  {
    key: 'terjadwal',
    title: 'Terjadwal',
    description: 'Data berumur 14–30 hari dan masuk antrean pembaruan.',
    tone: 'amber',
    icon: Clock,
  },
  {
    key: 'terverifikasi',
    title: 'Terverifikasi',
    description: 'Data baru disinkronkan dalam 14 hari terakhir.',
    tone: 'teal',
    icon: CheckCircle2,
  },
]

export function AdminSyncPage() {
  const queryClient = useQueryClient()
  const [source, setSource] = useState<'both' | 'sinta' | 'scholar'>('both')
  const [runningAll, setRunningAll] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'sync'],
    queryFn: api.admin.syncStatus,
  })
  const { data: logsData } = useQuery({
    queryKey: ['admin', 'sync', 'logs'],
    queryFn: api.admin.syncLogs,
  })

  const logs = useMemo<SyncLog[]>(() => logsData?.data ?? data?.logs ?? [], [logsData, data])
  const successCount = logs.filter((log) => log.status === 'success').length
  const errorCount = logs.filter((log) => log.status === 'error').length

  const runAll = async () => {
    setRunningAll(true)
    const toastId = toast.loading('Menyinkronkan seluruh dosen…')
    try {
      const result = await api.admin.syncAll(source)
      const summary = result.summary as { added?: number; updated?: number; errors?: number }
      toast.success('Antrean sinkronisasi selesai.', {
        id: toastId,
        description: `${summary.added ?? 0} publikasi baru · ${summary.updated ?? 0} diperbarui${
          summary.errors ? ` · ${summary.errors} gagal` : ''
        }`,
      })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (runError) {
      toast.error('Sinkronisasi massal gagal.', {
        id: toastId,
        description: getErrorMessage(runError),
      })
    } finally {
      setRunningAll(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Integrasi Data Eksternal"
        title="Sinkronisasi SINTA & Google Scholar"
        subtitle="Tarik publikasi dan metrik terbaru. Halaman publik tetap membaca cache lokal."
        actions={
          <>
            <div className="flex items-center gap-1 rounded-full border border-[#EAECF2] bg-white p-0.5">
              {(['both', 'sinta', 'scholar'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSource(item)}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-[11px] font-semibold capitalize',
                    source === item
                      ? 'bg-[#F1F0FE] text-[#4338CA]'
                      : 'text-[#6B7280] hover:text-[#4338CA]',
                  )}
                >
                  {item === 'both' ? 'Keduanya' : item}
                </button>
              ))}
            </div>
            <Button
              onClick={() => void runAll()}
              disabled={runningAll}
              className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
            >
              <RefreshCw className={cn('size-3.5', runningAll && 'animate-spin')} />
              {runningAll ? 'Menyinkronkan…' : 'Sync Semua Dosen'}
            </Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryTile
          icon={ServerCog}
          tone="indigo"
          label="Mode Integrasi"
          value={(data?.mode ?? 'demo').toUpperCase()}
          note={
            data?.mode === 'demo'
              ? 'Data sintetis untuk demonstrasi'
              : 'Scraping SINTA & SerpApi Scholar'
          }
        />
        <SummaryTile
          icon={Database}
          tone="teal"
          label="Total Log"
          value={formatNumber(logs.length)}
          note="50 aktivitas terakhir"
        />
        <SummaryTile
          icon={CheckCircle2}
          tone="violet"
          label="Berhasil"
          value={formatNumber(successCount)}
          note="Sinkronisasi tanpa kendala"
        />
        <SummaryTile
          icon={XCircle}
          tone="amber"
          label="Gagal"
          value={formatNumber(errorCount)}
          note="Cache lama tetap dipertahankan"
        />
      </div>

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading || !data ? (
        <div className="grid gap-3 xl:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <BentoCard key={item} className="p-5">
              <LoadingRows count={3} />
            </BentoCard>
          ))}
        </div>
      ) : (
        <div className="grid gap-3 xl:grid-cols-3">
          {queueMeta.map((meta) => {
            const list = data.sync_queue[meta.key] ?? []
            return (
              <BentoCard key={meta.key} className="p-4 sm:p-5">
                <CardHeading
                  title={meta.title}
                  subtitle={meta.description}
                  icon={<meta.icon className="size-4" />}
                  action={
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-[10px] font-bold',
                        meta.tone === 'rose' && 'bg-[#FEE2E2] text-[#991B1B]',
                        meta.tone === 'amber' && 'bg-[#FEF3C7] text-[#92400E]',
                        meta.tone === 'teal' && 'bg-[#CCFBF1] text-[#0F766E]',
                      )}
                    >
                      {list.length} dosen
                    </span>
                  }
                />
                <div className="mt-4 space-y-2">
                  {list.length ? (
                    list.slice(0, 5).map((lecturer) => (
                      <div
                        key={lecturer.id}
                        className="flex items-center gap-2 rounded-xl border border-[#F0F2F8] p-2"
                      >
                        <PersonAvatar
                          name={lecturer.display_name}
                          src={lecturer.photo_url}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-bold text-[#111827]">
                            {lecturer.display_name}
                          </p>
                          <p className="truncate text-[9.5px] text-[#9CA3AF]">
                            {relativeTime(lecturer.last_synced_at)} ·{' '}
                            {lecturer.kbk?.name ?? 'Tanpa KBK'}
                          </p>
                        </div>
                        <SyncButton
                          lecturerId={lecturer.id}
                          source={source}
                          label="Sync"
                          variant="outline"
                        />
                      </div>
                    ))
                  ) : (
                    <p className="rounded-xl bg-[#F8F9FD] px-3 py-6 text-center text-[10.5px] text-[#9CA3AF]">
                      Tidak ada dosen pada kategori ini.
                    </p>
                  )}
                  {list.length > 5 ? (
                    <p className="text-center text-[10px] font-semibold text-[#9CA3AF]">
                      +{list.length - 5} dosen lainnya
                    </p>
                  ) : null}
                </div>
              </BentoCard>
            )
          })}
        </div>
      )}

      <BentoCard className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F2F8] px-4 py-3">
          <CardHeading
            title="Riwayat Sinkronisasi"
            subtitle="Pemantauan hasil integrasi data akademik terbaru"
            icon={<Sparkles className="size-4" />}
          />
          <span className="text-[10.5px] font-semibold text-[#9CA3AF]">
            Diperbarui {relativeTime(logs[0]?.created_at)}
          </span>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-[#F0F2F8] hover:bg-transparent">
                <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Dosen
                </TableHead>
                <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Sumber
                </TableHead>
                <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Status
                </TableHead>
                <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Hasil
                </TableHead>
                <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                  Waktu
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length ? (
                logs.slice(0, 20).map((log) => (
                  <TableRow key={log.id} className="border-[#F6F7FB]">
                    <TableCell>
                      <p className="text-[11.5px] font-bold text-[#111827]">{log.lecturer_name}</p>
                      <p className="max-w-md truncate text-[10px] text-[#9CA3AF]">{log.message}</p>
                    </TableCell>
                    <TableCell>
                      <span className="text-[10.5px] font-semibold text-[#4B5563]">
                        {statusLabels[log.source] ?? log.source.toUpperCase()}
                      </span>
                    </TableCell>
                    <TableCell>
                      <StatusPill status={log.status} />
                    </TableCell>
                    <TableCell>
                      <span className="text-[10.5px] text-[#6B7280]">
                        +{log.publications_added} baru · {log.publications_updated} update
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-[10.5px] text-[#6B7280]">
                        {formatDate(log.created_at, true)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="py-10 text-center text-xs text-[#9CA3AF]">
                    Belum ada riwayat sinkronisasi.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </BentoCard>
    </div>
  )
}

function SummaryTile({
  icon: Icon,
  tone,
  label,
  value,
  note,
}: {
  icon: typeof Database
  tone: 'indigo' | 'teal' | 'violet' | 'amber'
  label: string
  value: string
  note: string
}) {
  const tones = {
    indigo: 'bg-[#EEF2FF] text-[#6366F1]',
    teal: 'bg-[#E6FBFB] text-[#0E9F9F]',
    violet: 'bg-[#F3E8FF] text-[#7E22CE]',
    amber: 'bg-[#FEF3C7] text-[#B45309]',
  }
  return (
    <BentoCard className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-wide text-[#9CA3AF] uppercase">
          {label}
        </span>
        <span className={cn('flex size-7 items-center justify-center rounded-lg', tones[tone])}>
          <Icon className="size-3.5" />
        </span>
      </div>
      <p className="mt-2 text-xl font-extrabold tracking-tight text-[#111827]">{value}</p>
      <p className="mt-0.5 text-[10px] text-[#9CA3AF]">{note}</p>
    </BentoCard>
  )
}
