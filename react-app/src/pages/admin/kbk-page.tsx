import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { EmptyState, ErrorState } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ConfirmDialog } from '@/components/app/primitives'
import { Field, FormGrid, TextArea, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import type { Kbk } from '@/lib/types'

type FormState = {
  name: string
  description: string
  coordinator_name: string
  color_tag: string
}

const emptyForm: FormState = {
  name: '',
  description: '',
  coordinator_name: '',
  color_tag: '#7C6FF6',
}

const palette = ['#7C6FF6', '#3B82F6', '#14B8A6', '#F59E0B', '#EC4899', '#10B981', '#6366F1']

export function AdminKbkPage() {
  const queryClient = useQueryClient()
  const [params, setParams] = useSearchParams()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Kbk | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<Kbk | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'kbks'],
    queryFn: api.admin.kbks,
  })

  useEffect(() => {
    if (params.get('new') === '1') {
      setEditing(null)
      setForm(emptyForm)
      setDialogOpen(true)
      const next = new URLSearchParams(params)
      next.delete('new')
      setParams(next, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  const openEdit = (kbk: Kbk) => {
    setEditing(kbk)
    setForm({
      name: kbk.name,
      description: kbk.description ?? '',
      coordinator_name: kbk.coordinator_name ?? '',
      color_tag: kbk.color_tag,
    })
    setDialogOpen(true)
  }

  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      if (editing) await api.admin.updateKbk(editing.id, form)
      else await api.admin.createKbk(form)
      toast.success(editing ? 'KBK berhasil diperbarui.' : 'KBK baru berhasil ditambahkan.')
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
      await api.admin.deleteKbk(deleting.id)
      toast.success('KBK berhasil dihapus.')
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
    <div className="space-y-4">
      <PageHeader
        eyebrow="Struktur Keilmuan"
        title="Kelompok Bidang Keahlian"
        subtitle="Atur kelompok keahlian, koordinator, dan identitas warna pada portal."
        actions={
          <Button
            onClick={openCreate}
            className="h-9 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95"
          >
            <Plus className="size-3.5" /> Tambah KBK
          </Button>
        }
      />

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="bento-card h-40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {data?.data.map((kbk) => (
            <div key={kbk.id} className="bento-card bento-card-hover p-5">
              <div className="flex items-start justify-between">
                <span
                  className="flex size-10 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: kbk.color_tag }}
                >
                  <GraduationCap className="size-4.5" />
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(kbk)}
                    className="flex size-7 items-center justify-center rounded-full border border-[#EAECF2] text-[#4B5563] hover:text-[#4338CA]"
                    aria-label="Ubah KBK"
                  >
                    <Pencil className="size-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(kbk)}
                    className="flex size-7 items-center justify-center rounded-full border border-[#EAECF2] text-[#B91C1C] hover:bg-[#FEF2F2]"
                    aria-label="Hapus KBK"
                  >
                    <Trash2 className="size-3" />
                  </button>
                </div>
              </div>
              <h3 className="mt-3 text-[14px] font-bold text-[#111827]">{kbk.name}</h3>
              <p className="mt-1 line-clamp-2 min-h-[32px] text-[11px] leading-relaxed text-[#6B7280]">
                {kbk.description ?? 'Belum ada deskripsi kelompok keahlian.'}
              </p>
              <p className="mt-2 text-[10.5px] text-[#9CA3AF]">
                Koordinator: {kbk.coordinator_name ?? 'Belum ditentukan'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#F1F3F9] pt-3">
                <div className="rounded-lg bg-[#F8F9FD] px-2 py-1.5 text-center">
                  <p className="text-sm font-extrabold text-[#111827]">
                    {kbk.lecturers_count ?? 0}
                  </p>
                  <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase">Dosen</p>
                </div>
                <div className="rounded-lg bg-[#F8F9FD] px-2 py-1.5 text-center">
                  <p className="text-sm font-extrabold text-[#111827]">
                    {kbk.publications_count ?? 0}
                  </p>
                  <p className="text-[9px] font-semibold text-[#9CA3AF] uppercase">Publikasi</p>
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={openCreate}
            className="flex min-h-[176px] flex-col items-center justify-center rounded-[18px] border border-dashed border-[#D9D4FE] bg-[#FBFAFF] p-5 text-[#6366F1] transition-colors hover:bg-[#F5F3FF]"
          >
            <Plus className="size-5" />
            <span className="mt-1.5 text-xs font-bold">Tambah KBK baru</span>
            <span className="mt-0.5 text-[10px] text-[#9CA3AF]">Kelompok bidang keahlian</span>
          </button>
        </div>
      )}

      {!isLoading && !data?.data.length ? (
        <EmptyState title="Belum ada KBK" description="Tambahkan kelompok bidang keahlian pertama." />
      ) : null}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-2xl sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base">
              {editing ? 'Ubah KBK' : 'Tambah Kelompok Bidang Keahlian'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Informasi ini tampil pada direktori publik dan sidebar dashboard.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <Field label="Nama KBK" required>
              <TextInput
                value={form.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Rekayasa Perangkat Lunak"
                required
              />
            </Field>
            <Field label="Koordinator">
              <TextInput
                value={form.coordinator_name}
                onChange={(event) => update('coordinator_name', event.target.value)}
                placeholder="Dr. Budi Santoso, M.Kom."
              />
            </Field>
            <Field label="Deskripsi">
              <TextArea
                value={form.description}
                onChange={(event) => update('description', event.target.value)}
                placeholder="Fokus keilmuan kelompok…"
              />
            </Field>
            <Field label="Warna Identitas">
              <div className="flex flex-wrap items-center gap-1.5">
                {palette.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => update('color_tag', color)}
                    className="size-7 rounded-full border-2 transition-transform hover:scale-110"
                    style={{
                      backgroundColor: color,
                      borderColor: form.color_tag === color ? '#111827' : 'transparent',
                    }}
                    aria-label={`Pilih warna ${color}`}
                  />
                ))}
                <TextInput
                  value={form.color_tag}
                  onChange={(event) => update('color_tag', event.target.value)}
                  className="ml-1 h-8 w-24 font-mono text-[11px]"
                />
              </div>
            </Field>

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
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Tambah KBK'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Hapus KBK ${deleting?.name ?? ''}?`}
        description="KBK hanya dapat dihapus jika tidak memiliki dosen terdaftar."
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
