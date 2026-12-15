import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  Download,
  FileText,
  GraduationCap,
  Newspaper,
  Plus,
  Quote,
  RefreshCw,
  BookMarked,
  TrendingUp,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import { BentoCard, CardHeading, SectionTitle } from '@/components/brand/bento-card'
import { PersonAvatar } from '@/components/brand/avatar'
import { ProgressRow } from '@/components/brand/progress-row'
import { MetricStrip } from '@/components/brand/metric-tile'
import { StatusPill } from '@/components/brand/status-pill'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { QuickAction } from '@/components/brand/quick-action'
import { DashboardGreeting } from '@/components/layout/app-shell'
import { SyncAllButton } from '@/components/app/sync-all-button'
import { SyncButton } from '@/components/app/sync-button'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { firstName, formatDate, formatNumber, relativeTime, statusLabels } from '@/lib/format'
import type { Lecturer, SyncLog } from '@/lib/types'
import { cn } from '@/lib/utils'

export function AdminDashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: api.admin.dashboard,
  })

  const exportReport = async () => {
    try {
      await api.admin.exportReport()
      toast.success('Laporan akreditasi berhasil diunduh (CSV).')
    } catch (exportError) {
      toast.error(getErrorMessage(exportError))
    }
  }

  if (isError) {
    return <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
  }

  const overview = data?.overview
  const queue = data?.sync_queue

  return (
    <div className="space-y-8">
      <DashboardGreeting
        actions={
          <>
            <SyncAllButton label="Sinkronkan SINTA" />
            <QuickAction icon={Plus} label="Tambah Dosen" to="/admin/dosen?new=1" />
            <QuickAction icon={Download} label="Ekspor Akreditasi" onClick={() => void exportReport()} />
            <QuickAction icon={Newspaper} label="Kelola Berita" to="/admin/berita" />
          </>
        }
      />

      {isLoading || !data || !overview ? (
        <div className="grid gap-3 lg:grid-cols-2">
          <BentoCard className="p-5">
            <LoadingRows count={4} />
          </BentoCard>
          <BentoCard className="p-5">
            <LoadingRows count={3} />
          </BentoCard>
        </div>
      ) : (
        <>
          <MetricStrip
            columns={4}
            items={[
              {
                label: 'Total Dosen',
                value: overview.totals.lecturers,
                suffix: 'orang',
                icon: Users,
                tone: 'indigo',
                note: `${overview.totals.needs_sync} perlu sinkronisasi`,
              },
              {
                label: 'Publikasi',
                value: overview.totals.publications,
                suffix: 'karya',
                icon: BookOpen,
                tone: 'teal',
                note: `${overview.totals.scopus} Scopus · ${overview.totals.sinta_journal} SINTA 1-2`,
              },
              {
                label: 'Total Sitasi',
                value: overview.totals.citations,
                suffix: 'sitasi',
                icon: Quote,
                tone: 'amber',
                note: `h-index rata-rata ${overview.totals.h_index_avg}`,
              },
              {
                label: 'Rata-rata SINTA',
                value: overview.totals.avg_sinta_overall,
                icon: TrendingUp,
                tone: 'violet',
                note: `3 tahun: ${formatNumber(overview.totals.avg_sinta_3yr)}`,
              },
            ]}
          />

          <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Antrean Sinkronisasi & Publikasi"
                  subtitle={`${overview.totals.needs_sync} dosen perlu diperbarui datanya`}
                  icon={<RefreshCw className="size-4" />}
                  action={
                    <Link
                      to="/admin/sinkronisasi"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Kelola semua
                    </Link>
                  }
                />

                <div className="mt-4 space-y-4">
                  <SyncGroup
                    title="Perlu Sync"
                    tone="teal"
                    lecturers={queue?.perlu_sync ?? []}
                    empty="Semua dosen sudah tersinkron."
                  />
                  <SyncGroup
                    title="Terjadwal"
                    tone="amber"
                    lecturers={queue?.terjadwal ?? []}
                    empty="Tidak ada jadwal sinkronisasi."
                    collapsed
                  />
                  <SyncGroup
                    title="Terverifikasi"
                    tone="slate"
                    lecturers={queue?.terverifikasi ?? []}
                    empty="Belum ada dosen terverifikasi."
                    collapsed
                  />
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Target Publikasi Prodi"
                  subtitle={`Capaian tahun ${new Date().getFullYear()}`}
                  icon={<TrendingUp className="size-4" />}
                />
                <div className="mt-4 space-y-4">
                  {overview.progress.map((item) => (
                    <ProgressRow key={item.key} item={item} />
                  ))}
                </div>
              </BentoCard>
            </div>

            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Kelompok Bidang Keahlian"
                  subtitle="Distribusi dosen & publikasi"
                  icon={<Users className="size-4" />}
                  action={
                    <Link
                      to="/admin/kbk"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Kelola
                    </Link>
                  }
                />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {overview.kbk_stats.map((kbk) => (
                    <div
                      key={kbk.id}
                      className="rounded-xl border border-[#DDE2EB] p-2.5"
                      style={{ backgroundColor: `${kbk.color_tag}08` }}
                    >
                      <span
                        className="flex size-7 items-center justify-center rounded-lg text-white"
                        style={{ backgroundColor: kbk.color_tag }}
                      >
                        <GraduationCap className="size-3.5" />
                      </span>
                      <p className="mt-1.5 line-clamp-2 min-h-[26px] text-[10.5px] leading-tight font-semibold text-[#181C21]">
                        {kbk.name}
                      </p>
                      <p className="mt-1 text-[9.5px] text-[#5C6573]">
                        {kbk.lecturers_count} dosen · {kbk.publications_count} publikasi
                      </p>
                    </div>
                  ))}
                  <Link
                    to="/admin/kbk?new=1"
                    className="flex min-h-[86px] flex-col items-center justify-center rounded-xl border border-dashed border-[#D9D4FE] bg-[#FBFAFF] p-2.5 text-[#00559A] hover:bg-[#F5F3FF]"
                  >
                    <Plus className="size-4" />
                    <span className="mt-1 text-[10px] font-bold">Tambah KBK</span>
                  </Link>
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Ringkasan Konten & Layanan"
                  subtitle="Aktivitas portal terkini"
                  icon={<BookMarked className="size-4" />}
                />
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <MiniStat
                    icon={Newspaper}
                    label="Berita"
                    value={data.news_count}
                    to="/admin/berita"
                  />
                  <MiniStat
                    icon={GraduationCap}
                    label="Topik Aktif"
                    value={data.active_topics}
                    to="/admin/dosen"
                  />
                  <MiniStat
                    icon={ClipboardList}
                    label="Pengajuan"
                    value={data.pending_applications}
                    to="/admin/dosen"
                  />
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Log Sinkronisasi Terakhir"
                  subtitle="Pemantauan keandalan integrasi"
                  icon={<FileText className="size-4" />}
                  action={
                    <Link
                      to="/admin/sinkronisasi"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Detail
                    </Link>
                  }
                />
                <div className="mt-3 space-y-1.5">
                  {data.logs.slice(0, 5).map((log) => (
                    <LogRow key={log.id} log={log} />
                  ))}
                </div>
              </BentoCard>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function SyncGroup({
  title,
  tone,
  lecturers,
  empty,
  collapsed = false,
}: {
  title: string
  tone: 'teal' | 'amber' | 'slate'
  lecturers: Lecturer[]
  empty: string
  collapsed?: boolean
}) {
  const toneClasses = {
    teal: 'bg-[#DDF0FF] text-[#00559A]',
    amber: 'bg-[#FDE68A] text-[#92400E]',
    slate: 'bg-[#F2F1EE] text-[#2E3440]',
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[9.5px] font-bold tracking-wide uppercase',
            toneClasses[tone],
          )}
        >
          <span className="size-1.5 rounded-md bg-current opacity-70" />
          {title}
          <span className="rounded-md bg-white/60 px-1.5 text-[9px]">{lecturers.length}</span>
        </span>
        <span className="text-[9.5px] font-medium text-[#5C6573]">
          {collapsed ? 'Terkini' : 'Butuh perhatian'}
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        {lecturers.length ? (
          lecturers.slice(0, collapsed ? 2 : 3).map((lecturer) => (
            <div
              key={lecturer.id}
              className="flex items-center gap-2 rounded-xl border border-[#E6E8EF] p-2 transition-colors hover:border-[#CFE2D9]"
            >
              <PersonAvatar name={lecturer.display_name} src={lecturer.photo_url} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-semibold text-[#181C21]">
                  {lecturer.display_name}
                </p>
                <p className="truncate text-[9.5px] text-[#5C6573]">
                  {lecturer.kbk?.name} · {formatDate(lecturer.last_synced_at, true)}
                </p>
              </div>
              <span
                className={cn(
                  'hidden rounded-md px-2 py-0.5 text-[9px] font-bold sm:inline-flex',
                  tone === 'teal'
                    ? 'bg-[#FEE2E2] text-[#991B1B]'
                    : tone === 'amber'
                      ? 'bg-[#FEF3C7] text-[#92400E]'
                      : 'bg-[#F2F1EE] text-[#2E3440]',
                )}
              >
                {tone === 'teal' ? 'Outdated' : tone === 'amber' ? 'Terjadwal' : 'Verified'}
              </span>
              <SyncButton lecturerId={lecturer.id} label="Sync" variant="outline" />
            </div>
          ))
        ) : (
          <p className="rounded-xl bg-[#F8F9FF] px-3 py-2 text-[10.5px] text-[#5C6573]">{empty}</p>
        )}
      </div>
    </div>
  )
}

function MiniStat({
  icon: Icon,
  label,
  value,
  to,
}: {
  icon: typeof Users
  label: string
  value: number
  to: string
}) {
  return (
    <Link
      to={to}
      className="rounded-xl border border-[#DDE2EB] p-2.5 text-center transition-colors hover:border-[#CFE2D9] hover:bg-[#FCFBFF]"
    >
      <Icon className="mx-auto size-3.5 text-[#00559A]" />
      <p className="mt-1 text-lg font-semibold text-[#181C21]">{value}</p>
      <p className="text-[9px] font-semibold tracking-wide text-[#5C6573] uppercase">{label}</p>
    </Link>
  )
}

function LogRow({ log }: { log: SyncLog }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-[#F8F9FF] px-2.5 py-1.5">
      <span
        className={cn(
          'size-1.5 shrink-0 rounded-md',
          log.status === 'success' ? 'bg-[#00559A]' : 'bg-[#DC2626]',
        )}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] font-semibold text-[#2E3440]">
          {log.lecturer_name} · {statusLabels[log.source] ?? log.source.toUpperCase()}
        </p>
        <p className="truncate text-[9px] text-[#5C6573]">{log.message}</p>
      </div>
      <span className="shrink-0 text-[9px] text-[#5C6573]">{relativeTime(log.created_at)}</span>
    </div>
  )
}

export { CalendarDays }
