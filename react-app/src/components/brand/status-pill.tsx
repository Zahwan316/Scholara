import { statusLabels, statusTone } from '@/lib/format'
import { cn } from '@/lib/utils'

const tones = {
  teal: 'bg-[#CCFBF1] text-[#0F766E]',
  amber: 'bg-[#FDE68A] text-[#92400E]',
  rose: 'bg-[#FECACA] text-[#991B1B]',
  slate: 'bg-[#F3F4F6] text-[#374151]',
  indigo: 'bg-[#E0E7FF] text-[#3730A3]',
}

export function StatusPill({
  status,
  label,
  tone,
  className,
  dot = true,
}: {
  status?: string
  label?: string
  tone?: keyof typeof tones
  className?: string
  dot?: boolean
}) {
  const resolvedTone = tone ?? (status ? statusTone(status) : 'slate')
  const text = label ?? (status ? (statusLabels[status] ?? status) : '')

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap',
        tones[resolvedTone],
        className,
      )}
    >
      {dot ? (
        <span
          className={cn(
            'size-1.5 rounded-full',
            resolvedTone === 'teal' && 'bg-[#0F766E]',
            resolvedTone === 'amber' && 'bg-[#B45309]',
            resolvedTone === 'rose' && 'bg-[#B91C1C]',
            resolvedTone === 'slate' && 'bg-[#6B7280]',
            resolvedTone === 'indigo' && 'bg-[#4338CA]',
          )}
        />
      ) : null}
      {text}
    </span>
  )
}

export function SourceBadge({ source }: { source: string }) {
  if (source === 'sinta') return <StatusPill label="SINTA" tone="indigo" dot={false} />
  if (source === 'scholar') return <StatusPill label="Scholar" tone="teal" dot={false} />
  return <StatusPill label="Manual" tone="slate" dot={false} />
}
