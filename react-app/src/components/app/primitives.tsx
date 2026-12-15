import { Loader2, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'

export function SearchBar({
  value,
  onChange,
  placeholder = 'Cari…',
  className,
}: {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <div className={cn('relative', className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#111111]" strokeWidth={2.5} aria-hidden="true" />
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 rounded-[4px] border-2 border-[#111111] bg-white pl-10 pr-4 text-[13px] font-medium text-[#111111] shadow-[3px_3px_0px_#111111] placeholder:text-[#4B5563] focus-visible:shadow-[3px_3px_0px_#38BDF8]"
      />
    </div>
  )
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Hapus',
  loading = false,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  confirmLabel?: string
  loading?: boolean
  onConfirm: () => void
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-[6px] border-2 border-[#111111] bg-white shadow-[6px_6px_0px_#111111]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-base font-extrabold text-[#111111]">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-xs leading-relaxed text-[#4B5563]">
            {description ?? 'Tindakan ini tidak dapat dibatalkan.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-[4px] border-2 border-[#111111] text-xs font-bold" disabled={loading}>
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault()
              onConfirm()
            }}
            disabled={loading}
            className="rounded-[4px] border-2 border-[#111111] bg-[#FB7185] text-xs font-extrabold text-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#fb7185]/90"
          >
            {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function TableEmpty({ colSpan, message }: { colSpan: number; message: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center text-xs text-[#5C6573]">
        {message}
      </td>
    </tr>
  )
}

export function TableLoading({ colSpan }: { colSpan: number }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center">
        <Loader2 className="mx-auto size-5 animate-spin text-[#00559A]" />
        <p className="mt-2 text-xs text-[#5C6573]">Memuat data…</p>
      </td>
    </tr>
  )
}
