import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function BentoCard({
  children,
  className,
  hover = false,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return <div className={cn('bento-card', hover && 'bento-card-hover', className)}>{children}</div>
}

export function CardHeading({
  title,
  subtitle,
  icon,
  action,
  className,
}: {
  title: string
  subtitle?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex items-start justify-between gap-3', className)}>
      <div className="flex items-start gap-3">
        {icon ? (
          <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[4px] border-2 border-[#111111] bg-[#FACC15] text-[#111111]">
            {icon}
          </div>
        ) : null}
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-[15px] leading-tight font-extrabold text-[#111111] uppercase">
            {title}
          </h3>
          {subtitle ? <p className="mt-1 text-xs leading-5 font-medium text-[#4B5563]">{subtitle}</p> : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-extrabold tracking-tight text-[#111111] uppercase sm:text-[24px]">
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-sm font-medium text-[#4B5563]">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  )
}
