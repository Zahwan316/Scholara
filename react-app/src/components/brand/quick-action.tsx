import type { LucideIcon } from 'lucide-react'
import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const base =
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-60'

export function QuickAction({
  icon: Icon,
  label,
  onClick,
  to,
  variant = 'outline',
  disabled = false,
  loading = false,
  className,
}: {
  icon: LucideIcon
  label: string
  onClick?: () => void
  to?: string
  variant?: 'gradient' | 'outline' | 'soft'
  disabled?: boolean
  loading?: boolean
  className?: string
}) {
  const classes = cn(
    base,
    variant === 'gradient' && 'bg-[#00559A] text-white hover:bg-[#00457D]',
    variant === 'outline' &&
      'border border-[#C1C7D4] bg-white text-[#2E3440] hover:bg-[#F2F3FB] hover:text-[#00559A]',
    variant === 'soft' && 'bg-[#F2F1EE] text-[#2E3440] hover:bg-[#E6E8EF]',
    className,
  )

  const content = (
    <>
      {loading ? <Loader2 className="size-3.5 animate-spin" /> : <Icon className="size-3.5" />}
      {label}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled || loading} className={classes}>
      {content}
    </button>
  )
}
