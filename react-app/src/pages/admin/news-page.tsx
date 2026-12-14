import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Newspaper, Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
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
import { Field, SelectInput, TextArea, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate } from '@/lib/format'
import type { ResearchNews } from '@/lib/types'

type FormState = {
  title: string
  category: string
  published_at: string
  content: string
}

const categories = ['Hibah', 'Seminar', 'Prestasi', 'Akademik', 'Workshop', 'Kerja Sama']

const emptyForm = (): FormState => ({
  title: '',
  category: 'Hibah',
  published_at: new Date().toISOString().slice(0, 10),
  content: '',
})

export function AdminNewsPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<ResearchNews | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm())
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<ResearchNews | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'news'],
    queryFn: () => api.admin.news(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((news) => {
      const matchesSearch =
        !keyword ||
        news.title.toLowerCase().includes(keyword) ||
        news.content.toLowerCase().includes(keyword)
      const matchesCategory = !categoryFilter || news.category === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [data, search, categoryFilter])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm())
    setDialogOpen(true)
  }

  const openEdit = (news: ResearchNews) => {
    setEditing(news)
    setForm({
      title: news.title,
      category: news.category,
      published_at: news.published_at ?? new Date().toISOString().slice(0, 10),
      content: news.content,
    })
    setDialogOpen(true)
  }

  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      if (editing) await api.admin.updateNews(editing.id, form)
      else await api.admin.createNews(form)
      toast.success(editing ? 'Berita berhasil diperbarui.' : 'Berita berhasil dipublikasikan.')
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
      await api.admin.deleteNews(deleting.id)
      toast.success('Berita berhasil dihapus.')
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
        eyebrow="Publikasi Informasi"
        title="Berita & Pengumuman Riset"
        subtitle="Kelola kabar hibah, seminar, prestasi, dan agenda akademik prodi."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tulis Berita
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari judul atau isi berita…"
          className="flex-1"
        />
        <div className="w-full sm:w-[180px]">
          <SelectInput
            value={categoryFilter || 'all'}
            onValueChange={(value) => setCategoryFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua kategori' },
              ...categories.map((category) => ({ value: category, label: category })),
            ]}
          />
        </div>
        <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 text-[12px] font-semibold text-[#00559A]">
          <Newspaper className="size-3.5" aria-hidden="true" /> {filtered.length} berita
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
                    Judul Berita
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Kategori
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Tanggal
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Penulis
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
                  filtered.map((news) => (
                    <TableRow key={news.id} className="border-[#F5F5F2]">
                      <TableCell className="max-w-md">
                        <p className="line-clamp-2 text-[11.5px] leading-snug font-semibold text-[#181C21]">
                          {news.title}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-[#5C6573]">
                          {news.content}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="rounded-md bg-[#E9F3FC] px-2 py-0.5 text-[9.5px] font-semibold text-[#00559A]">
                          {news.category}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1 text-[10.5px] text-[#414752]">
                          <CalendarDays className="size-3" /> {formatDate(news.published_at)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-[10.5px] text-[#414752]">
                          {news.author ?? 'Admin'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(news)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                            aria-label="Ubah berita"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(news)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                            aria-label="Hapus berita"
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
                        title="Belum ada berita"
                        description="Tulis berita atau pengumuman riset pertama."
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
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-[24px] sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-base">
              {editing ? 'Ubah Berita' : 'Tulis Berita Baru'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Berita akan tampil pada halaman publik dan dashboard mahasiswa.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <Field label="Judul Berita" required>
              <TextInput
                value={form.title}
                onChange={(event) => update('title', event.target.value)}
                required
              />
            </Field>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label="Kategori">
                <SelectInput
                  value={form.category}
                  onValueChange={(value) => update('category', value)}
                  options={categories.map((category) => ({ value: category, label: category }))}
                />
              </Field>
              <Field label="Tanggal Publikasi" required>
                <TextInput
                  type="date"
                  value={form.published_at}
                  onChange={(event) => update('published_at', event.target.value)}
                  required
                />
              </Field>
            </div>
            <Field label="Isi Berita" required>
              <TextArea
                value={form.content}
                onChange={(event) => update('content', event.target.value)}
                placeholder="Tulis isi berita lengkap…"
                className="min-h-32"
                required
              />
            </Field>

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
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Publikasikan'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus berita ini?"
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
