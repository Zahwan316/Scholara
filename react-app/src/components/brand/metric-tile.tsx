import type { LucideIcon } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const toneClasses = {
  indigo: 'bg-[#E9F3FC] text-[#00559A]',
  teal: 'bg-[#ECF7F4] text-[#2F6F62]',
  amber: 'bg-[#FBF4E6] text-[#8A6420]',
  rose: 'bg-[#FBEFEE] text-[#A14A42]',
  sky: 'bg-[#EFF5F8] text-[#4F6F86]',
  violet: 'bg-[#F3F1EE] text-[#6B6258]',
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
    <div className={cn('rounded-lg border border-[#DDE2EB] bg-white p-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] font-medium tracking-[0.08em] text-[#5C6573] uppercase">
          {label}
        </span>
        <span className={cn('flex size-8 items-center justify-center rounded-md', toneClasses[tone])}>
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold tracking-tight text-[#181C21]">
          {typeof value === 'number' ? formatNumber(value) : value}
        </span>
        {suffix ? <span className="text-xs font-medium text-[#5C6573]">{suffix}</span> : null}
      </div>
      {note ? <p className="mt-1.5 text-[11px] leading-5 text-[#5C6573]">{note}</p> : null}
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
