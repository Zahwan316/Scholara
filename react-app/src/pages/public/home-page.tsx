import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Quote,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react'
import { BentoCard, SectionTitle } from '@/components/brand/bento-card'
import { PersonAvatar } from '@/components/brand/avatar'
import { ProgressRow } from '@/components/brand/progress-row'
import { SourceBadge } from '@/components/brand/status-pill'
import { LoadingGrid } from '@/components/brand/states'
import { LecturerCard } from '@/components/app/lecturer-card'
import { api } from '@/lib/api'
import { formatDate, formatNumber } from '@/lib/format'

export function HomePage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const { data: stats } = useQuery({ queryKey: ['public', 'stats'], queryFn: api.public.stats })
  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const { data: lecturers, isLoading } = useQuery({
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
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="border-b border-[#DDE2EB] pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5C6573] uppercase">
              Program Studi Ilmu Komputer · FPMIPA UPI
            </p>
            <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-heading)] text-[34px] leading-[1.12] font-semibold tracking-tight text-[#181C21] sm:text-[48px]">
              Direktori akademik, riset, dan publikasi dosen.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#414752]">
              Temukan profil dosen, rekam jejak publikasi, serta topik skripsi yang tersedia.
              Data metrik diperbarui secara berkala dari SINTA dan Google Scholar.
            </p>

            <form
              className="mt-7 flex max-w-2xl flex-col gap-2 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault()
                navigate(`/dosen?search=${encodeURIComponent(search)}`)
              }}
            >
              <label className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#5C6573]" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari nama dosen, bidang keahlian, atau judul publikasi…"
                  className="h-11 w-full rounded-md border border-[#C1C7D4] bg-white pl-10 pr-3 text-sm text-[#181C21] outline-none transition-colors placeholder:text-[#A8A8A3] focus:border-[#00559A] focus:ring-2 focus:ring-[#00559A]/10"
                />
              </label>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-[#00559A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#00457D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00559A]/30"
              >
                Cari Dosen
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium text-[#5C6573]">Kelompok keahlian:</span>
              <Link to="/dosen" className="rounded-md border border-[#DDE2EB] bg-[#F2F3FB] px-2.5 py-1 text-[11px] font-medium text-[#00559A] hover:bg-[#E9F3FC]">
                Semua
              </Link>
              {kbks?.data.map((kbk) => (
                <Link
                  key={kbk.id}
                  to={`/dosen?kbk=${kbk.id}`}
                  className="rounded-md border border-[#DDE2EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#414752] transition-colors hover:border-[#9BB6D6] hover:text-[#00559A]"
                >
                  {kbk.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#DDE2EB] bg-white p-5 sm:p-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">Sekilas program studi</p>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[11px] text-[#5C6573]">Dosen aktif</dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#181C21]">{formatNumber(totals?.lecturers)}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#5C6573]">Publikasi terindeks</dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#181C21]">{formatNumber(totals?.publications)}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#5C6573]">Total sitasi</dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#181C21]">{formatNumber(totals?.citations)}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#5C6573]">Rata-rata SINTA</dt>
                <dd className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#181C21]">{formatNumber(totals?.avg_sinta_overall)}</dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-[#E6E8EF] pt-3 text-[11px] leading-5 text-[#6B7280]">
              Sumber metrik: cache lokal sinkronisasi SINTA & Google Scholar.
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          icon={Users}
          tone="indigo"
          label="Total Dosen Aktif"
          value={formatNumber(totals?.lecturers)}
          note="Terdaftar di prodi"
        />
        <StatCard
          icon={BookOpen}
          tone="teal"
          label="Publikasi Terindeks"
          value={formatNumber(totals?.publications)}
          note={`${totals?.scopus ?? 0} publikasi Scopus`}
        />
        <StatCard
          icon={Quote}
          tone="amber"
          label="Total Sitasi"
          value={formatNumber(totals?.citations)}
          note="Akumulasi SINTA & Scholar"
        />
        <StatCard
          icon={TrendingUp}
          tone="violet"
          label="Rata-rata SINTA"
          value={formatNumber(totals?.avg_sinta_overall)}
          note={`3 tahun: ${formatNumber(totals?.avg_sinta_3yr)}`}
        />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div>
          <SectionTitle
            title="Dosen dengan Metrik Tertinggi"
            subtitle="Berdasarkan skor SINTA dan rekam jejak publikasi"
            action={
              <Link
                to="/dosen"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00559A] hover:text-[#00457D]"
              >
                Semua dosen <ArrowRight className="size-3" />
              </Link>
            }
          />
          {isLoading ? (
            <LoadingGrid count={6} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {lecturers?.data.slice(0, 6).map((lecturer) => (
                <LecturerCard key={lecturer.id} lecturer={lecturer} />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <BentoCard className="p-5">
            <SectionTitle title="Target Publikasi Prodi" subtitle="Capaian tahun berjalan" />
            <div className="space-y-4">
              {stats?.progress.map((item) => (
                <ProgressRow key={item.key} item={item} />
              ))}
            </div>
          </BentoCard>

          <BentoCard className="p-5">
            <SectionTitle title="Distribusi KBK" subtitle="Jumlah dosen per kelompok keahlian" />
            <div className="space-y-3">
              {stats?.kbk_stats.map((kbk) => {
                const max = Math.max(...stats.kbk_stats.map((item) => item.lecturers_count), 1)
                return (
                  <div key={kbk.id} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5 font-semibold text-[#2E3440]">
                        <span
                          className="size-2 rounded-md"
                          style={{ backgroundColor: kbk.color_tag }}
                        />
                        {kbk.name}
                      </span>
                      <span className="font-bold text-[#414752]">{kbk.lecturers_count} dosen</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-md bg-[#ECEEF5]">
                      <div
                        className="h-full rounded-md"
                        style={{
                          width: `${Math.round((kbk.lecturers_count / max) * 100)}%`,
                          backgroundColor: kbk.color_tag,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </BentoCard>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div>
          <SectionTitle
            title="Publikasi Unggulan"
            subtitle="Karya ilmiah pilihan dosen prodi"
            action={
              <Link
                to="/publikasi"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00559A] hover:text-[#00457D]"
              >
                Semua publikasi <ArrowRight className="size-3" />
              </Link>
            }
          />
          <div className="space-y-2.5">
            {publications?.data.slice(0, 5).map((publication) => (
              <div
                key={publication.id}
                className="bento-card bento-card-hover flex items-start gap-3 p-3.5"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#E9F3FC] text-[#00559A]">
                  <BookOpen className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SourceBadge source={publication.source} />
                    {publication.is_scopus ? (
                      <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[9.5px] font-bold text-[#0369A1]">
                        SCOPUS
                      </span>
                    ) : null}
                    <span className="text-[10px] font-semibold text-[#5C6573]">
                      {publication.year}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug font-semibold text-[#181C21]">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] text-[#414752]">
                    {publication.lecturer?.display_name} · {publication.venue}
                  </p>
                </div>
                <div className="shrink-0 rounded-lg bg-[#F8F9FF] px-2 py-1.5 text-center">
                  <p className="text-[9px] font-semibold text-[#5C6573] uppercase">Sitasi</p>
                  <p className="text-[13px] font-semibold text-[#181C21]">{publication.citations}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionTitle
            title="Berita & Agenda Riset"
            subtitle="Informasi terbaru dari prodi"
            action={
              <Link
                to="/berita"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#00559A] hover:text-[#00457D]"
              >
                Semua berita <ArrowRight className="size-3" />
              </Link>
            }
          />
          <div className="space-y-2.5">
            {news?.data.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.id}`}
                className="bento-card bento-card-hover block p-3.5"
              >
                <div className="flex items-center gap-2 text-[10px] font-semibold text-[#5C6573]">
                  <span className="rounded-md bg-[#E9F3FC] px-2 py-0.5 text-[#00559A]">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3" /> {formatDate(item.published_at)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug font-semibold text-[#181C21]">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#414752]">
                  {item.content}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 mb-12 border-t border-[#DDE2EB] pt-10">
        <div className="grid gap-6 rounded-xl border border-[#DDE2EB] bg-[#F8F9FF] p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#5C6573] uppercase">
              Untuk mahasiswa tingkat akhir
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-[#181C21]">
              Temukan topik skripsi dan dosen pembimbing.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#414752]">
              Jelajahi katalog topik yang dibuka dosen, ajukan minat bimbingan, dan pantau status
              pengajuan dalam satu tempat.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Link
              to="/topik"
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#00559A] px-4 text-sm font-medium text-white transition-colors hover:bg-[#00457D]"
            >
              <GraduationCap className="size-4" /> Lihat Topik Skripsi
            </Link>
            <Link
              to="/masuk"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#B9CCE2] bg-white px-4 text-sm font-medium text-[#00559A] transition-colors hover:bg-[#F2F3FB]"
            >
              Masuk <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: typeof Users
  label: string
  value: string
  note: string
  tone: 'indigo' | 'teal' | 'amber' | 'violet'
}) {
  const tones = {
    indigo: 'bg-[#E9F3FC] text-[#00559A]',
    teal: 'bg-[#E9F3FC] text-[#006EC4]',
    amber: 'bg-[#FEF3C7] text-[#B45309]',
    violet: 'bg-[#F3E8FF] text-[#7E22CE]',
  }
  return (
    <BentoCard className="p-3.5" hover>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold tracking-wide text-[#5C6573] uppercase">{label}</p>
        <span className={`flex size-7 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="size-3.5" />
        </span>
      </div>
      <p className="mt-2 text-[22px] font-semibold tracking-tight text-[#181C21]">{value}</p>
      <p className="mt-0.5 text-[10px] text-[#5C6573]">{note}</p>
    </BentoCard>
  )
}

export function PersonChip({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <PersonAvatar name={name} size="xs" /> {name}
    </span>
  )
}
