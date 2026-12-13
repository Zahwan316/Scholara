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
  Sparkles,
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
      <DashboardGreeting
        title={`Halo, ${firstName(user?.name ?? 'Pengguna')}`}
        subtitle="Kelola portofolio riset dan bimbingan skripsi Anda."
        actions={
          <>
            <SyncButton scope="dosen" label="Sync SINTA / Scholar" />
            <QuickAction icon={BookOpen} label="Tambah Publikasi" to="/dosen-area/publikasi" />
            <QuickAction
              icon={GraduationCap}
              label="Buka Topik"
              to="/dosen-area/topik"
              variant="soft"
            />
          </>
        }
      />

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
                icon: Sparkles,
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
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                        className="flex items-start gap-2.5 rounded-xl border border-[#F0F2F8] p-2.5"
                      >
                        <PersonAvatar
                          name={application.student?.name ?? 'Mahasiswa'}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-bold text-[#111827]">
                            {application.student?.name}
                          </p>
                          <p className="truncate text-[10px] text-[#9CA3AF]">
                            {application.topic?.title}
                          </p>
                        </div>
                        <StatusPill status={application.status} />
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-[11px] text-[#9CA3AF]">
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
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                        className="flex items-start gap-2.5 rounded-xl border border-[#F0F2F8] p-2.5"
                      >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F0FE] text-[#6366F1]">
                          <BookOpen className="size-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <SourceBadge source={publication.source} />
                            <span className="text-[9.5px] font-semibold text-[#9CA3AF]">
                              {publication.year}
                            </span>
                            {publication.is_scopus ? (
                              <span className="rounded-full bg-[#E0F2FE] px-1.5 py-0.5 text-[8.5px] font-bold text-[#0369A1]">
                                SCOPUS
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#111827]">
                            {publication.link ? (
                              <a
                                href={publication.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-start gap-1 hover:text-[#4338CA]"
                              >
                                {publication.title}
                                <ExternalLink className="mt-0.5 size-2.5 shrink-0 opacity-50" />
                              </a>
                            ) : (
                              publication.title
                            )}
                          </p>
                          <p className="truncate text-[10px] text-[#9CA3AF]">
                            {publication.venue} · {publication.citations} sitasi
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-[11px] text-[#9CA3AF]">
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
                    <p className="text-[14px] leading-tight font-extrabold text-[#111827]">
                      {data.lecturer.display_name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#9CA3AF]">
                      NIDN {data.lecturer.nidn} · {data.lecturer.functional_position}
                    </p>
                    {data.lecturer.kbk ? (
                      <span
                        className="mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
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
                <div className="mt-3 space-y-1.5 rounded-xl bg-[#F8F9FD] p-2.5 text-[10.5px] text-[#6B7280]">
                  <p className="flex items-center justify-between">
                    <span>SINTA ID</span>
                    <span className="font-semibold text-[#111827]">
                      {data.lecturer.sinta_id ?? 'Belum diisi'}
                    </span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Google Scholar</span>
                    <span className="font-semibold text-[#111827]">
                      {data.lecturer.scholar_id ? 'Terhubung' : 'Belum diisi'}
                    </span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span>Sinkron terakhir</span>
                    <span className="font-semibold text-[#111827]">
                      {relativeTime(data.lecturer.last_synced_at)}
                    </span>
                  </p>
                </div>
                <Link
                  to="/dosen-area/profil"
                  className="mt-3 inline-flex h-8 w-full items-center justify-center rounded-full border-gradient-brand text-[11px] font-bold text-[#4338CA] hover:bg-[#F8F7FF]"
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
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
                    >
                      Kelola
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2.5">
                  {data.topics.length ? (
                    data.topics.slice(0, 3).map((topic) => (
                      <div key={topic.id} className="rounded-xl border border-[#F0F2F8] p-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="line-clamp-2 text-[11px] leading-snug font-bold text-[#111827]">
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
                    <p className="py-6 text-center text-[11px] text-[#9CA3AF]">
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
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                        className="flex items-center gap-2 rounded-lg bg-[#F8F9FD] px-2.5 py-1.5"
                      >
                        <span
                          className={`size-1.5 shrink-0 rounded-full ${
                            log.status === 'success' ? 'bg-[#0F766E]' : 'bg-[#DC2626]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold text-[#374151]">
                            {statusLabels[log.source] ?? log.source.toUpperCase()}
                          </p>
                          <p className="truncate text-[9px] text-[#9CA3AF]">{log.message}</p>
                        </div>
                        <span className="shrink-0 text-[9px] text-[#9CA3AF]">
                          {relativeTime(log.created_at)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="py-4 text-center text-[10.5px] text-[#9CA3AF]">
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
                <p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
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
    <div className="rounded-xl bg-[#F8F9FD] p-2.5 text-center">
      <p className="text-[9px] font-semibold tracking-wide text-[#9CA3AF] uppercase">{label}</p>
      <p className="mt-0.5 text-lg font-extrabold text-[#111827]">{formatNumber(value)}</p>
    </div>
  )
}
