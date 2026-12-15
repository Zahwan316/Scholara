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
  const palettes = ['#1F5C45', '#4F7C6A', '#6A7F76', '#7A6F5D', '#5C6F82', '#56706A']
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


export function roleHome(role: string): string {
  switch (role) {
    case 'admin':
      return '/admin'
    case 'dosen':
      return '/dosen-area'
    case 'mahasiswa':
      return '/mahasiswa-area'
    default:
      return '/'
  }
}

export interface PublicationLinkTarget {
  title: string
  link?: string | null
  source?: string | null
  is_scopus?: boolean
  lecturer?: {
    display_name?: string | null
    sinta_id?: string | null
    scholar_id?: string | null
  } | null
}

export function getLecturerSintaUrl(sintaId: string): string {
  return `https://sinta.kemdiktisaintek.go.id/authors/profile/${encodeURIComponent(sintaId.trim())}`
}

export function getLecturerScholarUrl(scholarId: string): string {
  return `https://scholar.google.com/citations?user=${encodeURIComponent(scholarId.trim())}&hl=id`
}

export function getLecturerScopusUrl(scopusId: string): string {
  return `https://www.scopus.com/authid/detail.uri?authorId=${encodeURIComponent(scopusId.trim())}`
}

export function getLecturerOrcidUrl(orcid: string): string {
  return `https://orcid.org/${encodeURIComponent(orcid.trim())}`
}

/**
 * Direct Google Scholar URL for a publication (never 404s or opens an author profile).
 */
export function getScholarPublicationUrl(
  publication: PublicationLinkTarget,
  _fallbackLecturer?: { display_name?: string | null; scholar_id?: string | null } | null,
): string {
  const link = publication.link?.trim()
  if (link && /^https:\/\/scholar\.google\.com\/scholar\?/i.test(link)) {
    return link
  }
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(publication.title)}`
}

/**
 * Direct SINTA / Scopus URL for the publication itself (never directs to the lecturer's profile).
 */
export function getSintaPublicationUrl(
  publication: PublicationLinkTarget,
  _fallbackLecturer?: { display_name?: string | null; sinta_id?: string | null } | null,
): string {
  const link = publication.link?.trim()
  if (
    link &&
    /^https?:\/\//i.test(link) &&
    !/\/authors\/profile\//i.test(link) &&
    !/^https:\/\/scholar\.google\.com\//i.test(link)
  ) {
    return link
  }
  if (publication.is_scopus || publication.source === 'sinta') {
    return `https://sinta.kemdiktisaintek.go.id/scopus?q=${encodeURIComponent(publication.title)}`
  }
  return `https://sinta.kemdiktisaintek.go.id/journals?q=${encodeURIComponent(publication.title)}`
}

/**
 * Primary direct URL when clicking a publication title: SINTA for sinta-sourced items, Scholar otherwise.
 */
export function getPrimaryPublicationUrl(
  publication: PublicationLinkTarget,
  fallbackLecturer?: {
    display_name?: string | null
    sinta_id?: string | null
    scholar_id?: string | null
  } | null,
): string {
  if (publication.source === 'sinta') {
    return getSintaPublicationUrl(publication, fallbackLecturer)
  }
  return getScholarPublicationUrl(publication, fallbackLecturer)
}
