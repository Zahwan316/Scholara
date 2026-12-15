import { ExternalLink } from 'lucide-react'
import {
  getPrimaryPublicationUrl,
  getScholarPublicationUrl,
  getSintaPublicationUrl,
  type PublicationLinkTarget,
} from '@/lib/format'
import { cn } from '@/lib/utils'

interface FallbackLecturer {
  display_name?: string | null
  sinta_id?: string | null
  scholar_id?: string | null
}

export function PublicationTitleLink({
  publication,
  fallbackLecturer,
  className,
}: {
  publication: PublicationLinkTarget
  fallbackLecturer?: FallbackLecturer | null
  className?: string
}) {
  const href = getPrimaryPublicationUrl(publication, fallbackLecturer)
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-start gap-1.5 underline-offset-2 hover:text-[#111111] hover:underline',
        className,
      )}
    >
      <span>{publication.title}</span>
      <ExternalLink className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
    </a>
  )
}

export function PublicationExternalBadges({
  publication,
  fallbackLecturer,
  className,
}: {
  publication: PublicationLinkTarget
  fallbackLecturer?: FallbackLecturer | null
  className?: string
}) {
  const scholarHref = getScholarPublicationUrl(publication, fallbackLecturer)
  const sintaHref = getSintaPublicationUrl(publication, fallbackLecturer)

  return (
    <div className={cn('flex flex-wrap items-center gap-1.5', className)}>
      <a
        href={scholarHref}
        target="_blank"
        rel="noopener noreferrer"
        data-ui="badge"
        data-tone="teal"
        className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#111111] bg-[#4ADE80] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111]"
      >
        Scholar <ExternalLink className="size-2.5" aria-hidden="true" />
      </a>
      <a
        href={sintaHref}
        target="_blank"
        rel="noopener noreferrer"
        data-ui="badge"
        data-tone="indigo"
        className="inline-flex items-center gap-1 rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#111111] shadow-[2px_2px_0px_#111111] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#111111]"
      >
        SINTA <ExternalLink className="size-2.5" aria-hidden="true" />
      </a>
    </div>
  )
}
