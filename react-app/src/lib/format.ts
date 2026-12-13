const numberFormatter = new Intl.NumberFormat('id-ID')

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) return '0'
  return numberFormatter.format(value)
}

export function formatDecimal(value: number | null | undefined, digits = 1): string {
  if (value === null || value === undefined) return '0'
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatDate(value: string | null | undefined, withTime = false): string {
  if (!value) return 'Belum pernah'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date)
}

export function formatShortDate(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

export function todayLong(): string {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())
}

export function relativeTime(value: string | null | undefined): string {
  if (!value) return 'Belum pernah'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  const diffMs = Date.now() - date.getTime()
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  const minutes = Math.floor(diffMs / (1000 * 60))

  if (minutes < 1) return 'Baru saja'
  if (minutes < 60) return `${minutes} menit lalu`
  if (hours < 24) return `${hours} jam lalu`
  if (days === 1) return 'Kemarin'
  if (days < 30) return `${days} hari lalu`
  if (days < 365) return `${Math.floor(days / 30)} bulan lalu`
  return `${Math.floor(days / 365)} tahun lalu`
}

export function initials(name: string): string {
  const parts = name
    .replace(/[.,]/g, '')
    .split(' ')
    .filter((part) => part.length > 1)
  if (!parts.length) return '?'
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function firstName(name: string): string {
  return name.replace(/,.*$/, '').split(' ')[0]
}

export const roleLabels: Record<string, string> = {
  admin: 'Staf Prodi (Admin)',
  dosen: 'Dosen',
  mahasiswa: 'Mahasiswa',
}

export const statusLabels: Record<string, string> = {
  tersedia: 'Tersedia',
  penuh: 'Penuh',
  ditutup: 'Ditutup',
  menunggu: 'Menunggu Review',
  disetujui: 'Disetujui',
  revisi: 'Revisi',
  ditolak: 'Ditolak',
  success: 'Berhasil',
  error: 'Gagal',
  perlu_sync: 'Perlu Sync',
  terjadwal: 'Terjadwal',
  terverifikasi: 'Terverifikasi',
  penelitian: 'Penelitian',
  abdimas: 'Abdimas',
  aktif: 'Aktif',
  nonaktif: 'Nonaktif',
}

export function statusTone(status: string): 'teal' | 'amber' | 'rose' | 'slate' | 'indigo' {
  switch (status) {
    case 'tersedia':
    case 'disetujui':
    case 'success':
    case 'terverifikasi':
    case 'aktif':
      return 'teal'
    case 'menunggu':
    case 'terjadwal':
      return 'amber'
    case 'revisi':
    case 'ditolak':
    case 'penuh':
    case 'perlu_sync':
    case 'error':
      return 'rose'
    case 'penelitian':
      return 'indigo'
    case 'abdimas':
      return 'teal'
    default:
      return 'slate'
  }
}

export function sourceTone(source: string): 'teal' | 'amber' | 'slate' | 'indigo' {
  if (source === 'sinta') return 'indigo'
  if (source === 'scholar') return 'teal'
  return 'slate'
}

export function avatarGradient(seed: string): string {
  const palettes = [
    'linear-gradient(135deg,#7C6FF6,#6366F1)',
    'linear-gradient(135deg,#29C7C9,#22B8CF)',
    'linear-gradient(135deg,#F59E0B,#F97316)',
    'linear-gradient(135deg,#EC4899,#8B5CF6)',
    'linear-gradient(135deg,#3B82F6,#6366F1)',
    'linear-gradient(135deg,#10B981,#14B8A6)',
  ]
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 997
  }
  return palettes[hash % palettes.length]
}

export function percent(value: number, total: number): number {
  if (!total) return 0
  return Math.min(100, Math.round((value / total) * 100))
}
