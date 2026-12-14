import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

const sizeClasses = {
  xs: 'size-7',
  sm: 'size-9',
  md: 'size-11',
  lg: 'size-14',
  xl: 'size-20',
  '2xl': 'size-24',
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
        'shrink-0 border border-[#00559A]/15 bg-[#E9F3FC] shadow-[0_2px_8px_rgba(0,85,154,0.08)]',
        sizeClasses[size],
        ring && 'ring-2 ring-white ring-offset-2 ring-offset-[#E9F3FC]',
        className,
      )}
    >
      {src ? <AvatarImage src={src} alt={name} className="object-cover" /> : null}
      <AvatarFallback className="bg-[#E9F3FC] p-0">
        <img src="/user.svg" alt="" width={96} height={96} className="size-full object-cover" />
      </AvatarFallback>
    </Avatar>
  )
}
