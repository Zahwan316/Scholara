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
  Sparkles,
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
      <section className="relative overflow-hidden pt-12 pb-8 text-center sm:pt-16">
        <div className="pointer-events-none absolute top-6 left-1/2 -z-0 size-64 -translate-x-1/2 rounded-full bg-[#7C6FF6]/10 blur-3xl" />
        <span className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E5E1FE] bg-white px-3 py-1 text-[10.5px] font-bold tracking-wide text-[#6366F1] uppercase shadow-sm">
          <Sparkles className="size-3" /> Terintegrasi SINTA & Google Scholar
        </span>
        <h1 className="relative mx-auto mt-4 max-w-3xl text-[30px] leading-[1.12] font-extrabold tracking-tight text-[#111827] sm:text-[42px]">
          Direktori Akademik & Riset Dosen
        </h1>
        <p className="relative mx-auto mt-3 max-w-xl text-sm font-semibold text-gradient-brand sm:text-[15px]">
          Temukan profil dosen, publikasi ilmiah, dan topik skripsi Program Studi Ilmu Komputer
          dalam satu portal terpadu.
        </p>

        <form
          className="relative mx-auto mt-6 flex max-w-2xl items-center gap-2 rounded-full border border-[#EAECF2] bg-white p-1.5 shadow-[0_12px_30px_-18px_rgba(17,24,39,0.25)]"
          onSubmit={(event) => {
            event.preventDefault()
            navigate(`/dosen?search=${encodeURIComponent(search)}`)
          }}
        >
          <Search className="ml-3 size-4 shrink-0 text-[#9CA3AF]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama dosen, bidang keahlian, atau judul publikasi…"
            className="h-9 min-w-0 flex-1 bg-transparent text-xs text-[#111827] outline-none placeholder:text-[#9CA3AF] sm:text-[13px]"
          />
          <button
            type="submit"
            className="h-9 shrink-0 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_8px_16px_-8px_rgba(99,102,241,0.9)] hover:opacity-95"
          >
            Cari Dosen
          </button>
        </form>

        <div className="relative mt-4 flex flex-wrap items-center justify-center gap-1.5">
          <Link
            to="/dosen"
            className="rounded-full bg-[#F1F0FE] px-3 py-1 text-[10.5px] font-semibold text-[#4338CA]"
          >
            Semua KBK
          </Link>
          {kbks?.data.map((kbk) => (
            <Link
              key={kbk.id}
              to={`/dosen?kbk=${kbk.id}`}
              className="rounded-full border border-[#EAECF2] bg-white px-3 py-1 text-[10.5px] font-semibold text-[#6B7280] transition-colors hover:border-[#D9D4FE] hover:text-[#4338CA]"
            >
              {kbk.name}
            </Link>
          ))}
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
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                      <span className="flex items-center gap-1.5 font-semibold text-[#374151]">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: kbk.color_tag }}
                        />
                        {kbk.name}
                      </span>
                      <span className="font-bold text-[#6B7280]">{kbk.lecturers_count} dosen</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#F1F3F9]">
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
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F0FE] text-[#6366F1]">
                  <BookOpen className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <SourceBadge source={publication.source} />
                    {publication.is_scopus ? (
                      <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[9.5px] font-bold text-[#0369A1]">
                        SCOPUS
                      </span>
                    ) : null}
                    <span className="text-[10px] font-semibold text-[#9CA3AF]">
                      {publication.year}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug font-semibold text-[#111827]">
                    {publication.title}
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] text-[#6B7280]">
                    {publication.lecturer?.display_name} · {publication.venue}
                  </p>
                </div>
                <div className="shrink-0 rounded-lg bg-[#F8F9FD] px-2 py-1.5 text-center">
                  <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase">Sitasi</p>
                  <p className="text-[13px] font-bold text-[#111827]">{publication.citations}</p>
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
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6366F1] hover:text-[#4338CA]"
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
                <div className="flex items-center gap-2 text-[10px] font-semibold text-[#9CA3AF]">
                  <span className="rounded-full bg-[#E6FBFB] px-2 py-0.5 text-[#0F766E]">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3" /> {formatDate(item.published_at)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug font-bold text-[#111827]">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                  {item.content}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 mb-12">
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-brand p-7 text-white shadow-[0_20px_50px_-25px_rgba(99,102,241,0.9)] sm:p-9">
          <div className="pointer-events-none absolute -top-10 right-10 size-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="text-[10px] font-bold tracking-[0.2em] text-white/70 uppercase">
                Untuk mahasiswa tingkat akhir
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
                Temukan topik skripsi dan dosen pembimbingmu
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                Jelajahi katalog topik yang dibuka dosen, ajukan minat bimbingan, dan pantau status
                pengajuan dalam satu tempat.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/topik"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-[#4338CA] hover:bg-white/90"
              >
                <GraduationCap className="size-3.5" /> Lihat Topik Skripsi
              </Link>
              <Link
                to="/masuk"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/40 px-4 text-xs font-bold text-white hover:bg-white/10"
              >
                Masuk <ArrowRight className="size-3.5" />
              </Link>
            </div>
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
    indigo: 'bg-[#EEF2FF] text-[#6366F1]',
    teal: 'bg-[#E6FBFB] text-[#0E9F9F]',
    amber: 'bg-[#FEF3C7] text-[#B45309]',
    violet: 'bg-[#F3E8FF] text-[#7E22CE]',
  }
  return (
    <BentoCard className="p-3.5" hover>
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold tracking-wide text-[#9CA3AF] uppercase">{label}</p>
        <span className={`flex size-7 items-center justify-center rounded-lg ${tones[tone]}`}>
          <Icon className="size-3.5" />
        </span>
      </div>
      <p className="mt-2 text-[22px] font-extrabold tracking-tight text-[#111827]">{value}</p>
      <p className="mt-0.5 text-[10px] text-[#9CA3AF]">{note}</p>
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
