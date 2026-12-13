import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RefreshCw, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/api'
import { cn } from '@/lib/utils'

export function SyncAllButton({
  label = 'Sync Semua Dosen',
  variant = 'gradient',
  className,
}: {
  label?: string
  variant?: 'gradient' | 'white'
  className?: string
}) {
  const queryClient = useQueryClient()
  const [loading, setLoading] = useState(false)

  const run = async () => {
    setLoading(true)
    const toastId = toast.loading('Menyinkronkan seluruh dosen…')
    try {
      const result = await api.admin.syncAll('both')
      const summary = result.summary as {
        added?: number
        updated?: number
        errors?: number
      }
      if (summary.errors) {
        toast.warning('Sinkronisasi massal selesai dengan catatan.', {
          id: toastId,
          description: `${summary.added ?? 0} baru · ${summary.updated ?? 0} diperbarui · ${summary.errors} gagal`,
        })
      } else {
        toast.success('Sinkronisasi massal berhasil.', {
          id: toastId,
          description: `${summary.added ?? 0} publikasi baru · ${summary.updated ?? 0} diperbarui`,
        })
      }
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['admin'] }),
        queryClient.invalidateQueries({ queryKey: ['public'] }),
      ])
    } catch (error) {
      toast.error('Sinkronisasi massal gagal.', {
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
        'inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold whitespace-nowrap transition-all disabled:opacity-60',
        variant === 'gradient'
          ? 'bg-gradient-brand text-white shadow-[0_10px_20px_-10px_rgba(99,102,241,0.9)] hover:opacity-95'
          : 'bg-white text-[#4338CA] shadow-sm hover:bg-white/90',
        className,
      )}
    >
      {loading ? (
        <RefreshCw className="size-3.5 animate-spin" />
      ) : (
        <Sparkles className="size-3.5" />
      )}
      {loading ? 'Menyinkronkan…' : label}
    </button>
  )
}
