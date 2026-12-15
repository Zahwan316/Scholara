import { statusLabels, statusTone } from '@/lib/format'
import { cn } from '@/lib/utils'

const tones = {
  teal: 'bg-[#4ADE80] text-[#111111]',
  amber: 'bg-[#FB923C] text-[#111111]',
  rose: 'bg-[#FB7185] text-[#111111]',
  slate: 'bg-white text-[#111111]',
  indigo: 'bg-[#38BDF8] text-[#111111]',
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
      data-ui="badge"
      data-tone={resolvedTone}
      className={cn(
        'inline-flex items-center rounded-[4px] border-2 border-[#111111] px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-bold whitespace-nowrap uppercase',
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
