import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, Users } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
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
import { SyncButton } from '@/components/app/sync-button'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, formatNumber } from '@/lib/format'
import type { Lecturer } from '@/lib/types'
import { cn } from '@/lib/utils'

type FormState = {
  name: string
  email: string
  password: string
  nidn: string
  title: string
  kbk_id: string
  functional_position: string
  expertise: string
  education: string
  bio: string
  sinta_id: string
  scholar_id: string
  sinta_score_overall: string
  sinta_score_3yr: string
  h_index: string
  total_citations: string
  is_active: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  password: '',
  nidn: '',
  title: '',
  kbk_id: '',
  functional_position: 'Asisten Ahli',
  expertise: '',
  education: '',
  bio: '',
  sinta_id: '',
  scholar_id: '',
  sinta_score_overall: '0',
  sinta_score_3yr: '0',
  h_index: '0',
  total_citations: '0',
  is_active: '1',
}

const titles = ['', 'Dr.', 'Prof. Dr.', 'Prof.', 'Dr. Eng.']
const positions = ['Asisten Ahli', 'Lektor', 'Lektor Kepala', 'Guru Besar']

export function AdminLecturersPage() {
  const queryClient = useQueryClient()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [kbkFilter, setKbkFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Lecturer | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<Lecturer | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'lecturers'],
    queryFn: () => api.admin.lecturers(),
  })
  const { data: kbks } = useQuery({ queryKey: ['admin', 'kbks'], queryFn: api.admin.kbks })

  useEffect(() => {
    if (params.get('new') === '1') {
      openCreate()
      const next = new URLSearchParams(params)
      next.delete('new')
      setParams(next, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((lecturer) => {
      const matchesSearch =
        !keyword ||
        lecturer.display_name.toLowerCase().includes(keyword) ||
        lecturer.nidn.includes(keyword) ||
        (lecturer.expertise ?? '').toLowerCase().includes(keyword)
      const matchesKbk = !kbkFilter || String(lecturer.kbk_id) === kbkFilter
      return matchesSearch && matchesKbk
    })
  }, [data, search, kbkFilter])

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  function openEdit(lecturer: Lecturer) {
    setEditing(lecturer)
    setForm({
      name: lecturer.name,
      email: lecturer.email ?? '',
      password: '',
      nidn: lecturer.nidn,
      title: lecturer.title ?? '',
      kbk_id: lecturer.kbk_id ? String(lecturer.kbk_id) : '',
      functional_position: lecturer.functional_position,
      expertise: lecturer.expertise ?? '',
      education: lecturer.education ?? '',
      bio: lecturer.bio ?? '',
      sinta_id: lecturer.sinta_id ?? '',
      scholar_id: lecturer.scholar_id ?? '',
      sinta_score_overall: String(lecturer.sinta_score_overall),
      sinta_score_3yr: String(lecturer.sinta_score_3yr),
      h_index: String(lecturer.h_index),
      total_citations: String(lecturer.total_citations),
      is_active: '1',
    })
    setDialogOpen(true)
  }

  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      const payload: Record<string, unknown> = {
        name: form.name,
        email: form.email,
        nidn: form.nidn,
        title: form.title || null,
        kbk_id: form.kbk_id ? Number(form.kbk_id) : null,
        functional_position: form.functional_position,
        expertise: form.expertise || null,
        education: form.education || null,
        bio: form.bio || null,
        sinta_id: form.sinta_id || null,
        scholar_id: form.scholar_id || null,
        sinta_score_overall: Number(form.sinta_score_overall || 0),
        sinta_score_3yr: Number(form.sinta_score_3yr || 0),
        h_index: Number(form.h_index || 0),
        total_citations: Number(form.total_citations || 0),
        is_active: form.is_active === '1',
      }
      if (form.password) payload.password = form.password

      if (editing) await api.admin.updateLecturer(editing.id, payload)
      else await api.admin.createLecturer(payload)

      toast.success(editing ? 'Data dosen berhasil diperbarui.' : 'Dosen baru berhasil ditambahkan.')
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
      await api.admin.deleteLecturer(deleting.id)
      toast.success('Dosen dan akunnya berhasil dihapus.')
      setDeleting(null)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
      await queryClient.invalidateQueries({ queryKey: ['public'] })
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError))
    } finally {
      setDeleteLoading(false)
    }
  }

  const deleteMutation = useMutation({ mutationFn: api.admin.deleteLecturer })

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Manajemen Data"
        title="Data Dosen"
        subtitle="Kelola profil akademik, ID SINTA/Scholar, dan metrik dosen prodi."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tambah Dosen
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari nama, NIDN, atau bidang keahlian…"
          className="flex-1"
        />
        <div className="w-full sm:w-[210px]">
          <SelectInput
            value={kbkFilter || 'all'}
            onValueChange={(value) => setKbkFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua KBK' },
              ...(kbks?.data.map((kbk) => ({ value: String(kbk.id), label: kbk.name })) ?? []),
            ]}
          />
        </div>
        <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 text-[12px] font-semibold text-[#00559A]">
          <Users className="size-3.5" aria-hidden="true" /> {filtered.length} dosen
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
                    Dosen
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    KBK & Jabatan
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Metrik
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Sinkron Terakhir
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
                  filtered.map((lecturer) => (
                    <TableRow key={lecturer.id} className="border-[#F5F5F2]">
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <PersonAvatar name={lecturer.display_name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-semibold text-[#181C21]">
                              {lecturer.display_name}
                            </p>
                            <p className="text-[10px] text-[#5C6573]">
                              NIDN {lecturer.nidn} · {lecturer.publications_count} publikasi
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          {lecturer.kbk ? (
                            <span
                              className="inline-flex w-fit items-center gap-1 rounded-md px-2 py-0.5 text-[9.5px] font-semibold"
                              style={{
                                backgroundColor: `${lecturer.kbk.color_tag}14`,
                                color: lecturer.kbk.color_tag,
                              }}
                            >
                              {lecturer.kbk.name}
                            </span>
                          ) : (
                            <span className="text-[10px] text-[#5C6573]">Tanpa KBK</span>
                          )}
                          <span className="text-[10px] text-[#414752]">
                            {lecturer.functional_position}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          <MetricPill label="SINTA" value={formatNumber(lecturer.sinta_score_overall)} />
                          <MetricPill label="H" value={String(lecturer.h_index)} />
                          <MetricPill label="Sitasi" value={formatNumber(lecturer.total_citations)} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-[10.5px] text-[#414752]">
                          {formatDate(lecturer.last_synced_at, true)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <SyncButton lecturerId={lecturer.id} label="Sync" variant="outline" />
                          <button
                            type="button"
                            onClick={() => openEdit(lecturer)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                            aria-label="Ubah dosen"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(lecturer)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                            aria-label="Hapus dosen"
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
                        title="Belum ada data dosen"
                        description="Tambahkan dosen baru untuk mulai mengelola portofolio akademik."
                        action={
                          <Button
                            onClick={openCreate}
                            size="sm"
                            className="min-h-[40px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
                          >
                            <Plus className="size-4" aria-hidden="true" /> Tambah Dosen
                          </Button>
                        }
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
              {editing ? 'Ubah Data Dosen' : 'Tambah Dosen Baru'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Lengkapi profil akademik dan ID sumber data eksternal dosen.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <FormGrid>
              <Field label="Nama Lengkap" required>
                <TextInput
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  placeholder="Budi Santoso, M.Kom."
                  required
                />
              </Field>
              <Field label="Email" required>
                <TextInput
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  placeholder="dosen@scholara.test"
                  required
                />
              </Field>
              <Field label="NIDN" required>
                <TextInput
                  value={form.nidn}
                  onChange={(event) => update('nidn', event.target.value)}
                  placeholder="0412038501"
                  required
                />
              </Field>
              <Field
                label={editing ? 'Password Baru (opsional)' : 'Password Akun'}
                hint={editing ? 'Biarkan kosong jika tidak diubah.' : 'Default: 123456'}
              >
                <TextInput
                  type="text"
                  value={form.password}
                  onChange={(event) => update('password', event.target.value)}
                  placeholder="••••••"
                />
              </Field>
              <Field label="Gelar">
                <SelectInput
                  value={form.title || 'none'}
                  onValueChange={(value) => update('title', value === 'none' ? '' : value)}
                  options={[
                    { value: 'none', label: 'Tanpa gelar depan' },
                    ...titles.filter(Boolean).map((item) => ({ value: item, label: item })),
                  ]}
                />
              </Field>
              <Field label="Jabatan Fungsional">
                <SelectInput
                  value={form.functional_position}
                  onValueChange={(value) => update('functional_position', value)}
                  options={positions.map((item) => ({ value: item, label: item }))}
                />
              </Field>
              <Field label="Kelompok Bidang Keahlian">
                <SelectInput
                  value={form.kbk_id || 'none'}
                  onValueChange={(value) => update('kbk_id', value === 'none' ? '' : value)}
                  options={[
                    { value: 'none', label: 'Belum ditentukan' },
                    ...(kbks?.data.map((kbk) => ({
                      value: String(kbk.id),
                      label: kbk.name,
                    })) ?? []),
                  ]}
                />
              </Field>
              <Field label="Status Akun">
                <SelectInput
                  value={form.is_active}
                  onValueChange={(value) => update('is_active', value)}
                  options={[
                    { value: '1', label: 'Aktif' },
                    { value: '0', label: 'Nonaktif' },
                  ]}
                />
              </Field>
            </FormGrid>

            <Field label="Bidang Keahlian">
              <TextInput
                value={form.expertise}
                onChange={(event) => update('expertise', event.target.value)}
                placeholder="Software Engineering, Clean Architecture, DevOps"
              />
            </Field>

            <Field label="Riwayat Pendidikan" hint="Satu baris untuk setiap jenjang.">
              <TextArea
                value={form.education}
                onChange={(event) => update('education', event.target.value)}
                placeholder={'S3 Ilmu Komputer - Institut Teknologi Bandung (2016)\nS2 Ilmu Komputer - Universitas Indonesia (2009)'}
              />
            </Field>

            <Field label="Bio Singkat">
              <TextArea
                value={form.bio}
                onChange={(event) => update('bio', event.target.value)}
                placeholder="Fokus penelitian dan kontribusi dosen…"
              />
            </Field>

            <FormGrid>
              <Field label="ID SINTA">
                <TextInput
                  value={form.sinta_id}
                  onChange={(event) => update('sinta_id', event.target.value)}
                  placeholder="6012345"
                />
              </Field>
              <Field label="ID Google Scholar">
                <TextInput
                  value={form.scholar_id}
                  onChange={(event) => update('scholar_id', event.target.value)}
                  placeholder="AbCdEf1234"
                />
              </Field>
              <Field label="SINTA Score Overall">
                <TextInput
                  type="number"
                  step="0.01"
                  value={form.sinta_score_overall}
                  onChange={(event) => update('sinta_score_overall', event.target.value)}
                />
              </Field>
              <Field label="SINTA Score 3Yr">
                <TextInput
                  type="number"
                  step="0.01"
                  value={form.sinta_score_3yr}
                  onChange={(event) => update('sinta_score_3yr', event.target.value)}
                />
              </Field>
              <Field label="h-index">
                <TextInput
                  type="number"
                  value={form.h_index}
                  onChange={(event) => update('h_index', event.target.value)}
                />
              </Field>
              <Field label="Total Sitasi">
                <TextInput
                  type="number"
                  value={form.total_citations}
                  onChange={(event) => update('total_citations', event.target.value)}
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
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Tambah Dosen'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Hapus ${deleting?.display_name ?? 'dosen'}?`}
        description="Akun pengguna, publikasi, penelitian, dan topik skripsi terkait akan ikut terhapus. Data tidak dapat dikembalikan."
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md bg-[#F8F9FF] px-1.5 py-0.5 text-[9px] font-semibold text-[#414752]',
      )}
    >
      <span className="text-[#5C6573]">{label}</span> {value}
    </span>
  )
}
