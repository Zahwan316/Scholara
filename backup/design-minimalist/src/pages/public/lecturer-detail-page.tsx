import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  GraduationCap,
  Mail,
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
    <div className="bg-[#F8F9FF]">
      <section className="sky-hero-eased">
        <div className="mx-auto w-full max-w-[1200px] px-6 pt-28 pb-10 sm:pt-32">
          <nav className="mb-5 flex items-center gap-2 text-[12px] text-[#5C6573]" aria-label="Breadcrumb">
            <Link to="/dosen" className="inline-flex items-center gap-1.5 font-medium hover:text-[#00559A]"><ArrowLeft className="size-3.5" /> Staff Members</Link>
            <span>/</span>
            <span className="font-semibold text-[#00559A]">{lecturer.display_name}</span>
          </nav>

          <div className="rounded-[24px] border border-[#C1C7D4]/40 bg-white p-6 shadow-lg sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <PersonAvatar name={initialsName} src={lecturer.photo_url} size="2xl" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {lecturer.kbk ? (
                    <span className="inline-flex items-center rounded-md bg-[#F2F3FB] px-2.5 py-1 text-[11px] font-semibold text-[#414752]">
                      {lecturer.kbk.name}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center rounded-md bg-[#E6F5FF] px-2.5 py-1 text-[11px] font-semibold text-[#00559A]">{lecturer.functional_position}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E8F7F0] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]"><BadgeCheck className="size-3.5" />Profil terverifikasi</span>
                </div>
                <h1 className="mt-3 font-[family-name:var(--font-display)] text-[28px] font-extrabold tracking-tight text-[#181C21] sm:text-[34px]">{lecturer.display_name}</h1>
                <p className="mt-2 max-w-3xl text-[14px] leading-7 text-[#414752]">{lecturer.bio ?? 'Belum ada deskripsi profil.'}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-[family-name:var(--font-mono)] text-[12px] text-[#414752]">
                  <span>NIDN: <span className="text-[#181C21]">{lecturer.nidn}</span></span>
                  {lecturer.sinta_id ? <a href={`https://sinta.kemdiktisaintek.go.id/authors/profile/${lecturer.sinta_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#00559A]">SINTA: {lecturer.sinta_id} <ExternalLink className="size-3" /></a> : null}
                  {lecturer.scopus_id ? <a href={`https://www.scopus.com/authid/detail.uri?authorId=${lecturer.scopus_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#00559A]">Scopus: {lecturer.scopus_id} <ExternalLink className="size-3" /></a> : null}
                  {lecturer.orcid ? <a href={`https://orcid.org/${lecturer.orcid}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#00559A]">ORCID: {lecturer.orcid} <ExternalLink className="size-3" /></a> : null}
                  {lecturer.email ? <span className="inline-flex items-center gap-1"><Mail className="size-3.5" />{lecturer.email}</span> : null}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {lecturer.scholar_id ? (
                    <a href={`https://scholar.google.com/citations?user=${lecturer.scholar_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 py-2 text-[12px] font-semibold text-[#00559A] hover:bg-[#DDEDF9]">Google Scholar <ExternalLink className="size-3.5" /></a>
                  ) : null}
                  {isStudent ? (
                    <button type="button" onClick={() => bookmarkMutation.mutate()} disabled={bookmarkMutation.isPending} className="inline-flex items-center gap-1.5 rounded-full border border-[#C1C7D4] bg-white px-4 py-2 text-[12px] font-semibold text-[#00559A] hover:bg-[#F2F3FB]">
                      {data.is_bookmarked ? <><BookmarkCheck className="size-3.5" /> Tersimpan</> : <><Bookmark className="size-3.5" /> Simpan Dosen</>}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[20px] border border-black/[0.08] bg-white p-5">
            <p className="text-[12px] font-semibold text-[#00559A]">SINTA Overall</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[28px] font-semibold tracking-tight tabular-nums text-[#181C21]">
              {formatDecimal(lecturer.sinta_score_overall)}
            </p>
            <p className="mt-1 text-[12px] text-[#414752]">Skor kumulatif</p>
          </div>
          <div className="rounded-[20px] border border-black/[0.08] bg-white p-5">
            <p className="text-[12px] font-semibold text-[#15803D]">SINTA 3Yr</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[28px] font-semibold tracking-tight tabular-nums text-[#181C21]">
              {formatDecimal(lecturer.sinta_score_3yr)}
            </p>
            <p className="mt-1 text-[12px] text-[#414752]">3 tahun terakhir</p>
          </div>
          <div className="rounded-[20px] border border-black/[0.08] bg-white p-5">
            <p className="text-[12px] font-semibold text-[#414752]">Total Sitasi</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[28px] font-semibold tracking-tight tabular-nums text-[#181C21]">
              {formatNumber(lecturer.total_citations)}
            </p>
            <p className="mt-1 text-[12px] text-[#414752]">Google Scholar</p>
          </div>
          <div className="rounded-[20px] border border-black/[0.08] bg-white p-5">
            <p className="text-[12px] font-semibold text-[#414752]">h-index</p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[28px] font-semibold tracking-tight tabular-nums text-[#181C21]">
              {formatNumber(lecturer.h_index)}
            </p>
            <p className="mt-1 text-[12px] text-[#414752]">
              Sinkron: {formatDate(lecturer.last_synced_at, true)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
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
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#E9F3FC] text-[10px] font-bold text-[#00559A]">
                    {index + 1}
                  </span>
                  <p className="text-[11.5px] leading-relaxed text-[#2E3440]">{line}</p>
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
              <TabsList className="h-11 rounded-full bg-[#F2F3FB] p-1">
                <TabsTrigger value="publikasi" className="rounded-full px-4 text-[12px] font-semibold">
                  Publikasi
                </TabsTrigger>
                <TabsTrigger value="penelitian" className="rounded-full px-4 text-[12px] font-semibold">
                  Penelitian
                </TabsTrigger>
                <TabsTrigger value="topik" className="rounded-full px-4 text-[12px] font-semibold">
                  Topik Skripsi
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="publikasi" className="mt-3 space-y-2">
              {publications.length ? (
                publications.map((publication) => (
                  <div
                    key={publication.id}
                    className="flex items-start gap-3 rounded-xl border border-[#E6E8EF] p-3 transition-colors hover:border-[#CFE2D9] hover:bg-[#FCFBFF]"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F3FC] text-[#00559A]">
                      <BookOpen className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <SourceBadge source={publication.source} />
                        <span className="text-[10px] font-semibold text-[#5C6573]">
                          {publication.year}
                        </span>
                        {publication.sinta_tier ? (
                          <span className="rounded-md bg-[#E9F3FC] px-2 py-0.5 text-[9px] font-medium text-[#00559A]">
                            SINTA {publication.sinta_tier}
                          </span>
                        ) : null}
                        {publication.is_scopus ? (
                          <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[9px] font-bold text-[#0369A1]">
                            SCOPUS
                          </span>
                        ) : null}
                        {publication.is_featured ? (
                          <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-bold text-[#92400E]">
                            UNGGULAN
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[12.5px] leading-snug font-semibold text-[#181C21]">
                        {publication.link ? (
                          <a
                            href={publication.link}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#00559A]"
                          >
                            {publication.title}
                          </a>
                        ) : (
                          publication.title
                        )}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#414752]">{publication.venue}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-[15px] font-semibold text-[#181C21]">
                        {publication.citations}
                      </p>
                      <p className="text-[9px] font-semibold text-[#5C6573] uppercase">sitasi</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#5C6573]">Belum ada publikasi.</p>
              )}
            </TabsContent>

            <TabsContent value="penelitian" className="mt-3 space-y-2">
              {researches.length ? (
                researches.map((research) => (
                  <div
                    key={research.id}
                    className="flex items-start gap-3 rounded-xl border border-[#E6E8EF] p-3"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F3FC] text-[#006EC4]">
                      <GraduationCap className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusPill status={research.type} />
                        <span className="text-[10px] font-semibold text-[#5C6573]">
                          {research.year} · {research.role}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-snug font-semibold text-[#181C21]">
                        {research.title}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#414752]">
                        {research.funding_source ?? 'Sumber dana belum dicatat'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#5C6573]">
                  Belum ada data penelitian/abdimas.
                </p>
              )}
            </TabsContent>

            <TabsContent value="topik" className="mt-3 space-y-2">
              {thesis_topics.length ? (
                thesis_topics.map((topic) => (
                  <div key={topic.id} className="rounded-xl border border-[#E6E8EF] p-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-[12.5px] leading-snug font-semibold text-[#181C21]">
                        {topic.title}
                      </p>
                      <StatusPill status={topic.status} />
                    </div>
                    <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-[#414752]">
                      {topic.description}
                    </p>
                    <div className="mt-2 max-w-xs">
                      <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-xs text-[#5C6573]">
                  Belum ada topik skripsi yang dibuka.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </BentoCard>
      </div>
      </div>
    </div>
  )
}
