import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
  BookOpen,
  Download,
  FileText,
  GraduationCap,
  Quote,
  RefreshCw,
  TrendingUp,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { KbkBarChart } from '@/components/brand/charts'
import { MetricStrip } from '@/components/brand/metric-tile'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatDecimal, formatNumber } from '@/lib/format'

export function AdminReportsPage() {
  const [exporting, setExporting] = useState(false)
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'report'],
    queryFn: api.admin.report,
  })

  const exportCsv = async () => {
    setExporting(true)
    try {
      await api.admin.exportReport()
      toast.success('Laporan akreditasi berhasil diunduh (CSV).')
    } catch (exportError) {
      toast.error(getErrorMessage(exportError))
    } finally {
      setExporting(false)
    }
  }

  const overview = data?.overview

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Pelaporan & Akreditasi"
        title="Laporan Akreditasi Prodi"
        subtitle="Rekap metrik dosen, publikasi, penelitian, dan bimbingan untuk kebutuhan evaluasi."
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => void refetch()}
              className="h-9 rounded-full border-[#EAECF2] text-xs font-semibold"
            >
              <RefreshCw className="size-3.5" /> Muat ulang
            </Button>
            <Button
              onClick={() => void exportCsv()}
              disabled={exporting || !data}
              className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
            >
              <Download className="size-3.5" /> {exporting ? 'Mengunduh…' : 'Ekspor CSV'}
            </Button>
          </>
        }
      />

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading || !data || !overview ? (
        <div className="grid gap-3 lg:grid-cols-2">
          <BentoCard className="p-5">
            <LoadingRows count={4} />
          </BentoCard>
          <BentoCard className="p-5">
            <LoadingRows count={4} />
          </BentoCard>
        </div>
      ) : (
        <>
          <MetricStrip
            columns={4}
            items={[
              {
                label: 'Dosen Terdata',
                value: overview.totals.lecturers,
                suffix: 'orang',
                icon: GraduationCap,
                tone: 'indigo',
                note: `${overview.totals.lecturers_with_scholar} punya ID Scholar`,
              },
              {
                label: 'Publikasi',
                value: overview.totals.publications,
                suffix: 'karya',
                icon: BookOpen,
                tone: 'teal',
                note: `${overview.totals.scopus} Scopus · ${overview.totals.sinta_journal} SINTA 1-2`,
              },
              {
                label: 'Total Sitasi',
                value: overview.totals.citations,
                suffix: 'sitasi',
                icon: Quote,
                tone: 'amber',
                note: `Rata-rata h-index ${overview.totals.h_index_avg}`,
              },
              {
                label: 'Rata-rata SINTA',
                value: formatDecimal(overview.totals.avg_sinta_overall),
                icon: TrendingUp,
                tone: 'violet',
                note: `3 tahun: ${formatDecimal(overview.totals.avg_sinta_3yr)}`,
              },
            ]}
          />

          <div className="grid gap-3 xl:grid-cols-[1fr_1.4fr]">
            <BentoCard className="p-4 sm:p-5">
              <CardHeading
                title="Distribusi per KBK"
                subtitle="Perbandingan publikasi dan sitasi"
                icon={<GraduationCap className="size-4" />}
              />
              <div className="mt-2">
                <KbkBarChart data={overview.kbk_stats} height={240} />
              </div>
            </BentoCard>

            <BentoCard className="p-4 sm:p-5">
              <CardHeading
                title="Capaian Target Prodi"
                subtitle="Indikator utama penilaian kinerja"
                icon={<FileText className="size-4" />}
              />
              <div className="mt-4 space-y-4">
                {overview.progress.map((item) => (
                  <div key={item.key}>
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span className="font-semibold text-[#374151]">{item.label}</span>
                      <span className="font-bold text-[#6366F1]">
                        {item.current}/{item.target} · {item.percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#F1F3F9]">
                      <div
                        className="h-full rounded-full bg-gradient-brand"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
                <p className="rounded-xl bg-[#F8F9FD] px-3 py-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                  Laporan dihasilkan {formatDate(overview.generated_at, true)} dari cache lokal.
                  Lakukan sinkronisasi terlebih dahulu untuk memperbarui angka.
                </p>
              </div>
            </BentoCard>
          </div>

          <BentoCard className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0F2F8] px-4 py-3">
              <CardHeading
                title="Rincian Kinerja Dosen"
                subtitle={`${data.lecturers.length} dosen · siap diekspor untuk akreditasi`}
                icon={<FileText className="size-4" />}
              />
              <span className="text-[10px] font-semibold text-[#9CA3AF]">
                SINTA & Scholar cache · {formatDate(data.generated_at)}
              </span>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#F0F2F8] hover:bg-transparent">
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Dosen
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      KBK
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      SINTA
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      h-index
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Sitasi
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Publikasi
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Riset
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Topik
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                      Sync
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.lecturers.map((lecturer) => (
                    <TableRow key={lecturer.id} className="border-[#F6F7FB]">
                      <TableCell>
                        <p className="text-[11.5px] font-bold text-[#111827]">{lecturer.name}</p>
                        <p className="text-[10px] text-[#9CA3AF]">
                          NIDN {lecturer.nidn} · {lecturer.functional_position}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="text-[10.5px] text-[#4B5563]">
                          {lecturer.kbk ?? '—'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-bold text-[#111827]">
                          {formatDecimal(lecturer.sinta_score_overall)}
                        </span>
                        <p className="text-[9px] text-[#9CA3AF]">
                          3y {formatDecimal(lecturer.sinta_score_3yr)}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#374151]">
                          {lecturer.h_index}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#374151]">
                          {formatNumber(lecturer.total_citations)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#374151]">
                          {lecturer.publications_count}
                        </span>
                        <p className="text-[9px] text-[#9CA3AF]">
                          {lecturer.scopus_publications_count} Scopus ·{' '}
                          {lecturer.featured_publications_count} unggulan
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#374151]">
                          {lecturer.researches_count}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#374151]">
                          {lecturer.thesis_topics_count}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[10px] text-[#6B7280]">
                          {formatDate(lecturer.last_synced_at)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </BentoCard>
        </>
      )}
    </div>
  )
}
