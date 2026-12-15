import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'brutal-hero flex flex-col gap-5 bg-white p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow ? (
          <span className="mb-2 inline-block rounded-[4px] border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#111111] uppercase">
            {eyebrow}
          </span>
        ) : null}
        <h1 className="font-[family-name:var(--font-display)] text-[24px] leading-tight font-extrabold tracking-tight text-[#111111] uppercase sm:text-[30px]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1.5 max-w-2xl text-[14px] leading-6 font-medium text-[#4B5563]">{subtitle}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </div>
  )
}
