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
import { PublicationExternalBadges, PublicationTitleLink } from '@/components/app/publication-links'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import {
  formatDate,
  formatDecimal,
  formatNumber,
  getLecturerOrcidUrl,
  getLecturerScholarUrl,
  getLecturerScopusUrl,
  getLecturerSintaUrl,
} from '@/lib/format'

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
    <div className="bg-[#FFFDF5]">
      <section className="brutal-dots border-b-[3px] border-[#111111]">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-8 sm:py-10">
          <nav
            className="mb-4 inline-flex items-center gap-2 rounded-[4px] border-2 border-[#111111] bg-white px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase shadow-[2px_2px_0px_#111111]"
            aria-label="Breadcrumb"
          >
            <Link to="/dosen" className="inline-flex items-center gap-1.5 hover:underline">
              <ArrowLeft className="size-3.5" strokeWidth={2.5} /> Staff Members
            </Link>
            <span>/</span>
            <span className="truncate text-[#111111]">{lecturer.display_name}</span>
          </nav>

          <div className="brutal-hero bg-white p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <PersonAvatar name={initialsName} src={lecturer.photo_url} size="2xl" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {lecturer.kbk ? (
                    <span className="inline-flex items-center rounded-[4px] border-2 border-[#111111] bg-[#C084FC] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[#111111] uppercase">
                      {lecturer.kbk.name}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[#111111] uppercase">
                    {lecturer.functional_position}
                  </span>
                  {lecturer.sinta_id ? (
                    <span className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#111111] bg-[#4ADE80] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[#111111] uppercase">
                      <BadgeCheck className="size-3.5" strokeWidth={2.5} /> SINTA SYNCED
                    </span>
                  ) : null}
                  {lecturer.scholar_id ? (
                    <span className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold text-[#111111] uppercase">
                      GOOGLE SCHOLAR
                    </span>
                  ) : null}
                </div>
                <h1 className="mt-3 font-[family-name:var(--font-display)] text-[26px] font-extrabold tracking-tight text-[#111111] sm:text-[34px]">
                  {lecturer.display_name}
                </h1>
                <p className="mt-2 max-w-3xl text-[14px] leading-6 font-medium text-[#4B5563]">
                  {lecturer.bio ?? 'Belum ada deskripsi profil.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5] px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-[11.5px] font-medium text-[#111111]">
                  <span>NIDN: <strong>{lecturer.nidn}</strong></span>
                  {lecturer.sinta_id ? (
                    <a
                      href={getLecturerSintaUrl(lecturer.sinta_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold hover:underline"
                    >
                      SINTA ID: {lecturer.sinta_id} <ExternalLink className="size-3" />
                    </a>
                  ) : null}
                  {lecturer.scopus_id ? (
                    <a
                      href={getLecturerScopusUrl(lecturer.scopus_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold hover:underline"
                    >
                      SCOPUS ID: {lecturer.scopus_id} <ExternalLink className="size-3" />
                    </a>
                  ) : null}
                  {lecturer.orcid ? (
                    <a
                      href={getLecturerOrcidUrl(lecturer.orcid)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold hover:underline"
                    >
                      ORCID: {lecturer.orcid} <ExternalLink className="size-3" />
                    </a>
                  ) : null}
                  {lecturer.email ? (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="size-3.5" /> {lecturer.email}
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {lecturer.scholar_id ? (
                    <a
                      href={getLecturerScholarUrl(lecturer.scholar_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="brutal-btn inline-flex items-center gap-1.5 rounded-[4px] bg-[#4ADE80] px-4 py-2 text-[12px] font-extrabold text-[#111111] uppercase"
                    >
                      Google Scholar <ExternalLink className="size-3.5" strokeWidth={2.5} />
                    </a>
                  ) : null}
                  {lecturer.sinta_id ? (
                    <a
                      href={getLecturerSintaUrl(lecturer.sinta_id)}
                      target="_blank"
                      rel="noreferrer"
                      className="brutal-btn inline-flex items-center gap-1.5 rounded-[4px] bg-[#38BDF8] px-4 py-2 text-[12px] font-extrabold text-[#111111] uppercase"
                    >
                      Profil SINTA <ExternalLink className="size-3.5" strokeWidth={2.5} />
                    </a>
                  ) : null}
                  {isStudent ? (
                    <button
                      type="button"
                      onClick={() => bookmarkMutation.mutate()}
                      disabled={bookmarkMutation.isPending}
                      className="brutal-btn inline-flex items-center gap-1.5 rounded-[4px] bg-white px-4 py-2 text-[12px] font-extrabold text-[#111111] uppercase"
                    >
                      {data.is_bookmarked ? (
                        <><BookmarkCheck className="size-3.5" /> Tersimpan</>
                      ) : (
                        <><Bookmark className="size-3.5" /> Simpan Dosen</>
                      )}
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-6 py-10 lg:py-12">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div data-ui="kpi-card" data-tone="indigo" className="rounded-[6px] border-2 border-[#111111] bg-[#38BDF8] p-5 shadow-[4px_4px_0px_#111111]">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
              SINTA Score Overall
            </p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[30px] font-extrabold tracking-tight tabular-nums text-[#111111]">
              {formatDecimal(lecturer.sinta_score_overall)}
            </p>
            <p className="mt-1 text-[12px] font-bold text-[#111111]">Skor kumulatif</p>
          </div>
          <div data-ui="kpi-card" data-tone="teal" className="rounded-[6px] border-2 border-[#111111] bg-[#4ADE80] p-5 shadow-[4px_4px_0px_#111111]">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
              SINTA Score 3Yr
            </p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[30px] font-extrabold tracking-tight tabular-nums text-[#111111]">
              {formatDecimal(lecturer.sinta_score_3yr)}
            </p>
            <p className="mt-1 text-[12px] font-bold text-[#111111]">3 tahun terakhir</p>
          </div>
          <div data-ui="kpi-card" data-tone="violet" className="rounded-[6px] border-2 border-[#111111] bg-[#C084FC] p-5 shadow-[4px_4px_0px_#111111]">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
              Scholar Citations
            </p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[30px] font-extrabold tracking-tight tabular-nums text-[#111111]">
              {formatNumber(lecturer.total_citations)}
            </p>
            <p className="mt-1 text-[12px] font-bold text-[#111111]">Google Scholar</p>
          </div>
          <div data-ui="kpi-card" data-tone="amber" className="rounded-[6px] border-2 border-[#111111] bg-[#FACC15] p-5 shadow-[4px_4px_0px_#111111]">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
              h-index
            </p>
            <p className="mt-2 font-[family-name:var(--font-mono)] text-[30px] font-extrabold tracking-tight tabular-nums text-[#111111]">
              {formatNumber(lecturer.h_index)}
            </p>
            <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111]">
              Sync: {formatDate(lecturer.last_synced_at, false)}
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
              <TabsList className="h-auto flex-wrap gap-1 rounded-[6px] border-2 border-[#111111] bg-white p-1">
                <TabsTrigger value="publikasi" className="rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold uppercase">
                  Publikasi ({publications.length})
                </TabsTrigger>
                <TabsTrigger value="penelitian" className="rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold uppercase">
                  Penelitian ({researches.length})
                </TabsTrigger>
                <TabsTrigger value="topik" className="rounded-[4px] px-3.5 py-1.5 text-[12px] font-bold uppercase">
                  Topik Skripsi ({thesis_topics.length})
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
                        <PublicationTitleLink publication={publication} fallbackLecturer={lecturer} />
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-[#414752]">{publication.venue}</p>
                      <PublicationExternalBadges
                        publication={publication}
                        fallbackLecturer={lecturer}
                        className="mt-2"
                      />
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
