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
  color_tag: '#00559A',
}

const palette = ['#00559A', '#3B82F6', '#14B8A6', '#F59E0B', '#EC4899', '#10B981', '#00559A']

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
    <div className="space-y-6">
      <PageHeader
        eyebrow="Struktur Keilmuan"
        title="Kelompok Bidang Keahlian"
        subtitle="Atur kelompok keahlian, koordinator, dan identitas warna pada portal."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tambah KBK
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
                    className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                    aria-label="Ubah KBK"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(kbk)}
                    className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                    aria-label="Hapus KBK"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <h3 className="mt-3 text-[14px] font-semibold text-[#181C21]">{kbk.name}</h3>
              <p className="mt-1 line-clamp-2 min-h-[32px] text-[11px] leading-relaxed text-[#414752]">
                {kbk.description ?? 'Belum ada deskripsi kelompok keahlian.'}
              </p>
              <p className="mt-2 text-[10.5px] text-[#5C6573]">
                Koordinator: {kbk.coordinator_name ?? 'Belum ditentukan'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#ECEEF5] pt-3">
                <div className="rounded-lg bg-[#F8F9FF] px-2 py-1.5 text-center">
                  <p className="text-sm font-semibold text-[#181C21]">
                    {kbk.lecturers_count ?? 0}
                  </p>
                  <p className="text-[9px] font-semibold text-[#5C6573] uppercase">Dosen</p>
                </div>
                <div className="rounded-lg bg-[#F8F9FF] px-2 py-1.5 text-center">
                  <p className="text-sm font-semibold text-[#181C21]">
                    {kbk.publications_count ?? 0}
                  </p>
                  <p className="text-[9px] font-semibold text-[#5C6573] uppercase">Publikasi</p>
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={openCreate}
            className="flex min-h-[176px] flex-col items-center justify-center rounded-[24px] border border-dashed border-[#00559A]/35 bg-[#E9F3FC]/40 p-5 text-[#00559A] transition-colors hover:bg-[#E9F3FC]"
          >
            <Plus className="size-5" />
            <span className="mt-1.5 text-xs font-bold">Tambah KBK baru</span>
            <span className="mt-0.5 text-[10px] text-[#5C6573]">Kelompok bidang keahlian</span>
          </button>
        </div>
      )}

      {!isLoading && !data?.data.length ? (
        <EmptyState title="Belum ada KBK" description="Tambahkan kelompok bidang keahlian pertama." />
      ) : null}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-[24px] sm:max-w-lg">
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
                    className="size-7 rounded-md border-2 transition-transform hover:scale-110"
                    style={{
                      backgroundColor: color,
                      borderColor: form.color_tag === color ? '#181C21' : 'transparent',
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
