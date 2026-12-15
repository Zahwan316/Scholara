import { useQuery } from '@tanstack/react-query'
import {
  CheckCircle2,
  Database,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  BookMarked,
  XCircle,
} from 'lucide-react'
import { PageHeader } from '@/components/brand/page-header'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusPill } from '@/components/brand/status-pill'
import { SyncButton } from '@/components/app/sync-button'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatNumber, relativeTime, statusLabels } from '@/lib/format'
import type { SyncLog } from '@/lib/types'
import { cn } from '@/lib/utils'

export function DosenSyncPage() {
  const profile = useQuery({
    queryKey: ['dosen', 'profile'],
    queryFn: api.dosen.profile,
  })
  const logs = useQuery({
    queryKey: ['dosen', 'sync', 'logs'],
    queryFn: api.dosen.syncLogs,
  })

  const lecturer = profile.data?.data
  const rows: SyncLog[] = logs.data?.data ?? []
  const successCount = rows.filter((row) => row.status === 'success').length
  const errorCount = rows.filter((row) => row.status === 'error').length

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Integrasi Data Eksternal"
        title="Riwayat Sinkronisasi"
        subtitle="Perbarui publikasi dan metrik dari SINTA serta Google Scholar. Cache lokal tetap aman bila sumber gagal."
        actions={<SyncButton scope="dosen" label="Sync Sekarang" />}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryTile
          icon={Database}
          label="Total Sinkronisasi"
          value={formatNumber(rows.length)}
          note="20 aktivitas terakhir"
          tone="indigo"
        />
        <SummaryTile
          icon={CheckCircle2}
          label="Berhasil"
          value={formatNumber(successCount)}
          note="Tanpa kendala"
          tone="teal"
        />
        <SummaryTile
          icon={XCircle}
          label="Gagal"
          value={formatNumber(errorCount)}
          note="Cache lama dipertahankan"
          tone="amber"
        />
        <SummaryTile
          icon={RefreshCw}
          label="Sinkron Terakhir"
          value={relativeTime(lecturer?.last_synced_at)}
          note="Berdasarkan cache lokal"
          tone="violet"
        />
      </div>

      {profile.isError ? (
        <ErrorState message={getErrorMessage(profile.error)} onRetry={() => void profile.refetch()} />
      ) : profile.isLoading || !lecturer ? (
        <BentoCard className="p-5">
          <LoadingRows count={3} />
        </BentoCard>
      ) : (
        <div className="grid gap-3 xl:grid-cols-[1fr_1.4fr]">
          <BentoCard className="p-5">
            <CardHeading
              title="Koneksi Sumber Akademik"
              subtitle="ID yang digunakan saat sinkronisasi"
              icon={<ShieldCheck className="size-4" />}
            />
            <div className="mt-4 space-y-2">
              <ConnectionRow
                label="SINTA"
                value={lecturer.sinta_id}
                href={
                  lecturer.sinta_id
                    ? `https://sinta.kemdiktisaintek.go.id/authors/profile/${lecturer.sinta_id}`
                    : undefined
                }
                tone="indigo"
              />
              <ConnectionRow
                label="Google Scholar"
                value={lecturer.scholar_id}
                href={
                  lecturer.scholar_id
                    ? `https://scholar.google.com/citations?user=${lecturer.scholar_id}&hl=id`
                    : undefined
                }
                tone="teal"
              />
              <ConnectionRow
                label="Scopus"
                value={lecturer.scopus_id ?? null}
                href={
                  lecturer.scopus_id
                    ? `https://www.scopus.com/authid/detail.uri?authorId=${lecturer.scopus_id}`
                    : undefined
                }
                tone="blue"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <MiniMetric label="SINTA Overall" value={String(lecturer.sinta_score_overall)} />
              <MiniMetric label="SINTA 3 Tahun" value={String(lecturer.sinta_score_3yr)} />
              <MiniMetric label="h-index" value={String(lecturer.h_index)} />
              <MiniMetric label="Sitasi" value={formatNumber(lecturer.total_citations)} />
            </div>
            <p className="mt-4 rounded-xl bg-[#F8F9FF] px-3 py-2 text-[10.5px] leading-relaxed text-[#414752]">
              Terakhir sinkron {formatDate(lecturer.last_synced_at, true)}. Data eksternal hanya
              diambil saat tombol sinkron dijalankan, bukan ketika pengunjung membuka profil publik.
            </p>
          </BentoCard>

          <BentoCard className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E6E8EF] px-4 py-3">
              <CardHeading
                title="Log Aktivitas"
                subtitle="Hasil integrasi terbaru"
                icon={<BookMarked className="size-4" />}
              />
              <span className="text-[10px] font-semibold text-[#5C6573]">
                {rows.length} catatan
              </span>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#E6E8EF] hover:bg-transparent">
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                      Sumber
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                      Status
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                      Hasil
                    </TableHead>
                    <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                      Waktu
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.isLoading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="py-8">
                        <LoadingRows count={3} />
                      </TableCell>
                    </TableRow>
                  ) : rows.length ? (
                    rows.map((log) => (
                      <TableRow key={log.id} className="border-[#F5F5F2]">
                        <TableCell>
                          <span className="text-[10.5px] font-semibold text-[#2E3440]">
                            {statusLabels[log.source] ?? log.source.toUpperCase()}
                          </span>
                          <p className="max-w-xs truncate text-[9.5px] text-[#5C6573]">
                            {log.message}
                          </p>
                        </TableCell>
                        <TableCell>
                          <StatusPill status={log.status} />
                        </TableCell>
                        <TableCell>
                          <span className="text-[10.5px] text-[#414752]">
                            +{log.publications_added} baru · {log.publications_updated} update
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-[10.5px] text-[#414752]">
                            {formatDate(log.created_at, true)}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4} className="py-10 text-center text-xs text-[#5C6573]">
                        Belum ada riwayat. Jalankan sinkronisasi pertama Anda.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </BentoCard>
        </div>
      )}

      <BentoCard className="p-5">
        <CardHeading
          title="Cara Kerja Sinkronisasi"
          subtitle="Aman, terkontrol, dan tetap tersedia offline"
          icon={<RefreshCw className="size-4" />}
        />
        <ol className="mt-3 grid gap-2 text-[11px] leading-relaxed text-[#414752] sm:grid-cols-3">
          <li className="rounded-xl border border-[#E6E8EF] p-3">
            <span className="font-medium text-[#00559A]">1. Ambil data</span> dari SINTA dan Google
            Scholar berdasarkan ID pada profil Anda.
          </li>
          <li className="rounded-xl border border-[#E6E8EF] p-3">
            <span className="font-bold text-[#00559A]">2. Deduplikasi</span> judul dinormalisasi agar
            publikasi yang sama tidak tercatat ganda.
          </li>
          <li className="rounded-xl border border-[#E6E8EF] p-3">
            <span className="font-bold text-[#B45309]">3. Simpan cache.</span> Halaman publik membaca
            database lokal, bukan API eksternal.
          </li>
        </ol>
      </BentoCard>
    </div>
  )
}

