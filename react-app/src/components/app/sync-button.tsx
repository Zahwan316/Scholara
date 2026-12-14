import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/api'
import { cn } from '@/lib/utils'

export function SyncButton({
  lecturerId,
  scope = 'admin',
  source = 'both',
  label,
  className,
  variant = 'gradient',
  onSynced,
}: {
  lecturerId?: number
  scope?: 'admin' | 'dosen'
  source?: 'both' | 'sinta' | 'scholar'
  label?: string
  className?: string
  variant?: 'gradient' | 'outline'
  onSynced?: (result: { added: number; updated: number; message: string }) => void
}) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    const toastId = toast.loading('Menghubungi SINTA & Google Scholar…')
    try {
      const result =
        scope === 'admin'
          ? await api.admin.syncLecturer(lecturerId as number, source)
          : await api.dosen.sync(source)

      if (result.status === 'error') {
        toast.error('Sinkronisasi gagal, data cache tetap dipertahankan.', {
          id: toastId,
          description: result.message,
        })
      } else if (result.partial) {
        toast.warning('Sinkronisasi selesai sebagian.', {
          id: toastId,
          description: result.message,
        })
      } else {
        toast.success('Sinkronisasi berhasil.', { id: toastId, description: result.message })
      }

      onSynced?.(result)
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['dosen'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (error) {
      toast.error('Sinkronisasi tidak dapat dijalankan.', {
        id: toastId,
        description: getErrorMessage(error),
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      type="button"
      onClick={() => void run()}
      disabled={loading}
      className={cn(
        'inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-3 text-[11px] font-medium whitespace-nowrap transition-colors disabled:opacity-60',
        variant === 'gradient'
          ? 'bg-[#00559A] text-white hover:bg-[#00457D]'
          : 'border border-[#C1C7D4] bg-white text-[#2E3440] hover:bg-[#F2F3FB]',
        className,
      )}
    >
      <RefreshCw className={cn('size-3', loading && 'animate-spin')} />
      {label ?? 'Sinkronkan'}
    </button>
  )
}
