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
        'shrink-0 rounded-[4px] border-2 border-[#111111] bg-[#38BDF8] shadow-[3px_3px_0px_#111111]',
        sizeClasses[size],
        ring && 'ring-2 ring-[#FACC15] ring-offset-2 ring-offset-white',
        className,
      )}
    >
      {src ? <AvatarImage src={src} alt={name} className="rounded-[2px] object-cover" /> : null}
      <AvatarFallback className="rounded-[2px] bg-[#38BDF8] p-0">
        <img src="/user.svg" alt="" width={96} height={96} className="size-full object-cover" />
      </AvatarFallback>
    </Avatar>
  )
}
