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
          <p className="truncate font-[family-name:var(--font-display)] text-[15px] leading-snug font-extrabold text-[#111111] group-hover:underline">
            {lecturer.display_name}
          </p>
          <p className="mt-0.5 truncate text-[12px] font-semibold text-[#4B5563]">
            {lecturer.functional_position}
          </p>
          {lecturer.kbk ? (
            <span data-ui="badge" data-tone="violet" className="mt-2 inline-flex items-center rounded-[4px] border-2 border-[#111111] bg-[#C084FC] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#111111]">
              {lecturer.kbk.name}
            </span>
          ) : null}
        </div>
      </div>

      <div data-ui="inner-panel" className="mt-4 space-y-1 rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5] px-3 py-2 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#4B5563]">
        <p className="truncate">
          NIDN: <span className="font-bold text-[#111111]">{lecturer.nidn}</span>
        </p>
        {lecturer.sinta_id ? (
          <p className="truncate">
            SINTA: <span className="font-bold text-[#111111]">{lecturer.sinta_id}</span>
          </p>
        ) : null}
        {lecturer.scholar_id ? (
          <p className="truncate">
            Scholar: <span className="font-bold text-[#111111]">{lecturer.scholar_id}</span>
          </p>
        ) : null}
      </div>

      <p className="mt-3.5 line-clamp-2 min-h-[38px] text-[13px] leading-5 font-medium text-[#4B5563]">
        {lecturer.expertise ?? lecturer.bio ?? 'Bidang keahlian belum diisi.'}
      </p>

      <div data-ui="inner-panel" className="mt-4 grid grid-cols-3 gap-2 rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5] px-3 py-2.5">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#4B5563] uppercase">
            SINTA 3Yr
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-bold tabular-nums text-[#111111]">
            {formatNumber(lecturer.sinta_score_3yr)}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#4B5563] uppercase">
            h-index
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-bold tabular-nums text-[#111111]">
            {formatNumber(lecturer.h_index)}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#4B5563] uppercase">
            Sitasi
          </p>
          <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[14px] font-bold tabular-nums text-[#111111]">
            {formatNumber(lecturer.total_citations)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t-2 border-[#111111] pt-3 text-[12px] font-bold text-[#111111]">
        <span className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px]">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3.5" strokeWidth={2.5} aria-hidden="true" />{' '}
            {lecturer.publications_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="size-3.5" strokeWidth={2.5} aria-hidden="true" />{' '}
            {lecturer.thesis_topics_count}
          </span>
          <span className="inline-flex items-center gap-1">
            <Quote className="size-3.5" strokeWidth={2.5} aria-hidden="true" />{' '}
            {formatNumber(lecturer.total_citations)}
          </span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] px-2 py-0.5 text-[11px] font-extrabold text-[#111111]">
          Profil <ArrowUpRight className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
