import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { BadgeCheck, ExternalLink, GraduationCap, Save, BookMarked } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { BentoCard, CardHeading } from '@/components/brand/bento-card'
import { PersonAvatar } from '@/components/brand/avatar'
import { ErrorState, LoadingRows } from '@/components/brand/states'
import { Button } from '@/components/ui/button'
import { Field, FormGrid, SelectInput, TextArea, TextInput } from '@/components/app/form'
import { api, getErrorMessage } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import {
  formatDate,
  formatDecimal,
  formatNumber,
  getLecturerOrcidUrl,
  getLecturerScholarUrl,
  getLecturerScopusUrl,
  getLecturerSintaUrl,
} from '@/lib/format'

const positions = ['Asisten Ahli', 'Lektor', 'Lektor Kepala', 'Guru Besar']
const titles = ['', 'Dr.', 'Prof. Dr.', 'Prof.', 'Dr. Eng.']

type FormState = {
  name: string
  email: string
  nidn: string
  title: string
  functional_position: string
  education: string
  bio: string
  expertise: string
  sinta_id: string
  scholar_id: string
}

export function DosenProfilePage() {
  const queryClient = useQueryClient()
  const { refresh } = useAuth()
  const [form, setForm] = useState<FormState | null>(null)
  const [saving, setSaving] = useState(false)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['dosen', 'profile'],
    queryFn: api.dosen.profile,
  })

  useEffect(() => {
    if (!data?.data) return
    const lecturer = data.data
    setForm({
      name: lecturer.name,
      email: lecturer.email ?? '',
      nidn: lecturer.nidn,
      title: lecturer.title ?? '',
      functional_position: lecturer.functional_position,
      education: lecturer.education ?? '',
      bio: lecturer.bio ?? '',
      expertise: lecturer.expertise ?? '',
      sinta_id: lecturer.sinta_id ?? '',
      scholar_id: lecturer.scholar_id ?? '',
    })
  }, [data])

  if (isError) {
    return <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
  }

  if (isLoading || !data?.data || !form) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <BentoCard className="p-5">
          <LoadingRows count={6} />
        </BentoCard>
        <BentoCard className="p-5">
          <LoadingRows count={4} />
        </BentoCard>
      </div>
    )
  }

  const lecturer = data.data
  const update = (key: keyof FormState, value: string) =>
    setForm((current) => (current ? { ...current, [key]: value } : current))

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setSaving(true)
    try {
      await api.dosen.updateProfile({
        name: form.name,
        email: form.email,
        nidn: form.nidn,
        title: form.title || null,
        functional_position: form.functional_position || null,
        education: form.education || null,
        bio: form.bio || null,
        expertise: form.expertise || null,
        sinta_id: form.sinta_id || null,
        scholar_id: form.scholar_id || null,
      })
      toast.success('Profil dan ID akademik berhasil diperbarui.')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['dosen'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
      await refresh()
    } catch (saveError) {
      toast.error(getErrorMessage(saveError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Profil Akademik"
        title="Profil & ID Eksternal"
        subtitle="Pastikan nama, NIDN, dan tautan SINTA/Scholar akurat agar sinkronisasi berjalan lancar."
      />

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <form onSubmit={save}>
          <BentoCard className="p-5 sm:p-6">
            <CardHeading
              title="Data Diri & Kepakaran"
              subtitle="Informasi ini tampil pada direktori publik"
              icon={<BadgeCheck className="size-4" />}
            />

            <div className="mt-5 space-y-3.5">
              <FormGrid>
                <Field label="Nama Lengkap (dengan gelar)" required>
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
                <Field label="NIDN" required>
                  <TextInput
                    value={form.nidn}
                    onChange={(event) => update('nidn', event.target.value)}
                    required
                  />
                </Field>
                <Field label="Gelar Depan">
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
                <Field label="Bidang Keahlian" hint="Pisahkan dengan koma.">
                  <TextInput
                    value={form.expertise}
                    onChange={(event) => update('expertise', event.target.value)}
                    placeholder="Machine Learning, Computer Vision, NLP"
                  />
                </Field>
              </FormGrid>

              <Field label="Bio Singkat">
                <TextArea
                  value={form.bio}
                  onChange={(event) => update('bio', event.target.value)}
                  placeholder="Ringkasan fokus riset dan kontribusi Anda…"
                />
              </Field>

              <Field label="Riwayat Pendidikan" hint="Satu baris untuk setiap jenjang.">
                <TextArea
                  value={form.education}
                  onChange={(event) => update('education', event.target.value)}
                  placeholder={'S3 Ilmu Komputer - Institut Teknologi Bandung (2016)\nS2 Ilmu Komputer - Universitas Indonesia (2009)'}
                />
              </Field>

              <div className="rounded-xl border border-[#DDE2EB] bg-[#F8F9FF] p-3.5">
                <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wide text-[#00559A] uppercase">
                  <BookMarked className="size-3.5" /> Integrasi data eksternal
                </p>
                <div className="mt-3">
                  <FormGrid>
                    <Field label="ID SINTA" hint="Contoh: 6012345">
                      <TextInput
                        value={form.sinta_id}
                        onChange={(event) => update('sinta_id', event.target.value)}
                        placeholder="6012345"
                      />
                    </Field>
                    <Field label="ID Google Scholar" hint="Parameter user= pada URL Scholar.">
                      <TextInput
                        value={form.scholar_id}
                        onChange={(event) => update('scholar_id', event.target.value)}
                        placeholder="AbCdEf1234"
                      />
                    </Field>
                  </FormGrid>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#E6E8EF] pt-4">
                <Button
                  type="submit"
                  disabled={saving}
                  className="min-h-[42px] rounded-full bg-[#00559A] px-6 text-[13px] font-semibold text-white hover:bg-[#006EC4]"
                >
                  <Save className="size-4" aria-hidden="true" /> {saving ? 'Menyimpan…' : 'Simpan Perubahan'}
                </Button>
              </div>
            </div>
          </BentoCard>
        </form>

        <div className="space-y-4">
          <BentoCard className="p-5">
            <div className="flex items-center gap-3">
              <PersonAvatar name={lecturer.display_name} src={lecturer.photo_url} size="lg" />
              <div className="min-w-0">
                <p className="text-[14px] leading-tight font-semibold text-[#181C21]">
                  {lecturer.display_name}
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#5C6573]">NIDN {lecturer.nidn}</p>
                {lecturer.kbk ? (
                  <span className="mt-1.5 inline-flex items-center rounded-md bg-[#F2F3FB] px-2.5 py-0.5 text-[11px] font-medium text-[#414752]">
                    {lecturer.kbk.name}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <MiniMetric label="SINTA Overall" value={formatDecimal(lecturer.sinta_score_overall)} />
              <MiniMetric label="SINTA 3Yr" value={formatDecimal(lecturer.sinta_score_3yr)} />
              <MiniMetric label="h-index" value={String(lecturer.h_index)} />
              <MiniMetric label="Sitasi" value={formatNumber(lecturer.total_citations)} />
            </div>

            <div className="mt-4 space-y-2">
              {lecturer.sinta_id ? (
                <a
                  href={getLecturerSintaUrl(lecturer.sinta_id)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] px-3 py-2 text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Buka profil SINTA <ExternalLink className="size-3" />
                </a>
              ) : null}
              {lecturer.scholar_id ? (
                <a
                  href={getLecturerScholarUrl(lecturer.scholar_id)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[4px] border-2 border-[#111111] bg-[#4ADE80] px-3 py-2 text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Buka profil Google Scholar <ExternalLink className="size-3" />
                </a>
              ) : null}
              {lecturer.scopus_id ? (
                <a
                  href={getLecturerScopusUrl(lecturer.scopus_id)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-3 py-2 text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Buka profil Scopus <ExternalLink className="size-3" />
                </a>
              ) : null}
              {lecturer.orcid ? (
                <a
                  href={getLecturerOrcidUrl(lecturer.orcid)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[4px] border-2 border-[#111111] bg-white px-3 py-2 text-[11px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  Buka ORCID <ExternalLink className="size-3" />
                </a>
              ) : null}
            </div>

            <p className="mt-4 text-[10px] leading-relaxed text-[#5C6573]">
              Sinkronisasi terakhir {formatDate(lecturer.last_synced_at, true)}.
            </p>
          </BentoCard>

          <BentoCard className="p-5">
            <CardHeading
              title="Tips Sinkronisasi"
              subtitle="Agar data akademik selalu akurat"
              icon={<GraduationCap className="size-4" />}
            />
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-[#414752]">
              <li>• Pastikan ID SINTA dan Google Scholar terisi dan masih aktif.</li>
              <li>• Nama pada profil sebaiknya sama dengan nama pada sumber eksternal.</li>
              <li>• Jalankan sinkronisasi dari menu Riwayat Sinkronisasi secara berkala.</li>
              <li>• Cache lama tetap dipertahankan bila sumber eksternal tidak tersedia.</li>
            </ul>
          </BentoCard>
        </div>
      </div>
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
