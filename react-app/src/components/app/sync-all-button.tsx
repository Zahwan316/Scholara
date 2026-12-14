import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { api, getErrorMessage } from '@/lib/api'
import { cn } from '@/lib/utils'

export function SyncAllButton({
  label = 'Sinkronkan Semua Dosen',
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
        'inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-4 text-xs font-medium whitespace-nowrap transition-colors disabled:opacity-60',
        variant === 'gradient'
          ? 'bg-[#00559A] text-white hover:bg-[#00457D]'
          : 'border border-[#C1C7D4] bg-white text-[#2E3440] hover:bg-[#F2F3FB]',
        className,
      )}
    >
      <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} />
      {loading ? 'Menyinkronkan…' : label}
    </button>
  )
}
