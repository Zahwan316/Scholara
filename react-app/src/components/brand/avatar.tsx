import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { avatarGradient, initials } from '@/lib/format'
import { cn } from '@/lib/utils'

const sizeClasses = {
  xs: 'size-7 text-[10px]',
  sm: 'size-9 text-xs',
  md: 'size-11 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-20 text-xl',
  '2xl': 'size-24 text-2xl',
}

export function PersonAvatar({
  name,
  src,
  size = 'md',
  className,
  ring = false,
}: {
  name: string
  src?: string | null
  size?: keyof typeof sizeClasses
  className?: string
  ring?: boolean
}) {
  return (
    <Avatar
      className={cn(
        'shrink-0 font-semibold text-white shadow-sm',
        sizeClasses[size],
        ring && 'ring-2 ring-white ring-offset-2 ring-offset-[#F1F0FE]',
        className,
      )}
      style={{ backgroundImage: avatarGradient(name) }}
    >
      {src ? <AvatarImage src={src} alt={name} className="object-cover" /> : null}
      <AvatarFallback
        className="bg-transparent text-white"
        style={{ backgroundImage: avatarGradient(name) }}
      >
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
