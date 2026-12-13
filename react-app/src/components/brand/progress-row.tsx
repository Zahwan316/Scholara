import type { ProgressRow as ProgressRowType } from '@/lib/types'
import { cn } from '@/lib/utils'

const toneByKey: Record<string, { bar: string; text: string }> = {
  sinta_1_2: { bar: 'bg-gradient-to-r from-[#29C7C9] to-[#22B8CF]', text: 'text-[#0E9F9F]' },
  scopus: { bar: 'bg-gradient-to-r from-[#F59E0B] to-[#FBBF24]', text: 'text-[#B45309]' },
  scholar_id: { bar: 'bg-gradient-to-r from-[#7C6FF6] to-[#6366F1]', text: 'text-[#6366F1]' },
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
        <span className="font-medium text-[#374151]">{item.label}</span>
        <span className={cn('font-bold', tone.text)}>
          {item.key === 'scholar_id' ? `${item.percent}%` : `${item.percent}%`}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#F1F3F9]">
        <div
          className={cn('h-full rounded-full transition-all duration-700', tone.bar)}
          style={{ width: `${item.percent}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-[10px] text-[#9CA3AF]">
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
      ? 'bg-gradient-to-r from-[#29C7C9] to-[#22B8CF]'
      : tone === 'amber'
        ? 'bg-gradient-to-r from-[#F59E0B] to-[#FBBF24]'
        : 'bg-gradient-to-r from-[#7C6FF6] to-[#6366F1]'

  return (
    <div className="space-y-1.5">
      <div className="h-2 overflow-hidden rounded-full bg-[#F1F3F9]">
        <div className={cn('h-full rounded-full transition-all duration-700', bar)} style={{ width: `${value}%` }} />
      </div>
      <p className="text-[11px] text-[#9CA3AF]">
        {approved}/{quota} mahasiswa · sisa {Math.max(quota - approved, 0)} kuota
      </p>
    </div>
  )
}
