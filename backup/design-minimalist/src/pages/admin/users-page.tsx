import { useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Pencil, Plus, Trash2, UserCog } from 'lucide-react'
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
import { Field, FormGrid, SelectInput, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import { formatDate, roleLabels } from '@/lib/format'
import type { User } from '@/lib/types'

type FormState = {
  name: string
  email: string
  role: string
  nim: string
  password: string
  is_active: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  role: 'mahasiswa',
  nim: '',
  password: '',
  is_active: '1',
}

export function AdminUsersPage() {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<User | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: () => api.admin.users(),
  })

  const filtered = useMemo(() => {
    const rows = data?.data ?? []
    const keyword = search.trim().toLowerCase()
    return rows.filter((user) => {
      const matchesSearch =
        !keyword ||
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        (user.nim ?? '').includes(keyword)
      const matchesRole = !roleFilter || user.role === roleFilter
      return matchesSearch && matchesRole
    })
  }, [data, search, roleFilter])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  const openEdit = (user: User) => {
    setEditing(user)
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      nim: user.nim ?? '',
      password: '',
      is_active: user.is_active ? '1' : '0',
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
        role: form.role,
        nim: form.nim || null,
        is_active: form.is_active === '1',
      }
      if (form.password) payload.password = form.password

      if (editing) await api.admin.updateUser(editing.id, payload)
      else await api.admin.createUser({ ...payload, password: form.password || '123456' })

      toast.success(editing ? 'Pengguna berhasil diperbarui.' : 'Pengguna baru berhasil dibuat.')
      setDialogOpen(false)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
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
      await api.admin.deleteUser(deleting.id)
      toast.success('Pengguna berhasil dihapus.')
      setDeleting(null)
      await queryClient.invalidateQueries({ queryKey: ['admin'] })
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError))
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Manajemen Akun"
        title="Pengguna Sistem"
        subtitle="Kelola akun admin, dosen, dan mahasiswa beserta hak aksesnya."
        actions={
          <Button
            onClick={openCreate}
            className="min-h-[42px] rounded-full bg-[#00559A] px-5 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
          >
            <Plus className="size-4" aria-hidden="true" /> Tambah Pengguna
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-[24px] border border-[#C1C7D4]/40 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Cari nama, email, atau NIM…"
          className="flex-1"
        />
        <div className="w-full sm:w-[180px]">
          <SelectInput
            value={roleFilter || 'all'}
            onValueChange={(value) => setRoleFilter(value === 'all' ? '' : value)}
            options={[
              { value: 'all', label: 'Semua peran' },
              { value: 'admin', label: 'Admin' },
              { value: 'dosen', label: 'Dosen' },
              { value: 'mahasiswa', label: 'Mahasiswa' },
            ]}
          />
        </div>
        <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E9F3FC] px-4 text-[12px] font-semibold text-[#00559A]">
          <UserCog className="size-3.5" aria-hidden="true" /> {filtered.length} akun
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
                    Pengguna
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Peran
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] font-bold tracking-wide text-[#5C6573] uppercase">
                    Terdaftar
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
                  filtered.map((user) => (
                    <TableRow key={user.id} className="border-[#F5F5F2]">
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <PersonAvatar name={user.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-[11.5px] font-semibold text-[#181C21]">
                              {user.name}
                            </p>
                            <p className="truncate text-[10px] text-[#5C6573]">
                              {user.email}
                              {user.nim ? ` · NIM ${user.nim}` : ''}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusPill
                          label={roleLabels[user.role]}
                          tone={
                            user.role === 'admin'
                              ? 'indigo'
                              : user.role === 'dosen'
                                ? 'teal'
                                : 'amber'
                          }
                          dot={false}
                        />
                      </TableCell>
                      <TableCell>
                        <StatusPill
                          label={user.is_active ? 'Aktif' : 'Nonaktif'}
                          tone={user.is_active ? 'teal' : 'slate'}
                        />
                      </TableCell>
                      <TableCell>
                        <span className="text-[10.5px] text-[#414752]">
                          {formatDate(user.created_at)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(user)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#181C21] transition-colors hover:bg-[#E9F3FC] hover:text-[#00559A]"
                            aria-label="Ubah pengguna"
                          >
                            <Pencil className="size-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleting(user)}
                            className="flex size-9 items-center justify-center rounded-full border border-[#C1C7D4]/70 text-[#BA1A1A] transition-colors hover:border-[#BA1A1A]/40 hover:bg-[#FFDAD6]/40"
                            aria-label="Hapus pengguna"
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
                        title="Pengguna tidak ditemukan"
                        description="Ubah kata kunci pencarian atau tambahkan akun baru."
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
              {editing ? 'Ubah Akun Pengguna' : 'Tambah Akun Baru'}
            </DialogTitle>
            <DialogDescription className="text-xs">
              Password default akun baru adalah <span className="font-semibold">123456</span>.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={save} className="space-y-3.5">
            <FormGrid>
              <Field label="Nama Lengkap" required>
                <TextInput
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  required
                />
              </Field>
              <Field label="Email" required>
                <TextInput
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  required
                />
              </Field>
              <Field label="Peran" required>
                <SelectInput
                  value={form.role}
                  onValueChange={(value) => update('role', value)}
                  options={[
                    { value: 'admin', label: 'Admin / Staf Prodi' },
                    { value: 'dosen', label: 'Dosen' },
                    { value: 'mahasiswa', label: 'Mahasiswa' },
                  ]}
                />
              </Field>
              <Field label="NIM" hint="Wajib untuk mahasiswa.">
                <TextInput
                  value={form.nim}
                  onChange={(event) => update('nim', event.target.value)}
                  placeholder="2506630"
                />
              </Field>
              <Field label={editing ? 'Password Baru (opsional)' : 'Password'}>
                <TextInput
                  type="text"
                  value={form.password}
                  onChange={(event) => update('password', event.target.value)}
                  placeholder={editing ? 'Biarkan kosong jika tetap' : '123456'}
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
                {saving ? 'Menyimpan…' : editing ? 'Simpan Perubahan' : 'Buat Akun'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Hapus akun ${deleting?.name ?? ''}?`}
        description="Seluruh data terkait akun ini dapat ikut terhapus. Tindakan tidak dapat dibatalkan."
        loading={deleteLoading}
        onConfirm={() => void remove()}
      />
    </div>
  )
}
