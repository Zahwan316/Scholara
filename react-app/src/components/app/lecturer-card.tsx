import { ArrowUpRight, BookOpen, GraduationCap, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PersonAvatar } from '@/components/brand/avatar'
import { formatNumber } from '@/lib/format'
import type { Lecturer } from '@/lib/types'
import { cn } from '@/lib/utils'

export function LecturerCard({ lecturer }: { lecturer: Lecturer }) {
  return (
    <Link
      to={`/dosen/${lecturer.id}`}
      className="bento-card bento-card-hover group flex h-full flex-col p-4"
    >
      <div className="flex items-start gap-3">
        <PersonAvatar name={lecturer.display_name} src={lecturer.photo_url} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13.5px] leading-tight font-semibold text-[#181C21] group-hover:text-[#00559A]">
            {lecturer.display_name}
          </p>
          <p className="mt-0.5 truncate text-[11px] font-medium text-[#5C6573]">
            NIDN {lecturer.nidn} · {lecturer.functional_position}
          </p>
          {lecturer.kbk ? (
            <span
              className="mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{
                backgroundColor: `${lecturer.kbk.color_tag}14`,
                color: lecturer.kbk.color_tag,
              }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: lecturer.kbk.color_tag }}
              />
              {lecturer.kbk.name}
            </span>
          ) : null}
        </div>
      </div>

      <p className="mt-3 line-clamp-2 min-h-[32px] text-[11.5px] leading-relaxed text-[#414752]">
        {lecturer.expertise ?? lecturer.bio ?? 'Belum ada deskripsi bidang keahlian.'}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <Metric label="SINTA 3Yr" value={lecturer.sinta_score_3yr} />
        <Metric label="h-index" value={lecturer.h_index} />
        <Metric label="Sitasi" value={lecturer.total_citations} />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#ECEEF5] pt-2.5 text-[10.5px] font-medium text-[#5C6573]">
        <span className="flex items-center gap-2.5">
          <span className="flex items-center gap-1">
            <BookOpen className="size-3" /> {lecturer.publications_count}
          </span>
          <span className="flex items-center gap-1">
            <GraduationCap className="size-3" /> {lecturer.thesis_topics_count}
          </span>
          <span className="flex items-center gap-1">
            <Quote className="size-3" /> {formatNumber(lecturer.total_citations)}
          </span>
        </span>
        <span className="flex items-center gap-1 font-semibold text-[#00559A]">
          Lihat Profil <ArrowUpRight className="size-3" />
        </span>
      </div>
    </Link>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <p className="text-[10px] tracking-wide text-[#5C6573] uppercase">{label}</p>
      <p className={cn('mt-1 text-[14px] font-semibold tabular-nums text-[#181C21]')}>
        {typeof value === 'number' ? formatNumber(value) : value}
      </p>
    </div>
  )
}
