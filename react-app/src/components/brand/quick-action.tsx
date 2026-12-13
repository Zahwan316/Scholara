import type { LucideIcon } from 'lucide-react'
import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const base =
  'inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition-all disabled:cursor-not-allowed disabled:opacity-60'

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
    variant === 'gradient' &&
      'bg-gradient-brand text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-92',
    variant === 'outline' && 'border-gradient-brand bg-white text-[#4338CA] hover:bg-[#F8F7FF]',
    variant === 'soft' && 'bg-[#F1F0FE] text-[#4338CA] hover:bg-[#E9E6FE]',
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
