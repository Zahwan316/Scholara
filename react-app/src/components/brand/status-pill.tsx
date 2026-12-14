import { statusLabels, statusTone } from '@/lib/format'
import { cn } from '@/lib/utils'

const tones = {
  teal: 'bg-[#E8F7F0] text-[#15803D]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
  rose: 'bg-[#FFDAD6] text-[#BA1A1A]',
  slate: 'bg-[#F2F3FB] text-[#414752]',
  indigo: 'bg-[#E6F5FF] text-[#00559A]',
}

export function StatusPill({
  status,
  label,
  tone,
  className,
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
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap',
        tones[resolvedTone],
        className,
      )}
    >
      {text}
    </span>
  )
}

export function SourceBadge({ source }: { source: string }) {
  if (source === 'sinta') return <StatusPill label="SINTA" tone="indigo" />
  if (source === 'scholar') return <StatusPill label="Scholar" tone="teal" />
  return <StatusPill label="Manual" tone="slate" />
}
