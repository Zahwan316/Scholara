import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react'
import { toast } from 'sonner'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard, SectionTitle } from '@/components/brand/bento-card'
import { CitationAreaChart } from '@/components/brand/charts'
import { QuotaBar } from '@/components/brand/progress-row'
import { SourceBadge, StatusPill } from '@/components/brand/status-pill'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { formatDate, formatDecimal, formatNumber } from '@/lib/format'

export function LecturerDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const isStudent = user?.role === 'mahasiswa'
  const [tab, setTab] = useState('publikasi')

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['public', 'lecturer', id],
    queryFn: () => api.public.lecturer(id as string).then((response) => response.data),
    enabled: Boolean(id),
  })

  const bookmarkMutation = useMutation({
    mutationFn: async () => {
      if (!data) return
      if (data.is_bookmarked) await api.mahasiswa.unbookmark(data.lecturer.id)
      else await api.mahasiswa.bookmark(data.lecturer.id)
    },
    onSuccess: () => {
      toast.success(data?.is_bookmarked ? 'Dosen dihapus dari rujukan.' : 'Dosen disimpan ke rujukan.')
      void queryClient.invalidateQueries({ queryKey: ['public', 'lecturer', id] })
      void queryClient.invalidateQueries({ queryKey: ['mahasiswa'] })
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  })

  if (isError) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      </div>
    )
  }

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="bento-card p-6">
          <LoadingRows count={4} />
        </div>
      </div>
    )
  }

  const { lecturer, publications, researches, thesis_topics, trend } = data
  const initialsName = lecturer.display_name

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <Link
        to="/dosen"
        className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6B7280] hover:text-[#4338CA]"
      >
        <ArrowLeft className="size-3.5" /> Kembali ke direktori
      </Link>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <BentoCard className="relative overflow-hidden p-5 sm:p-6">
          <div className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-[#7C6FF6]/10 blur-2xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row">
            <PersonAvatar name={initialsName} src={lecturer.photo_url} size="2xl" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {lecturer.kbk ? (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold"
                    style={{
                      backgroundColor: `${lecturer.kbk.color_tag}14`,
                      color: lecturer.kbk.color_tag,
                    }}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: lecturer.kbk.color_tag }}
                    />
                    {lecturer.kbk.name}
                  </span>
                ) : null}
                <StatusPill label={lecturer.functional_position} tone="indigo" dot={false} />
              </div>
              <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl">
                {lecturer.display_name}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#6B7280]">
                <span className="flex items-center gap-1">
                  <BadgeCheck className="size-3.5 text-[#0E9F9F]" /> NIDN {lecturer.nidn}
                </span>
                {lecturer.email ? (
                  <span className="flex items-center gap-1">
                    <Mail className="size-3.5" /> {lecturer.email}
                  </span>
                ) : null}
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" /> FPMIPA UPI
                </span>
              </div>

              <p className="mt-2.5 max-w-xl text-[11.5px] leading-relaxed text-[#6B7280]">
                {lecturer.bio ?? 'Belum ada deskripsi profil.'}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {lecturer.expertise?.split(',').map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#F8F9FD] px-2.5 py-1 text-[10px] font-semibold text-[#4B5563]"
                  >
                    {item.trim()}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {lecturer.sinta_id ? (
                  <a
                    href={`https://sinta.kemdikbud.go.id/authors/profile/${lecturer.sinta_id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F0FE] px-3 py-1.5 text-[10.5px] font-bold text-[#4338CA] hover:bg-[#E9E6FE]"
                  >
                    SINTA ID · {lecturer.sinta_id} <ExternalLink className="size-3" />
                  </a>
                ) : null}
                {lecturer.scholar_id ? (
                  <a
                    href={`https://scholar.google.com/citations?user=${lecturer.scholar_id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#E6FBFB] px-3 py-1.5 text-[10.5px] font-bold text-[#0F766E] hover:bg-[#D5F7F7]"
                  >
                    Google Scholar <ExternalLink className="size-3" />
                  </a>
                ) : null}
                {isStudent ? (
                  <button
                    type="button"
                    onClick={() => bookmarkMutation.mutate()}
                    disabled={bookmarkMutation.isPending}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EAECF2] bg-white px-3 py-1.5 text-[10.5px] font-bold text-[#4338CA] hover:bg-[#F8F7FF]"
                  >
                    {data.is_bookmarked ? (
                      <>
                        <BookmarkCheck className="size-3" /> Tersimpan
                      </>
                    ) : (
                      <>
                        <Bookmark className="size-3" /> Simpan Dosen
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </BentoCard>

        <BentoCard className="p-5">
          <SectionTitle title="Metrik Akademik" subtitle="Sinkron per sumber data" />
          <div className="grid grid-cols-2 gap-2">
            <MiniMetric
              label="SINTA Overall"
              value={formatDecimal(lecturer.sinta_score_overall)}
              icon={Sparkles}
              tone="indigo"
            />
            <MiniMetric
              label="SINTA 3Yr"
              value={formatDecimal(lecturer.sinta_score_3yr)}
              icon={CalendarDays}
              tone="teal"
            />
            <MiniMetric
              label="Sitasi"
              value={formatNumber(lecturer.total_citations)}
              icon={Quote}
              tone="amber"
            />
            <MiniMetric
              label="h-index"
              value={String(lecturer.h_index)}
              icon={BookOpen}
              tone="violet"
            />
          </div>
          <div className="mt-3 rounded-xl bg-[#F8F9FD] p-2.5 text-[10.5px] text-[#6B7280]">
            <span className="flex items-center justify-between">
              <span>Sinkronisasi terakhir</span>
              <span className="font-semibold text-[#111827]">
                {formatDate(lecturer.last_synced_at, true)}
              </span>
            </span>
            <span className="mt-1.5 flex items-center justify-between">
              <span>Total publikasi</span>
              <span className="font-semibold text-[#111827]">
                {lecturer.publications_count} karya · {lecturer.researches_count} riset
              </span>
            </span>
          </div>
        </BentoCard>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <BentoCard className="p-5">
          <SectionTitle
            title="Tren Sitasi per Tahun"
            subtitle="Akumulasi sitasi publikasi yang tersimpan"
          />
          <CitationAreaChart data={trend} height={210} />
        </BentoCard>

        <BentoCard className="p-5">
          <SectionTitle title="Riwayat Pendidikan" subtitle="Jenjang akademik dosen" />
          <div className="space-y-2.5">
            {(lecturer.education ?? 'Belum ada riwayat pendidikan.')
              .split('\n')
              .filter(Boolean)
              .map((line, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#F1F0FE] text-[10px] font-bold text-[#6366F1]">
                    {index + 1}
                  </span>
                  <p className="text-[11.5px] leading-relaxed text-[#4B5563]">{line}</p>
                </div>
              ))}
          </div>
        </BentoCard>
      </div>

      <div className="mt-4">
        <BentoCard className="p-5">
          <Tabs value={tab} onValueChange={setTab}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <SectionTitle
                title="Portofolio Akademik"
                subtitle={`${publications.length} publikasi · ${researches.length} penelitian · ${thesis_topics.length} topik`}
              />
              <TabsList className="h-8 rounded-full bg-[#F8F9FD] p-0.5">
                <TabsTrigger value="publikasi" className="rounded-full px-3 text-[11px] font-semibold">
                  Publikasi
                </TabsTrigger>
                <TabsTrigger value="penelitian" className="rounded-full px-3 text-[11px] font-semibold">
                  Penelitian
                </TabsTrigger>
                <TabsTrigger value="topik" className="rounded-full px-3 text-[11px] font-semibold">
                  Topik Skripsi
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="publikasi" className="mt-3 space-y-2">
              {publications.length ? (
                publications.map((publication) => (
                  <div
                    key={publication.id}
                    className="flex items-start gap-3 rounded-xl border border-[#F0F2F8] p-3 transition-colors hover:border-[#DDD9FE] hover:bg-[#FCFBFF]"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F0FE] text-[#6366F1]">
                      <BookOpen className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <SourceBadge source={publication.source} />
                        <span className="text-[10px] font-semibold text-[#9CA3AF]">
                          {publication.year}
                        </span>
                        {publication.sinta_tier ? (
                          <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[9px] font-bold text-[#4338CA]">
                            SINTA {publication.sinta_tier}
                          </span>
                        ) : null}
                        {publication.is_scopus ? (
                          <span className="rounded-full bg-[#E0F2FE] px-2 py-0.5 text-[9px] font-bold text-[#0369A1]">
                            SCOPUS
                          </span>
                        ) : null}
                        {publication.is_featured ? (
                          <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-bold text-[#92400E]">
                            UNGGULAN
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-snug font-semibold text-[#111827]">
                        {publication.link ? (
                          <a
                            href={publication.link}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#4338CA]"
                          >
                            {publication.title}
                          </a>
                        ) : (
                          publication.title
                        )}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#6B7280]">{publication.venue}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[15px] font-extrabold text-[#111827]">
                        {publication.citations}
                      </p>
                      <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase">sitasi</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#9CA3AF]">Belum ada publikasi.</p>
              )}
            </TabsContent>

            <TabsContent value="penelitian" className="mt-3 space-y-2">
              {researches.length ? (
                researches.map((research) => (
                  <div
                    key={research.id}
                    className="flex items-start gap-3 rounded-xl border border-[#F0F2F8] p-3"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E6FBFB] text-[#0E9F9F]">
                      <GraduationCap className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusPill status={research.type} />
                        <span className="text-[10px] font-semibold text-[#9CA3AF]">
                          {research.year} · {research.role}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-snug font-semibold text-[#111827]">
                        {research.title}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#6B7280]">
                        {research.funding_source ?? 'Sumber dana belum dicatat'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#9CA3AF]">
                  Belum ada data penelitian/abdimas.
                </p>
              )}
            </TabsContent>

            <TabsContent value="topik" className="mt-3 space-y-2">
              {thesis_topics.length ? (
                thesis_topics.map((topic) => (
                  <div key={topic.id} className="rounded-xl border border-[#F0F2F8] p-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-[12.5px] leading-snug font-semibold text-[#111827]">
                        {topic.title}
                      </p>
                      <StatusPill status={topic.status} />
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                      {topic.description}
                    </p>
                    <div className="mt-2 max-w-xs">
                      <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#9CA3AF]">
                  Belum ada topik skripsi yang dibuka.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </BentoCard>
      </div>
    </div>
  )
}

function MiniMetric({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string
  value: string
  icon: typeof Quote
  tone: 'indigo' | 'teal' | 'amber' | 'violet'
}) {
  const tones = {
    indigo: 'bg-[#EEF2FF] text-[#6366F1]',
    teal: 'bg-[#E6FBFB] text-[#0E9F9F]',
    amber: 'bg-[#FEF3C7] text-[#B45309]',
    violet: 'bg-[#F3E8FF] text-[#7E22CE]',
  }
  return (
    <div className="rounded-xl border border-[#EAECF2] p-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[9.5px] font-semibold tracking-wide text-[#9CA3AF] uppercase">
          {label}
        </span>
        <span className={`flex size-6 items-center justify-center rounded-md ${tones[tone]}`}>
          <Icon className="size-3" />
        </span>
      </div>
      <p className="mt-1.5 text-lg font-extrabold tracking-tight text-[#111827]">{value}</p>
    </div>
  )
}
