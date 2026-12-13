import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Bookmark,
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Newspaper,
  Quote,
  Search,
  Sparkles,
} from 'lucide-react'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { MetricStrip } from '@/components/brand/metric-tile'
import { QuotaBar } from '@/components/brand/progress-row'
import { StatusPill } from '@/components/brand/status-pill'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { QuickAction } from '@/components/brand/quick-action'
import { DashboardGreeting } from '@/components/layout/app-shell'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { firstName, formatDate, formatShortDate } from '@/lib/format'

export function MahasiswaDashboardPage() {
  const { user } = useAuth()
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['mahasiswa', 'dashboard'],
    queryFn: api.mahasiswa.dashboard,
  })

  if (isError) {
    return <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
  }

  return (
    <div className="space-y-4">
      <DashboardGreeting
        title={`Halo, ${firstName(user?.name ?? 'Pengguna')}`}
        subtitle="Temukan topik skripsi dan pantau progres pengajuan bimbingan Anda."
        actions={
          <>
            <QuickAction icon={Search} label="Cari Topik" to="/mahasiswa-area/topik" />
            <QuickAction
              icon={ClipboardList}
              label="Status Pengajuan"
              to="/mahasiswa-area/pengajuan"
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
                label: 'Total Pengajuan',
                value: data.summary.total_applications,
                suffix: 'topik',
                icon: ClipboardList,
                tone: 'indigo',
                note: `${data.summary.menunggu} menunggu review`,
              },
              {
                label: 'Disetujui',
                value: data.summary.disetujui,
                suffix: 'topik',
                icon: GraduationCap,
                tone: 'teal',
                note: `${data.summary.revisi} perlu revisi`,
              },
              {
                label: 'Dosen Rujukan',
                value: data.summary.bookmarks,
                suffix: 'dosen',
                icon: Bookmark,
                tone: 'amber',
                note: 'Tersimpan untuk referensi',
              },
              {
                label: 'Topik Tersedia',
                value: data.topics.length,
                suffix: 'topik',
                icon: Sparkles,
                tone: 'violet',
                note: 'Rekomendasi terbaru',
              },
            ]}
          />

          <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Pengajuan Saya"
                  subtitle={`${data.summary.total_applications} pengajuan tercatat`}
                  icon={<ClipboardList className="size-4" />}
                  action={
                    <Link
                      to="/mahasiswa-area/pengajuan"
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
                    >
                      Lihat semua
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2">
                  {data.applications.length ? (
                    data.applications.slice(0, 5).map((application) => (
                      <div
                        key={application.id}
                        className="flex items-start gap-2.5 rounded-xl border border-[#F0F2F8] p-2.5"
                      >
                        <PersonAvatar
                          name={application.topic?.lecturer?.display_name ?? 'Dosen'}
                          src={application.topic?.lecturer?.photo_url}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-[11.5px] font-bold text-[#111827]">
                            {application.topic?.title}
                          </p>
                          <p className="truncate text-[10px] text-[#9CA3AF]">
                            {application.topic?.lecturer?.display_name} ·{' '}
                            {formatShortDate(application.submitted_at)}
                          </p>
                        </div>
                        <StatusPill status={application.status} />
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#E1E4EE] bg-[#FBFCFF] px-4 py-8 text-center">
                      <p className="text-[11px] font-semibold text-[#374151]">
                        Belum ada pengajuan
                      </p>
                      <p className="mt-1 text-[10.5px] text-[#9CA3AF]">
                        Jelajahi katalog topik dan ajukan minat bimbingan Anda.
                      </p>
                      <Link
                        to="/mahasiswa-area/topik"
                        className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 text-[10.5px] font-bold text-white"
                      >
                        <Search className="size-3" /> Cari Topik
                      </Link>
                    </div>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Rekomendasi Topik"
                  subtitle="Topik tersedia dari dosen Ilmu Komputer"
                  icon={<GraduationCap className="size-4" />}
                  action={
                    <Link
                      to="/mahasiswa-area/topik"
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
                    >
                      Katalog lengkap
                    </Link>
                  }
                />
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {data.topics.length ? (
                    data.topics.slice(0, 4).map((topic) => (
                      <div
                        key={topic.id}
                        className="flex flex-col rounded-xl border border-[#F0F2F8] p-3"
                      >
                        <p className="line-clamp-2 text-[11.5px] leading-snug font-bold text-[#111827]">
                          {topic.title}
                        </p>
                        <p className="mt-1 truncate text-[10px] text-[#9CA3AF]">
                          {topic.lecturer?.display_name}
                        </p>
                        <div className="mt-auto pt-2">
                          <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[11px] text-[#9CA3AF] sm:col-span-2">
                      Belum ada topik tersedia saat ini.
                    </p>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Berita Riset Terbaru"
                  subtitle="Aktivitas penelitian program studi"
                  icon={<Newspaper className="size-4" />}
                  action={
                    <Link
                      to="/berita"
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
                    >
                      Semua berita
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2">
                  {data.news.length ? (
                    data.news.slice(0, 4).map((news) => (
                      <Link
                        key={news.id}
                        to={`/berita/${news.id}`}
                        className="flex items-start gap-2.5 rounded-xl border border-[#F0F2F8] p-2.5 hover:bg-[#FBFCFF]"
                      >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E6FBFB] text-[#0F766E]">
                          <Newspaper className="size-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-[11.5px] font-bold text-[#111827]">
                            {news.title}
                          </p>
                          <p className="text-[9.5px] text-[#9CA3AF]">
                            {news.category} · {formatShortDate(news.published_at)}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[11px] text-[#9CA3AF]">
                      Belum ada berita riset.
                    </p>
                  )}
                </div>
              </BentoCard>
            </div>

            <div className="space-y-4">
              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Dosen Rujukan"
                  subtitle={`${data.summary.bookmarks} dosen disimpan`}
                  icon={<Bookmark className="size-4" />}
                  action={
                    <Link
                      to="/mahasiswa-area/rujukan"
                      className="text-[10.5px] font-bold text-[#6366F1] hover:text-[#4338CA]"
                    >
                      Kelola
                    </Link>
                  }
                />
                <div className="mt-3 space-y-2">
                  {data.bookmarks.length ? (
                    data.bookmarks.slice(0, 4).map((bookmark) => (
                      <Link
                        key={bookmark.id}
                        to={`/dosen/${bookmark.lecturer_id}`}
                        className="flex items-center gap-2.5 rounded-xl border border-[#F0F2F8] p-2.5 hover:bg-[#FBFCFF]"
                      >
                        <PersonAvatar
                          name={bookmark.lecturer?.display_name ?? 'Dosen'}
                          src={bookmark.lecturer?.photo_url}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-bold text-[#111827]">
                            {bookmark.lecturer?.display_name}
                          </p>
                          <p className="truncate text-[9.5px] text-[#9CA3AF]">
                            {bookmark.lecturer?.kbk?.name ?? 'Tanpa KBK'}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[10.5px] text-[#9CA3AF]">
                      Simpan dosen dari direktori untuk rujukan cepat.
                    </p>
                  )}
                </div>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Profil Mahasiswa"
                  subtitle="Identitas akademik"
                  icon={<BookOpen className="size-4" />}
                />
                <div className="mt-3 flex items-center gap-3">
                  <PersonAvatar name={data.student.name} size="lg" />
                  <div className="min-w-0">
                    <p className="text-[13px] leading-tight font-extrabold text-[#111827]">
                      {data.student.name}
                    </p>
                    <p className="text-[10.5px] text-[#9CA3AF]">NIM {data.student.nim ?? '—'}</p>
                    <p className="text-[10px] text-[#9CA3AF]">{data.student.email}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <MiniStat label="Menunggu" value={data.summary.menunggu} tone="amber" />
                  <MiniStat label="Disetujui" value={data.summary.disetujui} tone="teal" />
                  <MiniStat label="Revisi" value={data.summary.revisi} tone="indigo" />
                  <MiniStat label="Rujukan" value={data.summary.bookmarks} tone="violet" />
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#9CA3AF]">
                  <CalendarDays className="size-3" /> Terdaftar{' '}
                  {formatDate(data.student.created_at)}
                </p>
              </BentoCard>

              <BentoCard className="p-4 sm:p-5">
                <CardHeading
                  title="Tips Menghubungi Dosen"
                  subtitle="Etika pengajuan bimbingan"
                  icon={<Quote className="size-4" />}
                />
                <ul className="mt-3 space-y-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                  <li>• Baca deskripsi topik dan bidang kepakaran dosen sebelum mengajukan.</li>
                  <li>• Tulis ringkasan rencana riset yang spesifik, minimal 20 karakter.</li>
                  <li>• Pantau status pengajuan dan periksa catatan dosen secara berkala.</li>
                  <li>• Gunakan bahasa formal saat berkorespondensi melalui email.</li>
                </ul>
              </BentoCard>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function MiniStat({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone: 'amber' | 'teal' | 'indigo' | 'violet'
}) {
  const tones = {
    amber: 'text-[#B45309]',
    teal: 'text-[#0F766E]',
    indigo: 'text-[#4338CA]',
    violet: 'text-[#7E22CE]',
  }
  return (
    <div className="rounded-xl bg-[#F8F9FD] p-2.5 text-center">
      <p className="text-[9px] font-semibold tracking-wide text-[#9CA3AF] uppercase">{label}</p>
      <p className={`mt-0.5 text-lg font-extrabold ${tones[tone]}`}>{value}</p>
    </div>
  )
}
