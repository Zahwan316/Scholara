import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { BookOpen, Pencil, Plus, Star, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { SourceBadge } from '@/components/brand/status-pill'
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
import { PublicationExternalBadges, PublicationTitleLink } from '@/components/app/publication-links'
import { api, getErrorMessage } from '@/lib/api'
import type { Publication } from '@/lib/types'
import { cn } from '@/lib/utils'

type FormState = {
  lecturer_id: string
  title: string
  year: string
  venue: string
  citations: string
  source: string
  link: string
  sinta_tier: string
  is_scopus: string
  is_featured: string
}

const emptyForm = (): FormState => ({
  lecturer_id: '',
  title: '',
  year: String(new Date().getFullYear()),
  venue: '',
  citations: '0',
  source: 'manual',
  link: '',
  sinta_tier: '',
  is_scopus: '0',
  is_featured: '0',
})

export function AdminPublicationsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Publication | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<Publication | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'publications'],
    queryFn: () => api.admin.publications(),
  })
  const { data: lecturers } = useQuery({
    queryKey: ['admin', 'lecturers'],
    queryFn: () => api.admin.lecturers(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((publication) => {
      const matchesSearch =
        !keyword ||
        publication.title.toLowerCase().includes(keyword) ||
        publication.venue.toLowerCase().includes(keyword) ||
        (publication.lecturer?.display_name ?? '').toLowerCase().includes(keyword)
      const matchesSource = !sourceFilter || publication.source === sourceFilter
      return matchesSearch && matchesSource
    })
  }, [data, search, sourceFilter])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm())
    setDialogOpen(true)
  }

  const openEdit = (publication: Publication) => {
    setEditing(publication)
    setForm({
      lecturer_id: String(publication.lecturer_id),
      title: publication.title,
      year: String(publication.year),
      venue: publication.venue,
      citations: String(publication.citations),
      source: publication.source,
      link: publication.link ?? '',
      sinta_tier: publication.sinta_tier ? String(publication.sinta_tier) : '',
      is_scopus: publication.is_scopus ? '1' : '0',
      is_featured: publication.is_featured ? '1' : '0',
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
        year: Number(form.year),
        venue: form.venue,
        citations: Number(form.citations || 0),
        source: form.source,
        link: form.link || null,
        sinta_tier: form.sinta_tier ? Number(form.sinta_tier) : null,
        is_scopus: form.is_scopus === '1',
        is_featured: form.is_featured === '1',
      }
      if (editing) await api.admin.updatePublication(editing.id, payload)
      else await api.admin.createPublication(payload)
      toast.success(editing ? 'Publikasi berhasil diperbarui.' : 'Publikasi berhasil ditambahkan.')
      setDialogOpen(false)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
      await queryClient.invalidateQueries({ queryKey: ['public'] })
    } catch (saveError) {
      toast.error(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  const toggleFeatured = async (publication: Publication) => {
    try {
      await api.admin.updatePublication(publication.id, {
        lecturer_id: publication.lecturer_id,
        title: publication.title,
        year: publication.year,
        venue: publication.venue,
        citations: publication.citations,
        source: publication.source,
        link: publication.link,
        sinta_tier: publication.sinta_tier,
        is_scopus: publication.is_scopus,
        is_featured: !publication.is_featured,
      })
      toast.success(
        publication.is_featured
          ? 'Ditandai bukan publikasi unggulan.'
          : 'Ditandai sebagai publikasi unggulan.',
      )
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
      await queryClient.invalidateQueries({ queryKey: ['public'] })
    } catch (featuredError) {
      toast.error(getErrorMessage(featuredError))
    }
  }

  const remove = async () => {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await api.admin.deletePublication(deleting.id)
      toast.success('Publikasi berhasil dihapus.')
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
        eyebrow="Repositori Ilmiah"
        title="Publikasi Ilmiah"
        subtitle="Kelola publikasi dosen, tandai karya unggulan, dan jaga kualitas data."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tambah Publikasi
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari judul, jurnal, atau nama dosen…"
          className="flex-1"
        />
        <div className="w-full sm:w-[170px]">
          <SelectInput
            value={sourceFilter || 'all'}
            onValueChange={(value) => setSourceFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua sumber' },
              { value: 'sinta', label: 'SINTA' },
              { value: 'scholar', label: 'Google Scholar' },
              { value: 'manual', label: 'Manual' },
            ]}
          />
        </div>
        <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 text-[12px] font-semibold text-[#00559A]">
          <BookOpen className="size-3.5" aria-hidden="true" /> {filtered.length} karya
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
                    Publikasi
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Sumber
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Tahun
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Sitasi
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
                  filtered.map((publication) => (
                    <TableRow key={publication.id} className="border-[#F5F5F2]">
                      <TableCell className="max-w-md">
                        <div className="flex items-start gap-2">
                          <button
                            type="button"
                            onClick={() => void toggleFeatured(publication)}
                            className={cn(
                              'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md',
                              publication.is_featured
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-[#F8F9FF] text-[#5C6573] hover:text-[#B45309]',
                            )}
                            aria-label="Tandai publikasi unggulan"
                          >
                            <Star
                              className={cn('size-3', publication.is_featured && 'fill-current')}
                            />
                          </button>
                          <div className="min-w-0">
                            <p className="line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#181C21]">
                              <PublicationTitleLink publication={publication} />
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-[#5C6573]">
                              {publication.lecturer?.display_name} · {publication.venue}
                            </p>
                            <PublicationExternalBadges publication={publication} className="mt-1.5" />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col items-start gap-1">
                          <SourceBadge source={publication.source} />
                          {publication.is_scopus ? (
                            <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[9px] font-bold text-[#0369A1]">
                              SCOPUS
                            </span>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#2E3440]">
                          {publication.year}
                        </span>
                        {publication.sinta_tier ? (
                          <p className="text-[9px] text-[#5C6573]">SINTA {publication.sinta_tier}</p>
                        ) : null}
                      </TableCell>
                      <TableCell>
                        <span className="text-[11px] font-semibold text-[#181C21]">
                          {publication.citations}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(publication)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                            aria-label="Ubah publikasi"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(publication)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                            aria-label="Hapus publikasi"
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
                        title="Publikasi tidak ditemukan"
                        description="Ubah filter atau tambahkan publikasi baru."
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
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[24px] sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-base">
              {editing ? 'Ubah Publikasi' : 'Tambah Publikasi'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Data manual akan disimpan di cache lokal dan tetap tersedia bagi pengunjung.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <Field label="Dosen Penulis" required>
              <SelectInput
                value={form.lecturer_id}
                onValueChange={(value) => update('lecturer_id', value)}
                placeholder="Pilih dosen"
                options={
                  lecturers?.data.map((lecturer) => ({
                    value: String(lecturer.id),
                    label: lecturer.display_name,
                  })) ?? []
                }
              />
            </Field>
            <Field label="Judul Publikasi" required>
              <TextInput
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
                placeholder="Judul artikel ilmiah…"
                required
              />
            </Field>
            <FormGrid>
              <Field label="Tahun Terbit" required>
                <TextInput
                  type="number"
                  value={form.year}
                  onChange={(event) => update('year', event.target.value)}
                  required
                />
              </Field>
              <Field label="Jurnal / Prosiding" required>
                <TextInput
                  value={form.venue}
                  onChange={(event) => update('venue', event.target.value)}
                  placeholder="Jurnal RESTI"
                  required
                />
              </Field>
              <Field label="Jumlah Sitasi">
                <TextInput
                  type="number"
                  value={form.citations}
                  onChange={(event) => update('citations', event.target.value)}
                />
              </Field>
              <Field label="Sumber Data">
                <SelectInput
                  value={form.source}
                  onValueChange={(value) => update('source', value)}
                  options={[
                    { value: 'manual', label: 'Input manual' },
                    { value: 'sinta', label: 'SINTA' },
                    { value: 'scholar', label: 'Google Scholar' },
                  ]}
                />
              </Field>
              <Field label="SINTA Tier" hint="Isi 1–6, kosongkan jika tidak ada.">
                <TextInput
                  type="number"
                  min={1}
                  max={6}
                  value={form.sinta_tier}
                  onChange={(event) => update('sinta_tier', event.target.value)}
                  placeholder="2"
                />
              </Field>
              <Field label="Tautan Publikasi">
                <TextInput
                  value={form.link}
                  onChange={(event) => update('link', event.target.value)}
                  placeholder="https://…"
                />
              </Field>
              <Field label="Status Scopus">
                <SelectInput
                  value={form.is_scopus}
                  onValueChange={(value) => update('is_scopus', value)}
                  options={[
                    { value: '0', label: 'Bukan Scopus' },
                    { value: '1', label: 'Terindeks Scopus' },
                  ]}
                />
              </Field>
              <Field label="Publikasi Unggulan">
                <SelectInput
                  value={form.is_featured}
                  onValueChange={(value) => update('is_featured', value)}
                  options={[
                    { value: '0', label: 'Reguler' },
                    { value: '1', label: 'Unggulan' },
                  ]}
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
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Tambah Publikasi'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus publikasi ini?"
        description="Data publikasi akan dihapus permanen dari cache lokal."
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
