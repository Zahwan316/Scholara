import type { LucideIcon } from 'lucide-react'
import { Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const base =
  'brutal-btn inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[4px] px-4 text-[12.5px] font-extrabold whitespace-nowrap uppercase disabled:cursor-not-allowed disabled:opacity-60'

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
    variant === 'gradient' && 'bg-[#38BDF8] text-[#111111]',
    variant === 'outline' && 'bg-white text-[#111111] hover:bg-[#FFFDF5]',
    variant === 'soft' && 'bg-[#FACC15] text-[#111111]',
    className,
  )

  const content = (
    <>
      {loading ? <Loader2 className="size-3.5 animate-spin" /> : <Icon className="size-3.5" strokeWidth={2.5} />}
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
