import type { ProgressRow as ProgressRowType } from '@/lib/types'
import { cn } from '@/lib/utils'

const toneByKey: Record<string, { bar: string; text: string }> = {
  sinta_1_2: { bar: 'bg-[#38BDF8]', text: 'text-[#111111]' },
  scopus: { bar: 'bg-[#FACC15]', text: 'text-[#111111]' },
  scholar_id: { bar: 'bg-[#4ADE80]', text: 'text-[#111111]' },
}

export function ProgressRow({
  item,
  className,
}: {
  item: Pick<ProgressRowType, 'key' | 'label' | 'current' | 'target' | 'percent'>
  className?: string
}) {
  const tone = toneByKey[item.key] ?? toneByKey.scholar_id

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-bold text-[#111111]">{item.label}</span>
        <span className={cn('font-[family-name:var(--font-mono)] font-bold', tone.text)}>
          {item.percent}%
        </span>
      </div>
      <div className="h-3.5 overflow-hidden rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5]">
        <div
          className={cn('h-full border-r-2 border-[#111111] transition-all duration-500', tone.bar)}
          style={{ width: `${item.percent}%` }}
        />
      </div>
      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-medium text-[#4B5563]">
        <span>
          {item.current} dari {item.target} {item.key === 'scholar_id' ? 'dosen' : 'target'}
        </span>
        <span>{item.percent}%</span>
      </div>
    </div>
  )
}

export function QuotaBar({
  approved,
  quota,
  tone = 'teal',
}: {
  approved: number
  quota: number
  tone?: 'teal' | 'indigo' | 'amber'
}) {
  const value = quota ? Math.min(100, Math.round((approved / quota) * 100)) : 0
  const bar =
    tone === 'teal'
      ? 'bg-[#4ADE80]'
      : tone === 'amber'
        ? 'bg-[#FACC15]'
        : 'bg-[#38BDF8]'

  return (
    <div className="space-y-1.5">
      <div className="h-3 overflow-hidden rounded-[4px] border-2 border-[#111111] bg-[#FFFDF5]">
        <div
          className={cn('h-full transition-all duration-500', value > 0 && 'border-r-2 border-[#111111]', bar)}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#4B5563]">
        {approved}/{quota} mahasiswa · sisa {Math.max(quota - approved, 0)} kuota
      </p>
    </div>
  )
}
