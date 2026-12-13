import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { BookOpen, GraduationCap, Send, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { QuotaBar } from '@/components/brand/progress-row'
import { StatusPill } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Field, SelectInput, TextArea } from '@/components/app/form'
import { SearchBar } from '@/components/app/primitives'
import { api, getErrorMessage } from '@/lib/api'
import { formatShortDate } from '@/lib/format'
import type { ThesisTopic } from '@/lib/types'

export function MahasiswaTopicsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [kbkId, setKbkId] = useState('')
  const [selected, setSelected] = useState<ThesisTopic | null>(null)
  const [proposal, setProposal] = useState('')
  const [saving, setSaving] = useState(false)

  const { data: kbks } = useQuery({ queryKey: ['public', 'kbks'], queryFn: api.public.kbks })
  const { data: applications } = useQuery({
    queryKey: ['mahasiswa', 'applications'],
    queryFn: () => api.mahasiswa.applications(),
  })
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['mahasiswa', 'topics', { search, kbkId }],
    queryFn: () =>
      api.public.topics({
        search: search || undefined,
        status: 'tersedia',
        kbk_id: kbkId || undefined,
      }),
  })

  const appliedTopicIds = new Set((applications?.data ?? []).map((row) => row.topic_id))

  const openApply = (topic: ThesisTopic) => {
    setSelected(topic)
    setProposal('')
  }

  const apply = async () => {
    if (!selected) return
    if (proposal.trim().length < 20) {
      toast.error('Ringkasan rencana minimal 20 karakter.')
      return
    }
    setSaving(true)
    try {
      await api.mahasiswa.apply({
        topic_id: selected.id,
        proposal_summary: proposal.trim(),
      })
      toast.success('Pengajuan minat berhasil dikirim.', {
        description: 'Pantau status pengajuan pada menu Status Pengajuan.',
      })
      setSelected(null)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['mahasiswa'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (applyError) {
      toast.error(getErrorMessage(applyError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Katalog Bimbingan"
        title="Cari Topik Skripsi"
        subtitle="Temukan topik riset dosen yang sesuai minat Anda, lalu ajukan minat bimbingan."
        actions={
          <Link
            to="/mahasiswa-area/pengajuan"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EAECF2] bg-white px-4 text-xs font-bold text-[#4338CA] hover:bg-[#F8F7FF]"
          >
            <BookOpen className="size-3.5" /> Status Pengajuan
          </Link>
        }
      />

      <div className="grid gap-2 rounded-2xl border border-[#EAECF2] bg-white p-3 shadow-[0_8px_24px_rgba(17,24,39,0.04)] sm:grid-cols-[1fr_200px]">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari topik, deskripsi, atau nama dosen…"
        />
        <SelectInput
          value={kbkId || 'all'}
          onValueChange={(value) => setKbkId(value === 'all' ? '' : value)}
          options={[
            { value: 'all', label: 'Semua KBK' },
            ...(kbks?.data.map((kbk) => ({ value: String(kbk.id), label: kbk.name })) ?? []),
          ]}
        />
      </div>

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="bento-card p-4">
          <LoadingRows count={5} />
        </div>
      ) : data?.data.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {data.data.map((topic) => {
            const alreadyApplied = appliedTopicIds.has(topic.id)
            const full = topic.remaining_quota <= 0
            return (
              <article key={topic.id} className="bento-card flex flex-col p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {topic.lecturer?.kbk ? (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
                      style={{
                        backgroundColor: `${topic.lecturer.kbk.color_tag}14`,
                        color: topic.lecturer.kbk.color_tag,
                      }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: topic.lecturer.kbk.color_tag }}
                      />
                      {topic.lecturer.kbk.name}
                    </span>
                  ) : null}
                  <StatusPill status={topic.status} />
                </div>

                <h3 className="mt-2 line-clamp-2 text-[13.5px] leading-snug font-bold text-[#111827]">
                  {topic.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#6B7280]">
                  {topic.description}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <PersonAvatar
                    name={topic.lecturer?.display_name ?? 'Dosen'}
                    src={topic.lecturer?.photo_url}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-bold text-[#374151]">
                      {topic.lecturer?.display_name}
                    </p>
                    <p className="text-[9.5px] text-[#9CA3AF]">
                      Dibuka {formatShortDate(topic.created_at)}
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                </div>

                <div className="mt-3 border-t border-[#F0F2F8] pt-3">
                  {alreadyApplied ? (
                    <span className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-full bg-[#F1F0FE] text-[11px] font-bold text-[#4338CA]">
                      <Sparkles className="size-3" /> Sudah Diajukan
                    </span>
                  ) : (
                    <Button
                      onClick={() => openApply(topic)}
                      disabled={full}
                      className="h-8 w-full rounded-full bg-gradient-brand text-[11px] font-bold text-white hover:opacity-95 disabled:opacity-50"
                    >
                      <Send className="size-3" /> {full ? 'Kuota Penuh' : 'Ajukan Minat'}
                    </Button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={GraduationCap}
          title="Topik tidak ditemukan"
          description="Ubah kata kunci atau filter KBK untuk melihat topik lain."
        />
      )}

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-base">Ajukan Minat Bimbingan</DialogTitle>
            <DialogDescription className="text-xs">
              {selected?.lecturer?.display_name} · {selected?.title}
            </DialogDescription>
          </DialogHeader>

          {selected ? (
            <div className="space-y-3.5">
              <div className="rounded-xl bg-[#F8F9FD] p-3 text-[10.5px] leading-relaxed text-[#6B7280]">
                <p className="mb-1 font-bold text-[#374151]">Deskripsi Topik</p>
                {selected.description}
              </div>
              <Field
                label="Ringkasan Rencana Penelitian"
                required
                hint="Minimal 20 karakter. Jelaskan latar belakang, tujuan, dan metode singkat."
              >
                <TextArea
                  value={proposal}
                  onChange={(event) => setProposal(event.target.value)}
                  rows={6}
                  placeholder="Saya tertarik meneliti…"
                  required
                />
              </Field>
              <p className="rounded-xl bg-[#FFFBEB] px-3 py-2 text-[10.5px] leading-relaxed text-[#92400E]">
                Pastikan Anda hanya mengajukan satu topik per dosen. Pengajuan dapat dibatalkan
                selama status masih menunggu.
              </p>
            </div>
          ) : null}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setSelected(null)}
              className="h-9 rounded-full text-xs"
            >
              Batal
            </Button>
            <Button
              onClick={() => void apply()}
              disabled={saving}
              className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white hover:opacity-95"
            >
              <Send className="size-3.5" /> {saving ? 'Mengirim…' : 'Kirim Pengajuan'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
