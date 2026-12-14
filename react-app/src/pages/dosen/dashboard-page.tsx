import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  FileText,
  GraduationCap,
  Quote,
  RefreshCw,
  BookMarked,
  TrendingUp,
} from 'lucide-react'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { CitationAreaChart } from '@/components/brand/charts'
import { MetricStrip } from '@/components/brand/metric-tile'
import { QuotaBar } from '@/components/brand/progress-row'
import { SourceBadge, StatusPill } from '@/components/brand/status-pill'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { QuickAction } from '@/components/brand/quick-action'
import { DashboardGreeting } from '@/components/layout/app-shell'
import { SyncButton } from '@/components/app/sync-button'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { firstName, formatDate, formatDecimal, formatNumber, relativeTime, statusLabels } from '@/lib/format'

export function DosenDashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['dosen', 'dashboard'],
    queryFn: api.dosen.dashboard,
  })

  if (isError) {
    return <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
  }

  return (
    <div className="space-y-4">
      <DashboardGreeting />

      {isLoading || !data ? (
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
                label: 'SINTA Overall',
                value: formatDecimal(data.metrics.sinta_score_overall),
                icon: BookMarked,
                tone: 'indigo',
                note: `3 tahun: ${formatDecimal(data.metrics.sinta_score_3yr)}`,
              },
              {
                label: 'Sitasi Scholar',
                value: formatNumber(data.metrics.total_citations),
                suffix: 'sitasi',
                icon: Quote,
                tone: 'teal',
                note: `h-index ${data.metrics.h_index}`,
              },
              {
                label: 'Publikasi Saya',
                value: data.metrics.publications_count,
                suffix: 'karya',
                icon: BookOpen,
                tone: 'amber',
                note: `${data.metrics.featured_count} publikasi unggulan`,
              },
              {
                label: 'Bimbingan',
                value: data.applications.disetujui.length,
                suffix: 'disetujui',
                icon: GraduationCap,
                tone: 'violet',
                note: `${data.applications.menunggu.length} menunggu review`,
              },
            ]}
          />

          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Pengajuan Mahasiswa"
                  subtitle={`${data.applications.menunggu.length} pengajuan menunggu review`}
                  icon={<ClipboardList className="size-4" />}
                  action={
                    <Link
                      to="/dosen-area/pengajuan"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Kelola semua
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2">
                  {data.applications.all.length ? (
                    data.applications.all.slice(0, 5).map((application) => (
                      <div
                        key={application.id}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E6E8EF] p-2.5"
                      >
                        <PersonAvatar
                          name={application.student?.name ?? 'Mahasiswa'}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-semibold text-[#181C21]">
                            {application.student?.name}
                          </p>
                          <p className="truncate text-[10px] text-[#5C6573]">
                            {application.topic?.title}
                          </p>
                        </div>
                        <StatusPill status={application.status} />
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-[11px] text-[#5C6573]">
                      Belum ada pengajuan minat dari mahasiswa.
                    </p>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Tren Sitasi & Publikasi"
                  subtitle="Akumulasi data cache per tahun"
                  icon={<TrendingUp className="size-4" />}
                />
                <div className="mt-3">
                  <CitationAreaChart data={data.trend} height={200} />
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Publikasi Terbaru"
                  subtitle={`${data.metrics.publications_count} karya tersimpan`}
                  icon={<BookOpen className="size-4" />}
                  action={
                    <Link
                      to="/dosen-area/publikasi"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Lihat semua
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2">
                  {data.recent_publications.length ? (
                    data.recent_publications.slice(0, 5).map((publication) => (
                      <div
                        key={publication.id}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E6E8EF] p-2.5"
                      >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F3FC] text-[#00559A]">
                          <BookOpen className="size-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <SourceBadge source={publication.source} />
                            <span className="text-[9.5px] font-semibold text-[#5C6573]">
                              {publication.year}
                            </span>
                            {publication.is_scopus ? (
                              <span className="rounded-md bg-[#E0F2FE] px-1.5 py-0.5 text-[8.5px] font-bold text-[#0369A1]">
                                SCOPUS
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#181C21]">
                            {publication.link ? (
                              <a
                                href={publication.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-start gap-1 hover:text-[#00559A]"
                              >
                                {publication.title}
                                <ExternalLink className="mt-0.5 size-2.5 shrink-0 opacity-50" />
                              </a>
                            ) : (
                              publication.title
                            )}
                          </p>
                          <p className="truncate text-[10px] text-[#5C6573]">
                            {publication.venue} · {publication.citations} sitasi
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-[11px] text-[#5C6573]">
                      Belum ada publikasi tersimpan.
                    </p>
                  )}
                </div>
              </BentoCard>
            </div>

            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <PersonAvatar
                    name={data.lecturer.display_name}
                    src={data.lecturer.photo_url}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] leading-tight font-semibold text-[#181C21]">
                      {data.lecturer.display_name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#5C6573]">
                      NIDN {data.lecturer.nidn} · {data.lecturer.functional_position}
                    </p>
                    {data.lecturer.kbk ? (
                      <span
                        className="mt-1.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9.5px] font-semibold"
                        style={{
                          backgroundColor: `${data.lecturer.kbk.color_tag}14`,
                          color: data.lecturer.kbk.color_tag,
                        }}
                      >
                        {data.lecturer.kbk.name}
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 rounded-xl bg-[#F8F9FF] p-2.5 text-[10.5px] text-[#414752]">
                  <p className="flex items-center justify-between">
                    <span>SINTA ID</span>
                    <span className="font-semibold text-[#181C21]">
                      {data.lecturer.sinta_id ?? 'Belum diisi'}
                    </span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Google Scholar</span>
                    <span className="font-semibold text-[#181C21]">
                      {data.lecturer.scholar_id ? 'Terhubung' : 'Belum diisi'}
                    </span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Sinkron terakhir</span>
                    <span className="font-semibold text-[#181C21]">
                      {relativeTime(data.lecturer.last_synced_at)}
                    </span>
                  </p>
                </div>
                <Link
                  to="/dosen-area/profil"
                  className="mt-3 inline-flex h-8 w-full items-center justify-center rounded-md border-gradient-brand text-[11px] font-medium text-[#00559A] hover:bg-[#F2F3FB]"
                >
                  Lengkapi Profil & ID
                </Link>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Topik Skripsi Saya"
                  subtitle={`${data.topics.length} topik dibuka`}
                  icon={<GraduationCap className="size-4" />}
                  action={
                    <Link
                      to="/dosen-area/topik"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Kelola
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2.5">
                  {data.topics.length ? (
                    data.topics.slice(0, 3).map((topic) => (
                      <div key={topic.id} className="rounded-xl border border-[#E6E8EF] p-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="line-clamp-2 text-[11px] leading-snug font-semibold text-[#181C21]">
                            {topic.title}
                          </p>
                          <StatusPill status={topic.status} />
                        </div>
                        <div className="mt-2">
                          <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[11px] text-[#5C6573]">
                      Belum ada topik skripsi. Buka topik baru untuk mahasiswa.
                    </p>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Riwayat Sinkronisasi"
                  subtitle="Aktivitas integrasi terakhir"
                  icon={<RefreshCw className="size-4" />}
                  action={
                    <Link
                      to="/dosen-area/sinkronisasi"
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
                    >
                      Detail
                    </Link>
                  }
                />
                <div className="mt-3 space-y-1.5">
                  {data.sync_logs.length ? (
                    data.sync_logs.slice(0, 4).map((log) => (
                      <div
                        key={log.id}
                        className="flex items-center gap-2 rounded-lg bg-[#F8F9FF] px-2.5 py-1.5"
                      >
                        <span
                          className={`size-1.5 shrink-0 rounded-md ${
                            log.status === 'success' ? 'bg-[#00559A]' : 'bg-[#DC2626]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold text-[#2E3440]">
                            {statusLabels[log.source] ?? log.source.toUpperCase()}
                          </p>
                          <p className="truncate text-[9px] text-[#5C6573]">{log.message}</p>
                        </div>
                        <span className="shrink-0 text-[9px] text-[#5C6573]">
                          {relativeTime(log.created_at)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="py-4 text-center text-[10.5px] text-[#5C6573]">
                      Belum ada riwayat sinkronisasi.
                    </p>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Info Akademik"
                  subtitle="Ringkasan kontribusi Anda"
                  icon={<FileText className="size-4" />}
                />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <MiniStat label="Penelitian" value={data.lecturer.researches_count} />
                  <MiniStat label="Topik" value={data.lecturer.thesis_topics_count} />
                  <MiniStat label="Sitasi" value={data.lecturer.total_citations} />
                  <MiniStat label="Publikasi" value={data.lecturer.publications_count} />
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#5C6573]">
                  <CalendarDays className="size-3" /> Terakhir sync{' '}
                  {formatDate(data.lecturer.last_synced_at, true)}
                </p>
              </BentoCard>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-[#F8F9FF] p-2.5 text-center">
      <p className="text-[9px] font-semibold tracking-wide text-[#5C6573] uppercase">{label}</p>
      <p className="mt-0.5 text-lg font-semibold text-[#181C21]">{formatNumber(value)}</p>
    </div>
  )
}
