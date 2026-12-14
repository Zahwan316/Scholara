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
  return (
    <div className={cn('bento-card', hover && 'bento-card-hover', className)}>{children}</div>
  )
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
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-[#E9F3FC] text-[#00559A]">
            {icon}
          </div>
        ) : null}
        <div>
          <h3 className="text-[15px] leading-tight font-semibold text-[#181C21]">{title}</h3>
          {subtitle ? <p className="mt-1 text-xs leading-5 text-[#6B7280]">{subtitle}</p> : null}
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
    <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#DDE2EB] pb-3">
      <div>
        <h2 className="font-[family-name:var(--font-heading)] text-[22px] font-semibold tracking-tight text-[#181C21]">
          {title}
        </h2>
        {subtitle ? <p className="mt-1 text-sm text-[#414752]">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  )
}
