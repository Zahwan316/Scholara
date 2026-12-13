import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { GraduationCap, Pencil, Plus, Trash2, Users } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { QuotaBar } from '@/components/brand/progress-row'
import { StatusPill } from '@/components/brand/status-pill'
import { EmptyState, ErrorState, TableLoading } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ConfirmDialog, SearchBar } from '@/components/app/primitives'
import { Field, FormGrid, SelectInput, TextArea, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import type { ThesisTopic } from '@/lib/types'

type FormState = {
  title: string
  description: string
  quota: string
  status: string
}

const emptyForm = (): FormState => ({
  title: '',
  description: '',
  quota: '1',
  status: 'tersedia',
})

export function DosenTopicsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<ThesisTopic | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<ThesisTopic | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['dosen', 'topics'],
    queryFn: () => api.dosen.topics(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((topic) => {
      const matchesSearch =
        !keyword ||
        topic.title.toLowerCase().includes(keyword) ||
        topic.description.toLowerCase().includes(keyword)
      const matchesStatus = !statusFilter || topic.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [data, search, statusFilter])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm())
    setDialogOpen(true)
  }

  const openEdit = (topic: ThesisTopic) => {
    setEditing(topic)
    setForm({
      title: topic.title,
      description: topic.description,
      quota: String(topic.quota),
      status: topic.status,
    })
    setDialogOpen(true)
  }

  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        description: form.description,
        quota: Number(form.quota || 1),
        status: form.status,
      }
      if (editing) await api.dosen.updateTopic(editing.id, payload)
      else await api.dosen.createTopic(payload)
      toast.success(editing ? 'Topik skripsi berhasil diperbarui.' : 'Topik skripsi berhasil dibuka.')
      setDialogOpen(false)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['dosen'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (saveError) {
      toast.error(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await api.dosen.deleteTopic(deleting.id)
      toast.success('Topik skripsi berhasil dihapus.')
      setDeleting(null)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['dosen'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError))
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Bimbingan Skripsi"
        title="Topik Skripsi Saya"
        subtitle="Buka topik riset untuk mahasiswa dan pantau sisa kuota bimbingan."
        actions={
          <Button
            onClick={openCreate}
            className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
          >
            <Plus className="size-3.5" /> Buka Topik Baru
          </Button>
        }
      />

      <div className="flex flex-col gap-2 rounded-2xl border border-[#EAECF2] bg-white p-3 shadow-[0_8px_24px_rgba(17,24,39,0.04)] sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari judul atau deskripsi topik…"
          className="flex-1"
        />
        <div className="w-full sm:w-[180px]">
          <SelectInput
            value={statusFilter || 'all'}
            onValueChange={(value) => setStatusFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua status' },
              { value: 'tersedia', label: 'Tersedia' },
              { value: 'penuh', label: 'Penuh' },
              { value: 'ditutup', label: 'Ditutup' },
            ]}
          />
        </div>
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F8F9FD] px-3 text-[11px] font-semibold text-[#6B7280]">
          <GraduationCap className="size-3.5" /> {filtered.length} topik
        </span>
      </div>

      <div className="bento-card overflow-hidden">
        {isError ? (
          <div className="p-4">
            <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-[#F0F2F8] hover:bg-transparent">
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                    Topik
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                    Kuota
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                    Pengajuan
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                    Status
                  </TableHead>
                  <TableHead className="text-right text-[10px] font-bold tracking-wide text-[#9CA3AF] uppercase">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableLoading colSpan={5} />
                ) : filtered.length ? (
                  filtered.map((topic) => (
                    <TableRow key={topic.id} className="border-[#F6F7FB]">
                      <TableCell className="max-w-md">
                        <p className="line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#111827]">
                          {topic.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-[#9CA3AF]">
                          {topic.description}
                        </p>
                      </TableCell>
                      <TableCell className="min-w-[150px]">
                        <QuotaBar approved={topic.approved_count} quota={topic.quota} />
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#374151]">
                          <Users className="size-3" /> {topic.applications_count}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusPill status={topic.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(topic)}
                            className="flex size-7 items-center justify-center rounded-full border border-[#EAECF2] text-[#4B5563] hover:text-[#4338CA]"
                            aria-label="Ubah topik"
                          >
                            <Pencil className="size-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(topic)}
                            className="flex size-7 items-center justify-center rounded-full border border-[#EAECF2] text-[#B91C1C] hover:bg-[#FEF2F2]"
                            aria-label="Hapus topik"
                          >
                            <Trash2 className="size-3" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-10">
                      <EmptyState
                        title="Belum ada topik skripsi"
                        description="Buka topik baru agar mahasiswa dapat mengajukan minat bimbingan."
                      />
                    </td>
                  </tr>
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-base">
              {editing ? 'Ubah Topik Skripsi' : 'Buka Topik Skripsi'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Topik akan tampil pada katalog publik dan dapat diajukan oleh mahasiswa.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <Field label="Judul Topik" required>
              <TextInput
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
                placeholder="Penerapan deep learning untuk…"
                required
              />
            </Field>
            <Field label="Deskripsi" required hint="Minimal 20 karakter, jelaskan ruang lingkup riset.">
              <TextArea
                value={form.description}
                onChange={(event) => update('description', event.target.value)}
                rows={5}
                required
              />
            </Field>
            <FormGrid>
              <Field label="Kuota Mahasiswa" required hint="Maksimal 20 mahasiswa.">
                <TextInput
                  type="number"
                  min={1}
                  max={20}
                  value={form.quota}
                  onChange={(event) => update('quota', event.target.value)}
                  required
                />
              </Field>
              <Field label="Status Topik">
                <SelectInput
                  value={form.status}
                  onValueChange={(value) => update('status', value)}
                  options={[
                    { value: 'tersedia', label: 'Tersedia' },
                    { value: 'penuh', label: 'Penuh' },
                    { value: 'ditutup', label: 'Ditutup' },
                  ]}
                />
              </Field>
            </FormGrid>
            <p className="rounded-xl bg-[#F8F9FD] px-3 py-2 text-[10.5px] leading-relaxed text-[#6B7280]">
              Status akan menyesuaikan otomatis saat pengajuan disetujui hingga kuota terpenuhi.
            </p>

            <div className="flex flex-wrap justify-end gap-2 border-t border-[#F0F2F8] pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="h-9 rounded-full text-xs"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white hover:opacity-95"
              >
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Buka Topik'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus topik skripsi ini?"
        description="Topik dan pengajuan yang terkait akan dihapus permanen."
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
