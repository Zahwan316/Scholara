import type { LucideIcon } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

const toneClasses = {
  indigo: 'bg-[#38BDF8] text-[#111111]',
  teal: 'bg-[#4ADE80] text-[#111111]',
  amber: 'bg-[#FACC15] text-[#111111]',
  rose: 'bg-[#FB7185] text-[#111111]',
  sky: 'bg-[#38BDF8] text-[#111111]',
  violet: 'bg-[#C084FC] text-[#111111]',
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
      data-ui="kpi-card"
      className={cn(
        'rounded-[6px] border-2 border-[#111111] bg-white p-5 shadow-[4px_4px_0px_#111111]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wide text-[#4B5563] uppercase">
          {label}
        </span>
        <span
          data-ui="kpi-icon"
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#111111]',
            toneClasses[tone],
          )}
        >
          <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-[family-name:var(--font-display)] text-[30px] leading-none font-extrabold tracking-tight tabular-nums text-[#111111]">
          {typeof value === 'number' ? formatNumber(value) : value}
        </span>
        {suffix ? (
          <span className="font-[family-name:var(--font-mono)] text-[12px] font-bold text-[#4B5563]">
            {suffix}
          </span>
        ) : null}
      </div>
      {note ? <p className="mt-2 text-[12px] leading-5 font-medium text-[#4B5563]">{note}</p> : null}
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
      data-ui="kpi-card"
      className={cn(
        'grid gap-4',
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
