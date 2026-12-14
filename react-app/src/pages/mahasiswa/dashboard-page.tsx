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
    <div className="space-y-6">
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
                icon: GraduationCap,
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
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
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
                        className="flex items-start gap-2.5 rounded-xl border border-[#E6E8EF] p-2.5"
                      >
                        <PersonAvatar
                          name={application.topic?.lecturer?.display_name ?? 'Dosen'}
                          src={application.topic?.lecturer?.photo_url}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-[11.5px] font-semibold text-[#181C21]">
                            {application.topic?.title}
                          </p>
                          <p className="truncate text-[10px] text-[#5C6573]">
                            {application.topic?.lecturer?.display_name} ·{' '}
                            {formatShortDate(application.submitted_at)}
                          </p>
                        </div>
                        <StatusPill status={application.status} />
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#E1E4EE] bg-[#F8F9FF] px-4 py-8 text-center">
                      <p className="text-[11px] font-semibold text-[#2E3440]">
                        Belum ada pengajuan
                      </p>
                      <p className="mt-1 text-[10.5px] text-[#5C6573]">
                        Jelajahi katalog topik dan ajukan minat bimbingan Anda.
                      </p>
                      <Link
                        to="/mahasiswa-area/topik"
                        className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-[#00559A] px-3.5 text-[10.5px] font-medium text-white"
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
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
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
                        className="flex flex-col rounded-xl border border-[#E6E8EF] p-3"
                      >
                        <p className="line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#181C21]">
                          {topic.title}
                        </p>
                        <p className="mt-1 truncate text-[10px] text-[#5C6573]">
                          {topic.lecturer?.display_name}
                        </p>
                        <div className="mt-auto pt-2">
                          <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[11px] text-[#5C6573] sm:col-span-2">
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
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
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
                        className="flex items-start gap-2.5 rounded-xl border border-[#E6E8EF] p-2.5 hover:bg-[#F8F9FF]"
                      >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F3FC] text-[#00559A]">
                          <Newspaper className="size-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-[11.5px] font-semibold text-[#181C21]">
                            {news.title}
                          </p>
                          <p className="text-[9.5px] text-[#5C6573]">
                            {news.category} · {formatShortDate(news.published_at)}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[11px] text-[#5C6573]">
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
                      className="text-[10.5px] font-bold text-[#00559A] hover:text-[#00457D]"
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
                        className="flex items-center gap-2.5 rounded-xl border border-[#E6E8EF] p-2.5 hover:bg-[#F8F9FF]"
                      >
                        <PersonAvatar
                          name={bookmark.lecturer?.display_name ?? 'Dosen'}
                          src={bookmark.lecturer?.photo_url}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-semibold text-[#181C21]">
                            {bookmark.lecturer?.display_name}
                          </p>
                          <p className="truncate text-[9.5px] text-[#5C6573]">
                            {bookmark.lecturer?.kbk?.name ?? 'Tanpa KBK'}
                          </p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="py-6 text-center text-[10.5px] text-[#5C6573]">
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
                    <p className="text-[13px] leading-tight font-semibold text-[#181C21]">
                      {data.student.name}
                    </p>
                    <p className="text-[10.5px] text-[#5C6573]">NIM {data.student.nim ?? '-'}</p>
                    <p className="text-[10px] text-[#5C6573]">{data.student.email}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <MiniStat label="Menunggu" value={data.summary.menunggu} tone="amber" />
                  <MiniStat label="Disetujui" value={data.summary.disetujui} tone="teal" />
                  <MiniStat label="Revisi" value={data.summary.revisi} tone="indigo" />
                  <MiniStat label="Rujukan" value={data.summary.bookmarks} tone="violet" />
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[10px] text-[#5C6573]">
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
                <ul className="mt-3 space-y-2 text-[10.5px] leading-relaxed text-[#414752]">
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
    teal: 'text-[#00559A]',
    indigo: 'text-[#00559A]',
    violet: 'text-[#7E22CE]',
  }
  return (
    <div className="rounded-xl bg-[#F8F9FF] p-2.5 text-center">
      <p className="text-[9px] font-semibold tracking-wide text-[#5C6573] uppercase">{label}</p>
      <p className={`mt-0.5 text-lg font-semibold ${tones[tone]}`}>{value}</p>
    </div>
  )
}