function ConnectionRow({
  label,
  value,
  href,
  tone,
}: {
  label: string
  value: string | null
  href?: string
  tone: 'indigo' | 'teal' | 'blue'
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-[#E6E8EF] px-3 py-2">
      <div className="flex items-center gap-2">
        <span
          className={cn(
            'size-2 rounded-md',
            tone === 'indigo' ? 'bg-[#00559A]' : tone === 'blue' ? 'bg-[#2563EB]' : 'bg-[#14B8A6]',
          )}
        />
        <div>
          <p className="text-[11px] font-semibold text-[#181C21]">{label}</p>
          <p className="text-[9.5px] text-[#5C6573]">{value ?? 'Belum terhubung'}</p>
        </div>
      </div>
      {href && value ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="flex size-7 items-center justify-center rounded-md border border-[#DDE2EB] text-[#00559A] hover:bg-[#F2F3FB]"
          aria-label={`Buka profil ${label}`}
        >
          <ExternalLink className="size-3" />
        </a>
      ) : (
        <span className="rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-bold text-[#92400E]">
          Kosong
        </span>
      )}
    </div>
  )
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#F8F9FF] p-2.5 text-center">
      <p className="text-[9px] font-semibold tracking-wide text-[#5C6573] uppercase">{label}</p>
      <p className="mt-0.5 text-base font-semibold text-[#181C21]">{value}</p>
    </div>
  )
}

function SummaryTile({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: typeof Database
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
    <BentoCard className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-wide text-[#5C6573] uppercase">
          {label}
        </span>
        <span className={cn('flex size-7 items-center justify-center rounded-lg', tones[tone])}>
          <Icon className="size-3.5" />
        </span>
      </div>
      <p className="mt-2 text-xl font-semibold tracking-tight text-[#181C21]">{value}</p>
      <p className="mt-0.5 text-[10px] text-[#5C6573]">{note}</p>
    </BentoCard>
  )
}
