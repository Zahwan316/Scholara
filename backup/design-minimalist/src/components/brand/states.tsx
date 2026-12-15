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
        'flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#C1C7D4]/70 bg-white px-6 py-12 text-center',
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#E9F3FC] text-[#00559A]">
        <Icon className="size-5" aria-hidden="true" />
      </div>
      <p className="mt-3.5 font-[family-name:var(--font-display)] text-[15px] font-bold text-[#181C21]">{title}</p>
      {description ? <p className="mt-1.5 max-w-sm text-[13px] leading-5 text-[#414752]">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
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
        'flex flex-col items-center justify-center rounded-[24px] border border-[#BA1A1A]/25 bg-[#FFDAD6]/30 px-6 py-12 text-center',
        className,
      )}
      role="alert"
    >
      <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#FFDAD6] text-[#BA1A1A]">
        <AlertCircle className="size-5" aria-hidden="true" />
      </div>
      <p className="mt-3.5 font-[family-name:var(--font-display)] text-[15px] font-bold text-[#93000A]">Gagal memuat data</p>
      <p className="mt-1.5 max-w-md text-[13px] leading-5 text-[#BA1A1A]">
        {message ?? 'Terjadi kesalahan saat menghubungi server.'}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-[#BA1A1A] shadow-sm ring-1 ring-[#BA1A1A]/25 transition-colors hover:bg-[#FFDAD6]/40"
        >
          <RefreshCw className="size-4" aria-hidden="true" /> Coba lagi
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
            <div className="h-12 rounded-xl bg-[#F5F5F2]" />
            <div className="h-12 rounded-xl bg-[#F5F5F2]" />
            <div className="h-12 rounded-xl bg-[#F5F5F2]" />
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
        <div key={index} className="flex items-center gap-3 rounded-xl border border-[#E6E8EF] p-3">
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
