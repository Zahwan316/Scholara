import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RefreshCw, Sparkles } from 'lucide-react'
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
        'inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-3 text-[11px] font-bold whitespace-nowrap transition-all disabled:opacity-60',
        variant === 'gradient'
          ? 'bg-gradient-brand text-white shadow-[0_8px_16px_-8px_rgba(99,102,241,0.9)] hover:opacity-92'
          : 'border-gradient-brand bg-white text-[#4338CA] hover:bg-[#F8F7FF]',
        className,
      )}
    >
      {loading ? (
        <RefreshCw className="size-3 animate-spin" />
      ) : (
        <Sparkles className="size-3" />
      )}
      {label ?? 'Sync'}
    </button>
  )
}
