import type { LucideIcon } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const toneClasses = {
  indigo: 'bg-[#EEF2FF] text-[#6366F1]',
  teal: 'bg-[#E6FBFB] text-[#0E9F9F]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
  rose: 'bg-[#FFE4E6] text-[#BE123C]',
  sky: 'bg-[#E0F2FE] text-[#0284C7]',
  violet: 'bg-[#F3E8FF] text-[#7E22CE]',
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
    <div className={cn('rounded-2xl border border-[#EAECF2] bg-white p-3.5', className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium tracking-wide text-[#9CA3AF] uppercase">
          {label}
        </span>
        <span className={cn('flex size-8 items-center justify-center rounded-xl', toneClasses[tone])}>
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-xl font-bold tracking-tight text-[#111827]">
          {typeof value === 'number' ? formatNumber(value) : value}
        </span>
        {suffix ? <span className="text-xs font-medium text-[#9CA3AF]">{suffix}</span> : null}
      </div>
      {note ? <p className="mt-1 text-[11px] text-[#9CA3AF]">{note}</p> : null}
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
