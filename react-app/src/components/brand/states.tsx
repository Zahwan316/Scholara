import type { LucideIcon } from 'lucide-react'
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E1E4EE] bg-[#FBFCFF] px-6 py-10 text-center',
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F1F0FE] text-[#6366F1]">
        <Icon className="size-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#111827]">{title}</p>
      {description ? <p className="mt-1 max-w-sm text-xs text-[#6B7280]">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}

export function ErrorState({
  message,
  onRetry,
  className,
}: {
  message?: string
  onRetry?: () => void
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border border-[#FECACA] bg-[#FFF7F7] px-6 py-10 text-center',
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-2xl bg-[#FEE2E2] text-[#DC2626]">
        <AlertCircle className="size-5" />
      </div>
      <p className="mt-3 text-sm font-semibold text-[#7F1D1D]">Gagal memuat data</p>
      <p className="mt-1 max-w-md text-xs text-[#B91C1C]">
        {message ?? 'Terjadi kesalahan saat menghubungi server.'}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#B91C1C] shadow-sm ring-1 ring-[#FECACA] hover:bg-[#FEF2F2]"
        >
          <RefreshCw className="size-3.5" /> Coba lagi
        </button>
      ) : null}
    </div>
  )
}

export function LoadingGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bento-card animate-pulse p-5">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full bg-[#EEF1F7]" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-3/4 rounded-full bg-[#EEF1F7]" />
              <div className="h-2.5 w-1/2 rounded-full bg-[#F3F5FA]" />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="h-12 rounded-xl bg-[#F6F7FB]" />
            <div className="h-12 rounded-xl bg-[#F6F7FB]" />
            <div className="h-12 rounded-xl bg-[#F6F7FB]" />
          </div>
          <div className="mt-4 h-3 w-1/3 rounded-full bg-[#EEF1F7]" />
        </div>
      ))}
    </div>
  )
}

export { TableLoading, TableEmpty } from '@/components/app/primitives'

export function LoadingRows({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center gap-3 rounded-xl border border-[#F0F2F8] p-3">
          <div className="size-9 animate-pulse rounded-full bg-[#EEF1F7]" />
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-[#EEF1F7]" />
            <div className="h-2 w-1/5 animate-pulse rounded-full bg-[#F3F5FA]" />
          </div>
          <div className="h-6 w-16 animate-pulse rounded-full bg-[#F3F5FA]" />
        </div>
      ))}
    </div>
  )
}
