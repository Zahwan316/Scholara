import type { LucideIcon } from 'lucide-react'
import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const base =
  'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60'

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
    variant === 'gradient' && 'bg-[#00559A] text-white hover:bg-[#006EC4]',
    variant === 'outline' &&
      'border border-[#C1C7D4]/70 bg-white text-[#181C21] hover:bg-[#E9F3FC] hover:text-[#00559A]',
    variant === 'soft' && 'bg-[#F2F3FB] text-[#181C21] hover:bg-[#ECEEF5]',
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
