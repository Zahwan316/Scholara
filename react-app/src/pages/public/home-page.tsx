import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Search,
  Users,
} from 'lucide-react'
import { BentoCard, SectionTitle } from '@/components/brand/bento-card'
import { PersonAvatar } from '@/components/brand/avatar'
import { ProgressRow } from '@/components/brand/progress-row'
import { SourceBadge } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingGrid } from '@/components/brand/states'
import { LecturerCard } from '@/components/app/lecturer-card'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatNumber } from '@/lib/format'

const studyPrograms = [
  {
    title: 'S1 Ilmu Komputer',
    level: 'Sarjana',
    description:
      'Fokus pada rekayasa perangkat lunak, kecerdasan buatan, sistem cerdas, dan jaringan komputer.',
    bg: 'bg-[#E8F7F0]',
    badge: 'bg-white text-[#15803D]',
  },
  {
    title: 'S1 Pendidikan Ilmu Komputer',
    level: 'Sarjana Pendidikan',
    description:
      'Memadukan penguasaan informatika dengan pedagogi komputasi dan teknologi pembelajaran.',
    bg: 'bg-[#E9F3FC]',
    badge: 'bg-white text-[#00559A]',
  },
  {
    title: 'S2 Pendidikan Ilmu Komputer',
    level: 'Magister',
    description:
      'Riset lanjutan pada inovasi pendidikan informatika, komputasi terapan, dan kurikulum digital.',
    bg: 'bg-[#EFEBF9]',
    badge: 'bg-white text-[#4B3B78]',
  },
]

