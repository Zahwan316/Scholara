import { ArrowUpRight, BookOpen, GraduationCap, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PersonAvatar } from '@/components/brand/avatar'
import { formatNumber } from '@/lib/format'
import type { Lecturer } from '@/lib/types'

export function LecturerCard({ lecturer }: { lecturer: Lecturer }) {
  return (
    <Link
      to={`/dosen/${lecturer.id}`}
      className="bento-card bento-card-hover group flex h-full flex-col p-5"
    >
      <div className="flex items-start gap-3.5">
        <PersonAvatar name={lecturer.display_name} src={lecturer.photo_url} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-[family-name:var(--font-display)] text-[15px] leading-snug font-bold text-[#181C21] group-hover:text-[#00559A]">
            {lecturer.display_name}
          </p>
          <p className="mt-0.5 truncate text-[12px] font-medium text-[#414752]">
            {lecturer.functional_position}
          </p>
          {lecturer.kbk ? (
            <span
              className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: `${lecturer.kbk.color_tag}14`,
                color: lecturer.kbk.color_tag,
              }}
            >
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: lecturer.kbk.color_tag }}
                aria-hidden="true"
              />
              {lecturer.kbk.name}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 space-y-1 rounded-[16px] bg-[#F2F3FB] px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-[11.5px] text-[#414752]">
        <p className="truncate">NIDN: <span className="text-[#181C21]">{lecturer.nidn}</span></p>
        {lecturer.sinta_id ? <p className="truncate">SINTA: <span className="text-[#181C21]">{lecturer.sinta_id}</span></p> : null}
        {lecturer.scholar_id ? <p className="truncate">Scholar: <span className="text-[#181C21]">{lecturer.scholar_id}</span></p> : null}
      </div>

      <p className="mt-3.5 line-clamp-2 min-h-[38px] text-[13px] leading-5 text-[#414752]">
        {lecturer.expertise ?? lecturer.bio ?? 'Bidang keahlian belum dilengkapi.'}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-[12px] bg-[#E9F3FC] px-2.5 py-2">
          <p className="text-[10px] font-semibold text-[#00559A]">SINTA 3Yr</p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-semibold tabular-nums text-[#181C21]">
            {formatNumber(lecturer.sinta_score_3yr)}
          </p>
        </div>
        <div className="rounded-[12px] bg-[#E8F7F0] px-2.5 py-2">
          <p className="text-[10px] font-semibold text-[#15803D]">h-index</p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-semibold tabular-nums text-[#181C21]">
            {formatNumber(lecturer.h_index)}
          </p>
        </div>
        <div className="rounded-[12px] bg-[#EFEBF9] px-2.5 py-2">
          <p className="text-[10px] font-semibold text-[#4B3B78]">Sitasi</p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-semibold tabular-nums text-[#181C21]">
            {formatNumber(lecturer.total_citations)}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-[#ECEEF5] pt-3.5 text-[12px] font-medium text-[#414752]">
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3.5 text-[#00559A]" aria-hidden="true" /> {lecturer.publications_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="size-3.5 text-[#00559A]" aria-hidden="true" /> {lecturer.thesis_topics_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <Quote className="size-3.5 text-[#00559A]" aria-hidden="true" /> {formatNumber(lecturer.total_citations)}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#00559A]">
          Profil <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
