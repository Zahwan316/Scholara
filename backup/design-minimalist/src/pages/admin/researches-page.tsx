import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { LibraryBig, Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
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
import { Field, FormGrid, SelectInput, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import type { Research } from '@/lib/types'

type FormState = {
  lecturer_id: string
  title: string
  type: string
  funding_source: string
  year: string
  role: string
}

const emptyForm = (): FormState => ({
  lecturer_id: '',
  title: '',
  type: 'penelitian',
  funding_source: '',
  year: String(new Date().getFullYear()),
  role: 'Ketua',
})

export function AdminResearchesPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Research | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<Research | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'researches'],
    queryFn: () => api.admin.researches(),
  })
  const { data: lecturers } = useQuery({
    queryKey: ['admin', 'lecturers'],
    queryFn: () => api.admin.lecturers(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((research) => {
      const matchesSearch =
        !keyword ||
        research.title.toLowerCase().includes(keyword) ||
        (research.lecturer?.display_name ?? '').toLowerCase().includes(keyword)
      const matchesType = !typeFilter || research.type === typeFilter
      return matchesSearch && matchesType
    })
  }, [data, search, typeFilter])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm())
    setDialogOpen(true)
  }

  const openEdit = (research: Research) => {
    setEditing(research)
    setForm({
      lecturer_id: String(research.lecturer_id),
      title: research.title,
      type: research.type,
      funding_source: research.funding_source ?? '',
      year: String(research.year),
      role: research.role,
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
        lecturer_id: Number(form.lecturer_id),
        title: form.title,
        type: form.type,
        funding_source: form.funding_source || null,
        year: Number(form.year),
        role: form.role,
      }
      if (editing) await api.admin.updateResearch(editing.id, payload)
      else await api.admin.createResearch(payload)
      toast.success(editing ? 'Data berhasil diperbarui.' : 'Data berhasil ditambahkan.')
      setDialogOpen(false)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
      await queryClient.invalidateQueries({ queryKey: ['public'] })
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
      await api.admin.deleteResearch(deleting.id)
      toast.success('Data penelitian/abdimas berhasil dihapus.')
      setDeleting(null)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
      await queryClient.invalidateQueries({ queryKey: ['public'] })
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError))
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Portofolio Riset"
        title="Penelitian & Abdimas"
        subtitle="Kelola proyek penelitian dan pengabdian kepada masyarakat dosen."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tambah Data
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari judul atau nama dosen…"
          className="flex-1"
        />
        <div className="w-full sm:w-[180px]">
          <SelectInput
            value={typeFilter || 'all'}
            onValueChange={(value) => setTypeFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua jenis' },
              { value: 'penelitian', label: 'Penelitian' },
              { value: 'abdimas', label: 'Abdimas' },
            ]}
          />
        </div>
        <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 text-[12px] font-semibold text-[#00559A]">
          <LibraryBig className="size-3.5" aria-hidden="true" /> {filtered.length} data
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
                <TableRow className="border-[#E6E8EF] hover:bg-transparent">
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Judul
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Dosen
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Jenis
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Tahun
                  </TableHead>
                  <TableHead className="text-right text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableLoading colSpan={5} />
                ) : filtered.length ? (
                  filtered.map((research) => (
                    <TableRow key={research.id} className="border-[#F5F5F2]">
                      <TableCell className="max-w-sm">
                        <p className="line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#181C21]">
                          {research.title}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#5C6573]">
                          {research.funding_source ?? 'Sumber dana belum dicatat'} · {research.role}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] text-[#2E3440]">
                          {research.lecturer?.display_name}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusPill status={research.type} />
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#2E3440]">
                          {research.year}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(research)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                            aria-label="Ubah data"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(research)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                            aria-label="Hapus data"
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-10">
                      <EmptyState
                        title="Data tidak ditemukan"
                        description="Tambahkan data penelitian atau abdimas baru."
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
        <DialogContent className="rounded-[24px] sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base">
              {editing ? 'Ubah Data Riset' : 'Tambah Penelitian / Abdimas'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Catat kontribusi dosen pada kegiatan penelitian atau pengabdian.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <Field label="Dosen" required>
              <SelectInput
                value={form.lecturer_id}
                onValueChange={(value) => update('lecturer_id', value)}
                options={
                  lecturers?.data.map((lecturer) => ({
                    value: String(lecturer.id),
                    label: lecturer.display_name,
                  })) ?? []
                }
              />
            </Field>
            <Field label="Judul Kegiatan" required>
              <TextInput
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
                required
              />
            </Field>
            <FormGrid>
              <Field label="Jenis">
                <SelectInput
                  value={form.type}
                  onValueChange={(value) => update('type', value)}
                  options={[
                    { value: 'penelitian', label: 'Penelitian' },
                    { value: 'abdimas', label: 'Pengabdian (Abdimas)' },
                  ]}
                />
              </Field>
              <Field label="Tahun" required>
                <TextInput
                  type="number"
                  value={form.year}
                  onChange={(event) => update('year', event.target.value)}
                  required
                />
              </Field>
              <Field label="Peran">
                <SelectInput
                  value={form.role}
                  onValueChange={(value) => update('role', value)}
                  options={[
                    { value: 'Ketua', label: 'Ketua' },
                    { value: 'Anggota', label: 'Anggota' },
                  ]}
                />
              </Field>
              <Field label="Sumber Dana">
                <TextInput
                  value={form.funding_source}
                  onChange={(event) => update('funding_source', event.target.value)}
                  placeholder="Hibah Penelitian Internal UPI"
                />
              </Field>
            </FormGrid>

            <div className="flex flex-wrap justify-end gap-2 border-t border-[#E6E8EF] pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="min-h-[40px] rounded-full px-5 text-[13px] font-semibold"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="min-h-[40px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
              >
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Tambah Data'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus data riset ini?"
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