export function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const { data: stats } = useQuery({ queryKey: ['public', 'stats'], queryFn: api.public.stats })
  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const {
    data: lecturers,
    isLoading: lecturersLoading,
    isError: lecturersError,
    error: lecturersErrorObj,
    refetch: refetchLecturers,
  } = useQuery({
    queryKey: ['public', 'lecturers', 'featured'],
    queryFn: () => api.public.lecturers({ sort: 'sinta' }),
  })
  const { data: publications } = useQuery({
    queryKey: ['public', 'publications', 'featured'],
    queryFn: () => api.public.publications({ featured: true }),
  })
  const { data: news } = useQuery({ queryKey: ['public', 'news'], queryFn: () => api.public.news() })

  const totals = stats?.totals

  return (
    <div className="bg-[#F8F9FF]">
      <section className="border-b border-[#C1C7D4]/40 bg-gradient-to-b from-[#BFE8FF] via-[#E6F5FF] to-[#F8F9FF]">
        <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 text-center sm:pt-16">
          <h1 className="mx-auto max-w-3xl font-[family-name:var(--font-display)] text-[32px] leading-[1.15] font-extrabold tracking-tight text-[#181C21] sm:text-[48px]">
            Portal profil akademik, riset, dan publikasi dosen.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[26px] text-[#414752]">
            Direktori resmi Departemen Pendidikan Ilmu Komputer FPMIPA UPI. Telusuri rekam jejak
            publikasi, kelompok bidang keahlian, dan topik skripsi dari cache sinkronisasi SINTA
            dan Google Scholar.
          </p>

          <form
            className="mx-auto mt-8 flex max-w-xl flex-col gap-2 rounded-[24px] border border-[#C1C7D4]/50 bg-white p-2 shadow-md sm:flex-row sm:rounded-full"
            onSubmit={(event) => {
              event.preventDefault()
              navigate(`/dosen?search=${encodeURIComponent(search)}`)
            }}
          >
            <label className="relative flex min-w-0 flex-1 items-center">
              <Search
                className="pointer-events-none absolute left-4 size-4 text-[#5C6573]"
                aria-hidden="true"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari nama dosen, NIDN, atau bidang keahlian..."
                aria-label="Cari nama dosen, NIDN, atau bidang keahlian"
                className="h-11 w-full rounded-full bg-transparent pl-11 pr-4 text-[14px] text-[#181C21] placeholder:text-[#5C6573] focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#00559A] px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#006EC4]"
            >
              Cari Dosen
            </button>
          </form>

          {kbks?.data?.length ? (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[12px] font-semibold text-[#414752]">Kelompok keahlian:</span>
              <Link
                to="/dosen"
                className="inline-flex min-h-[36px] items-center rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-semibold text-[#00559A] ring-1 ring-[#C1C7D4]/50 transition-colors hover:bg-[#E9F3FC]"
              >
                Semua
              </Link>
              {kbks.data.slice(0, 4).map((kbk) => (
                <Link
                  key={kbk.id}
                  to={`/dosen?kbk=${kbk.id}`}
                  className="inline-flex min-h-[36px] items-center rounded-full bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[#414752] ring-1 ring-[#C1C7D4]/50 transition-colors hover:bg-white hover:text-[#00559A]"
                >
                  {kbk.name}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="mx-auto mt-10 max-w-4xl rounded-[24px] border border-[#C1C7D4]/40 bg-white p-6 text-left shadow-lg sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold text-[#181C21]">
                  Ringkasan Metrik Departemen
                </h2>
                <p className="mt-1 text-[13px] text-[#414752]">
                  Angka agregat dari sinkronisasi lokal SINTA dan Google Scholar.
                </p>
              </div>
              <Link
                to="/dosen"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#006EC4]"
              >
                <Users className="size-4" aria-hidden="true" />
                Direktori Dosen
              </Link>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[16px] bg-[#E9F3FC] p-4">
                <dt className="text-[12px] font-semibold text-[#00559A]">Dosen Aktif</dt>
                <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[28px] font-extrabold tabular-nums text-[#181C21]">
                  {formatNumber(totals?.lecturers)}
                </dd>
              </div>
              <div className="rounded-[16px] bg-[#E8F7F0] p-4">
                <dt className="text-[12px] font-semibold text-[#15803D]">Publikasi</dt>
                <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[28px] font-extrabold tabular-nums text-[#181C21]">
                  {formatNumber(totals?.publications)}
                </dd>
              </div>
              <div className="rounded-[16px] bg-[#EFEBF9] p-4">
                <dt className="text-[12px] font-semibold text-[#4B3B78]">Total Sitasi</dt>
                <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[28px] font-extrabold tabular-nums text-[#181C21]">
                  {formatNumber(totals?.citations)}
                </dd>
              </div>
              <div className="rounded-[16px] bg-[#F2F3FB] p-4">
                <dt className="text-[12px] font-semibold text-[#414752]">Rata-rata SINTA</dt>
                <dd className="mt-1.5 font-[family-name:var(--font-display)] text-[28px] font-extrabold tabular-nums text-[#181C21]">
                  {formatNumber(totals?.avg_sinta_overall)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-12">
        <SectionTitle
          title="Program Studi di Departemen"
          subtitle="Tiga jenjang pendidikan yang dikelola Departemen Pendidikan Ilmu Komputer FPMIPA UPI"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {studyPrograms.map((program) => (
            <div
              key={program.title}
              className={`flex h-full flex-col rounded-[24px] p-6 ${program.bg}`}
            >
              <span
                className={`inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${program.badge}`}
              >
                {program.level}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-[20px] font-bold text-[#181C21]">
                {program.title}
              </h3>
              <p className="mt-2 flex-1 text-[14px] leading-6 text-[#414752]">
                {program.description}
              </p>
              <Link
                to="/dosen"
                className="mt-5 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-[13px] font-semibold text-[#00559A] hover:text-[#003F73]"
              >
                Lihat dosen pengampu <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#C1C7D4]/40 bg-[#F2F3FB]">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <SectionTitle
              title="Dosen dengan Metrik Tertinggi"
              subtitle="Diurutkan berdasarkan skor SINTA dari cache sinkronisasi terbaru"
              action={
                <Link
                  to="/dosen"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-[#00559A] ring-1 ring-[#C1C7D4]/60 transition-colors hover:bg-[#E9F3FC]"
                >
                  Semua dosen <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              }
            />
            {lecturersError ? (
              <ErrorState
                message={getErrorMessage(lecturersErrorObj)}
                onRetry={() => void refetchLecturers()}
              />
            ) : lecturersLoading ? (
              <LoadingGrid count={6} />
            ) : lecturers?.data?.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {lecturers.data.slice(0, 6).map((lecturer) => (
                  <LecturerCard key={lecturer.id} lecturer={lecturer} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="Belum ada data dosen"
                description="Data dosen akan tampil setelah sinkronisasi atau pengisian awal selesai."
              />
            )}
          </div>

          <div className="space-y-5">
            <BentoCard className="p-6">
              <SectionTitle title="Target Publikasi Prodi" subtitle="Capaian tahun berjalan" />
              <div className="space-y-4">
                {stats?.progress?.length ? (
                  stats.progress.map((item) => <ProgressRow key={item.key} item={item} />)
                ) : (
                  <p className="text-[13px] text-[#414752]">Belum ada target publikasi yang dicatat.</p>
                )}
              </div>
            </BentoCard>

            <BentoCard className="p-6">
              <SectionTitle title="Distribusi KBK" subtitle="Jumlah dosen per kelompok keahlian" />
              <div className="space-y-3.5">
                {stats?.kbk_stats?.length ? (
                  stats.kbk_stats.map((kbk) => {
                    const max = Math.max(
                      ...stats.kbk_stats.map((item) => item.lecturers_count),
                      1,
                    )
                    return (
                      <div key={kbk.id} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="flex items-center gap-2 font-semibold text-[#181C21]">
                            <span
                              className="size-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: kbk.color_tag }}
                              aria-hidden="true"
                            />
                            {kbk.name}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] font-medium tabular-nums text-[#414752]">
                            {kbk.lecturers_count} dosen
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-[#ECEEF5]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.round((kbk.lecturers_count / max) * 100)}%`,
                              backgroundColor: kbk.color_tag,
                            }}
                          />
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-[13px] text-[#414752]">Belum ada data KBK.</p>
                )}
              </div>
            </BentoCard>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <SectionTitle
            title="Publikasi Unggulan"
            subtitle="Karya ilmiah pilihan dosen departemen"
            action={
              <Link
                to="/publikasi"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#00559A] hover:text-[#003F73]"
              >
                Semua publikasi <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
          {publications?.data?.length ? (
            <div className="space-y-3">
              {publications.data.slice(0, 5).map((publication) => (
                <article
                  key={publication.id}
                  className="bento-card bento-card-hover flex items-start gap-3.5 p-4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E9F3FC] text-[#00559A]">
                    <BookOpen className="size-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <SourceBadge source={publication.source} />
                      {publication.is_scopus ? (
                        <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#00559A]">
                          Scopus
                        </span>
                      ) : null}
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#414752]">
                        {publication.year}
                      </span>
                    </div>
                    <h3 className="mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-[14px] leading-snug font-bold text-[#181C21]">
                      {publication.title}
                    </h3>
                    <p className="mt-1 truncate text-[12px] text-[#414752]">
                      {publication.lecturer?.display_name} · {publication.venue}
                    </p>
                  </div>
                  <div className="shrink-0 rounded-[12px] bg-[#F2F3FB] px-3 py-2 text-center">
                    <p className="text-[10px] font-semibold text-[#414752]">Sitasi</p>
                    <p className="font-[family-name:var(--font-mono)] text-[14px] font-semibold tabular-nums text-[#181C21]">
                      {publication.citations}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada publikasi unggulan"
              description="Publikasi yang ditandai unggulan akan tampil di sini."
            />
          )}
        </div>

        <div>
          <SectionTitle
            title="Berita & Agenda Riset"
            subtitle="Informasi terbaru dari departemen"
            action={
              <Link
                to="/berita"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[13px] font-semibold text-[#00559A] hover:text-[#003F73]"
              >
                Semua berita <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            }
          />
          {news?.data?.length ? (
            <div className="space-y-3">
              {news.data.slice(0, 4).map((item) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.id}`}
                  className="bento-card bento-card-hover block p-4"
                >
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#414752]">
                    <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[#00559A]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {formatDate(item.published_at)}
                    </span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 font-[family-name:var(--font-display)] text-[15px] leading-snug font-bold text-[#181C21]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-5 text-[#414752]">
                    {item.content}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada berita riset"
              description="Agenda dan berita kegiatan departemen akan tampil di sini."
            />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-8">
        <div className="flex flex-col gap-6 rounded-[24px] bg-[#006EC4] p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-[26px] leading-tight font-extrabold sm:text-[32px]">
              Siap mengajukan topik skripsi bersama dosen pembimbing?
            </h2>
            <p className="mt-2.5 text-[15px] leading-6 text-[#E6F5FF]">
              Jelajahi topik penelitian yang dibuka dosen sesuai kelompok bidang keahlian dan
              pantau status pengajuan Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/topik"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[14px] font-semibold text-[#00559A] transition-colors hover:bg-[#E6F5FF]"
            >
              <GraduationCap className="size-4" aria-hidden="true" /> Lihat Topik Skripsi
            </Link>
            <Link
              to="/masuk"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/70 px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Masuk ke Portal
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export function PersonChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <PersonAvatar name={name} size="xs" /> {name}
    </span>
  )
}
