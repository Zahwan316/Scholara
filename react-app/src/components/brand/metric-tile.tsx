import type { LucideIcon } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const toneClasses = {
  indigo: 'bg-[#E9F3FC] text-[#00559A]',
  teal: 'bg-[#E8F7F0] text-[#15803D]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
  rose: 'bg-[#FFDAD6] text-[#BA1A1A]',
  sky: 'bg-[#E9F3FC] text-[#00559A]',
  violet: 'bg-[#EFEBF9] text-[#4B3B78]',
}

const cardToneClasses = {
  indigo: 'bg-white border-[#C1C7D4]/40',
  teal: 'bg-[#E8F7F0]/70 border-[#15803D]/15',
  amber: 'bg-white border-[#C1C7D4]/40',
  rose: 'bg-white border-[#C1C7D4]/40',
  sky: 'bg-[#E9F3FC]/70 border-[#00559A]/15',
  violet: 'bg-[#EFEBF9]/70 border-[#4B3B78]/15',
}

export function MetricTile({
  label,
  value,
  suffix,
  icon: Icon,
  tone = 'indigo',
  note,
  className,
}: {
  label: string
  value: string | number
  suffix?: string
  icon: LucideIcon
  tone?: keyof typeof toneClasses
  note?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-[24px] border p-5 shadow-[0_1px_2px_rgba(24,28,33,0.04)]',
        cardToneClasses[tone],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-[12px] font-semibold text-[#414752]">
          {label}
        </span>
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-[12px]', toneClasses[tone])}>
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-[family-name:var(--font-display)] text-[28px] leading-none font-extrabold tracking-tight tabular-nums text-[#181C21]">
          {typeof value === 'number' ? formatNumber(value) : value}
        </span>
        {suffix ? <span className="text-[12px] font-medium text-[#5C6573]">{suffix}</span> : null}
      </div>
      {note ? <p className="mt-2 text-[12px] leading-5 text-[#414752]">{note}</p> : null}
    </div>
  )
}

export function MetricStrip({
  items,
  columns = 4,
}: {
  items: Array<{
    label: string
    value: string | number
    suffix?: string
    icon: LucideIcon
    tone?: keyof typeof toneClasses
    note?: string
  }>
  columns?: 2 | 3 | 4
}) {
  return (
    <div
      className={cn(
        'grid gap-3',
        columns === 2 && 'grid-cols-2',
        columns === 3 && 'grid-cols-2 lg:grid-cols-3',
        columns === 4 && 'grid-cols-2 xl:grid-cols-4',
      )}
    >
      {items.map((item) => (
        <MetricTile key={item.label} {...item} />
      ))}
    </div>
  )
}
