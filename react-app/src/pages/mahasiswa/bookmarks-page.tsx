import { Link } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Bookmark, BookOpen, ExternalLink, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/brand/page-header'
import { PersonAvatar } from '@/components/brand/avatar'
import { BentoCard } from '@/components/brand/bento-card'
import { EmptyState, ErrorState, LoadingRows } from '@/components/brand/states'
import { api, getErrorMessage } from '@/lib/api'
import { formatNumber } from '@/lib/format'
import type { Bookmark as BookmarkType } from '@/lib/types'

export function MahasiswaBookmarksPage() {
  const queryClient = useQueryClient()
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['mahasiswa', 'bookmarks'],
    queryFn: api.mahasiswa.bookmarks,
  })

  const remove = async (bookmark: BookmarkType) => {
    try {
      await api.mahasiswa.unbookmark(bookmark.lecturer_id)
      toast.success('Dosen dihapus dari daftar rujukan.')
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['mahasiswa'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (removeError) {
      toast.error(getErrorMessage(removeError))
    }
  }

  const rows = data?.data ?? []

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Rujukan Pribadi"
        title="Dosen Rujukan"
        subtitle="Kumpulan dosen yang Anda simpan untuk referensi topik, konsultasi, dan bimbingan."
        actions={
          <Link
            to="/dosen"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-bold text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)]"
          >
            <BookOpen className="size-3.5" /> Jelajahi Direktori
          </Link>
        }
      />

      {isError ? (
        <ErrorState message={getErrorMessage(error)} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <BentoCard className="p-5">
          <LoadingRows count={4} />
        </BentoCard>
      ) : rows.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((bookmark) => {
            const lecturer = bookmark.lecturer
            if (!lecturer) return null
            return (
              <BentoCard key={bookmark.id} className="flex flex-col p-4" hover>
                <div className="flex items-start gap-3">
                  <PersonAvatar
                    name={lecturer.display_name}
                    src={lecturer.photo_url}
                    size="lg"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] leading-tight font-extrabold text-[#111827]">
                      {lecturer.display_name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#9CA3AF]">
                      NIDN {lecturer.nidn} · {lecturer.functional_position}
                    </p>
                    {lecturer.kbk ? (
                      <span
                        className="mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold"
                        style={{
                          backgroundColor: `${lecturer.kbk.color_tag}14`,
                          color: lecturer.kbk.color_tag,
                        }}
                      >
                        {lecturer.kbk.name}
                      </span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => void remove(bookmark)}
                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#EAECF2] text-[#B91C1C] hover:bg-[#FEF2F2]"
                    aria-label="Hapus dari rujukan"
                  >
                    <Trash2 className="size-3" />
                  </button>
                </div>

                {lecturer.expertise ? (
                  <p className="mt-2 line-clamp-2 text-[10.5px] leading-relaxed text-[#6B7280]">
                    {lecturer.expertise}
                  </p>
                ) : null}

                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  <MiniStat label="Publikasi" value={lecturer.publications_count} />
                  <MiniStat label="Sitasi" value={lecturer.total_citations} />
                  <MiniStat label="h-index" value={lecturer.h_index} />
                </div>

                <div className="mt-auto flex items-center gap-2 pt-3">
                  <Link
                    to={`/dosen/${lecturer.id}`}
                    className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#F1F0FE] text-[10.5px] font-bold text-[#4338CA] hover:bg-[#E9E7FD]"
                  >
                    Lihat Profil <ExternalLink className="size-3" />
                  </Link>
                </div>
              </BentoCard>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="Belum ada dosen rujukan"
          description="Simpan dosen dari halaman direktori atau profil dosen untuk akses cepat."
          action={
            <Link
              to="/dosen"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-[11px] font-bold text-white"
            >
              <BookOpen className="size-3" /> Buka Direktori
            </Link>
          }
        />
      )}
    </div>
  )
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-[#F8F9FD] p-2 text-center">
      <p className="text-[8.5px] font-semibold tracking-wide text-[#9CA3AF] uppercase">{label}</p>
      <p className="mt-0.5 text-sm font-extrabold text-[#111827]">{formatNumber(value)}</p>
    </div>
  )
}
