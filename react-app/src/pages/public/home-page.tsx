import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Search,
} from 'lucide-react'
import { BentoCard, SectionTitle } from '@/components/brand/bento-card'
import { PersonAvatar } from '@/components/brand/avatar'
import { ProgressRow } from '@/components/brand/progress-row'
import { SourceBadge } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingGrid } from '@/components/brand/states'
import { LecturerCard } from '@/components/app/lecturer-card'
import { PublicationExternalBadges, PublicationTitleLink } from '@/components/app/publication-links'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatNumber } from '@/lib/format'

const studyPrograms = [
  {
    title: 'S1 Ilmu Komputer',
    level: 'Sarjana',
    description: 'Rekayasa perangkat lunak, kecerdasan buatan, sistem cerdas, dan jaringan komputer.',
  },
  {
    title: 'S1 Pendidikan Ilmu Komputer',
    level: 'Sarjana Pendidikan',
    description: 'Informatika, pedagogi komputasi, dan pengembangan media pembelajaran digital.',
  },
  {
    title: 'S2 Pendidikan Ilmu Komputer',
    level: 'Magister',
    description: 'Riset pendidikan informatika, komputasi terapan, dan pengembangan kurikulum.',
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
    <div className="bg-[#FFFDF5]">
      <section className="brutal-dots border-b-[3px] border-[#111111]">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pt-12 pb-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pt-16 lg:pb-20">
          <div>
            <span data-ui="badge" data-tone="amber" className="inline-block rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
              Scholara • Depdikilkom FPMIPA UPI
            </span>
            <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-[32px] leading-[1.12] font-extrabold tracking-tight text-[#111111] uppercase sm:text-[44px]">
              Direktori dosen dan publikasi Ilmu Komputer UPI
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-[25px] font-medium text-[#4B5563]">
              Data dosen, daftar publikasi dari SINTA dan Google Scholar, serta topik skripsi yang
              dibuka untuk mahasiswa.
            </p>

            <form
              data-ui="search-box"
              className="mt-7 flex max-w-xl flex-col gap-2 rounded-[6px] border-2 border-[#111111] bg-white p-1.5 shadow-[4px_4px_0px_#111111] sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault()
                navigate(`/dosen?search=${encodeURIComponent(search)}`)
              }}
            >
              <label className="relative flex min-w-0 flex-1 items-center">
                <Search
                  className="pointer-events-none absolute left-3.5 size-4 text-[#111111]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari nama dosen atau bidang keahlian"
                  aria-label="Cari nama dosen atau bidang keahlian"
                  className="h-11 w-full rounded-[4px] bg-transparent pl-10 pr-4 text-[14px] font-medium text-[#111111] placeholder:text-[#4B5563] focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="brutal-btn inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[4px] bg-[#38BDF8] px-6 text-[13px] font-extrabold whitespace-nowrap text-[#111111] uppercase"
              >
                Cari Dosen
              </button>
            </form>

            {kbks?.data?.length ? (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
                  KBK:
                </span>
                <Link
                  to="/dosen"
                  className="inline-flex min-h-[32px] items-center rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-3 text-[11.5px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Semua
                </Link>
                {kbks.data.slice(0, 4).map((kbk) => (
                  <Link
                    key={kbk.id}
                    to={`/dosen?kbk=${kbk.id}`}
                    className="inline-flex min-h-[32px] items-center rounded-[4px] border-2 border-[#111111] bg-white px-3 text-[11.5px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111] transition-colors hover:bg-[#38BDF8]"
                  >
                    {kbk.name}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div className="brutal-hero bg-white p-6">
            <h2 className="font-[family-name:var(--font-display)] text-[16px] font-extrabold text-[#111111] uppercase">
              Ringkasan Data Departemen
            </h2>
            <p className="mt-1 text-[12px] font-medium text-[#4B5563]">
              Sinkronisasi SINTA dan Google Scholar.
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div data-ui="kpi-card" data-tone="indigo" className="rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] p-4 shadow-[3px_3px_0px_#111111]">
                <dt className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
                  Dosen aktif
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-mono)] text-[26px] font-extrabold tabular-nums text-[#111111]">
                  {formatNumber(totals?.lecturers)}
                </dd>
              </div>
              <div data-ui="kpi-card" data-tone="teal" className="rounded-[4px] border-2 border-[#111111] bg-[#4ADE80] p-4 shadow-[3px_3px_0px_#111111]">
                <dt className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
                  Publikasi
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-mono)] text-[26px] font-extrabold tabular-nums text-[#111111]">
                  {formatNumber(totals?.publications)}
                </dd>
              </div>
              <div data-ui="kpi-card" data-tone="violet" className="rounded-[4px] border-2 border-[#111111] bg-[#C084FC] p-4 shadow-[3px_3px_0px_#111111]">
                <dt className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
                  Total sitasi
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-mono)] text-[26px] font-extrabold tabular-nums text-[#111111]">
                  {formatNumber(totals?.citations)}
                </dd>
              </div>
              <div data-ui="kpi-card" data-tone="amber" className="rounded-[4px] border-2 border-[#111111] bg-[#FACC15] p-4 shadow-[3px_3px_0px_#111111]">
                <dt className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
                  Rata-rata SINTA
                </dt>
                <dd className="mt-1 font-[family-name:var(--font-mono)] text-[26px] font-extrabold tabular-nums text-[#111111]">
                  {formatNumber(totals?.avg_sinta_overall)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 lg:grid-cols-[1fr_1.35fr] lg:py-24">
        <div className="bento-card p-6">
          <h2 className="font-[family-name:var(--font-display)] text-[20px] font-bold text-[#181C21]">
            Program Studi
          </h2>
          <p className="mt-1 text-[13px] text-[#414752]">
            Tiga jenjang pendidikan yang dikelola departemen.
          </p>
          <div className="mt-5 divide-y divide-black/[0.06]">
            {studyPrograms.map((program) => (
              <div key={program.title} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[#181C21]">
                    {program.title}
                  </h3>
                  <span className="rounded-md bg-[#E6F5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#00559A]">
                    {program.level}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-5 text-[#414752]">{program.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <BentoCard className="p-6">
            <h2 className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#181C21]">
              Target Publikasi Prodi
            </h2>
            <p className="mt-1 text-[13px] text-[#414752]">Capaian tahun berjalan</p>
            <div className="mt-5 space-y-4">
              {stats?.progress?.length ? (
                stats.progress.map((item) => <ProgressRow key={item.key} item={item} />)
              ) : (
                <p className="text-[13px] text-[#414752]">Belum ada data target publikasi.</p>
              )}
            </div>
          </BentoCard>

          <BentoCard className="p-6">
            <h2 className="font-[family-name:var(--font-display)] text-[18px] font-bold text-[#181C21]">
              Distribusi KBK
            </h2>
            <p className="mt-1 text-[13px] text-[#414752]">Jumlah dosen per bidang keahlian</p>
            <div className="mt-5 space-y-3.5">
              {stats?.kbk_stats?.length ? (
                stats.kbk_stats.map((kbk) => {
                  const max = Math.max(
                    ...stats.kbk_stats.map((item) => item.lecturers_count),
                    1,
                  )
                  return (
                    <div key={kbk.id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="truncate font-semibold text-[#181C21]">{kbk.name}</span>
                        <span className="shrink-0 font-[family-name:var(--font-mono)] font-medium tabular-nums text-[#414752]">
                          {kbk.lecturers_count} dosen
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#F2F3FB]">
                        <div
                          className="h-full rounded-full bg-[#00559A]"
                          style={{
                            width: `${Math.round((kbk.lecturers_count / max) * 100)}%`,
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
      </section>

      <section className="bg-gradient-to-b from-[#F8F9FF] via-[#F2F3FB] to-[#F8F9FF]">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
          <SectionTitle
            title="Dosen Departemen"
            subtitle="Diurutkan berdasarkan skor SINTA tertinggi"
            action={
              <Link
                to="/dosen"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold whitespace-nowrap text-[#00559A] ring-1 ring-black/[0.08] transition-colors hover:bg-[#E6F5FF]"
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
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {lecturers.data.slice(0, 6).map((lecturer) => (
                <LecturerCard key={lecturer.id} lecturer={lecturer} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada data dosen"
              description="Data dosen akan tampil setelah sinkronisasi atau input awal selesai."
            />
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-6 py-16 lg:grid-cols-[1.45fr_1fr] lg:py-24">
        <div>
          <SectionTitle
            title="Publikasi Unggulan"
            subtitle="Karya ilmiah dosen dengan sitasi tertinggi"
            action={
              <Link
                to="/publikasi"
                className="inline-flex min-h-[42px] items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-[#00559A] hover:text-[#006EC4]"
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
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#E6F5FF] text-[#00559A]">
                    <BookOpen className="size-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <SourceBadge source={publication.source} />
                      {publication.is_scopus ? (
                        <span className="rounded-md bg-[#E8F7F0] px-2 py-0.5 text-[11px] font-semibold text-[#15803D]">
                          Scopus
                        </span>
                      ) : null}
                      <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#414752]">
                        {publication.year}
                      </span>
                    </div>
                    <h3 className="mt-1.5 line-clamp-2 font-[family-name:var(--font-display)] text-[14px] leading-snug font-bold text-[#181C21]">
                      <PublicationTitleLink publication={publication} />
                    </h3>
                    <p className="mt-1 truncate text-[12px] text-[#414752]">
                      {publication.lecturer?.display_name} · {publication.venue}
                    </p>
                    <PublicationExternalBadges publication={publication} className="mt-2" />
                  </div>
                  <div className="shrink-0 rounded-[12px] bg-[#F2F3FB] px-3 py-2 text-center">
                    <p className="text-[10px] font-medium text-[#414752]">Sitasi</p>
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
            title="Berita Departemen"
            subtitle="Pengumuman dan agenda kegiatan"
            action={
              <Link
                to="/berita"
                className="inline-flex min-h-[42px] items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-[#00559A] hover:text-[#006EC4]"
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
                    <span className="rounded-md bg-[#E6F5FF] px-2 py-0.5 text-[#00559A]">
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
              title="Belum ada berita"
              description="Pengumuman dan berita kegiatan departemen akan tampil di sini."
            />
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-12 lg:pb-16">
        <div className="flex flex-col gap-8 rounded-[24px] bg-gradient-to-br from-[#E6F5FF] to-[#F2F3FB] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-[24px] leading-tight font-extrabold text-[#181C21] sm:text-[28px]">
              Ajukan topik skripsi ke dosen pembimbing
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-[#414752]">
              Pilih topik yang masih memiliki kuota, tulis ringkasan rencana, dan pantau
              persetujuan dosen.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/topik"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#00559A] px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#006EC4]"
            >
              <GraduationCap className="size-4" aria-hidden="true" /> Lihat Topik Skripsi
            </Link>
            <Link
              to="/masuk"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#00559A]/25 bg-white px-6 py-2.5 text-[14px] font-semibold whitespace-nowrap text-[#00559A] transition-colors hover:bg-[#F8F9FF]"
            >
              Masuk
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
