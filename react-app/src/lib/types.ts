export type Role = 'admin' | 'dosen' | 'mahasiswa'

export interface Kbk {
  id: number
  name: string
  study_program?: string | null
  description?: string | null
  scope?: string | null
  roadmap_image?: string | null
  coordinator_name?: string | null
  color_tag: string
  lecturers_count?: number
  publications_count?: number
}

export interface Lecturer {
  id: number
  user_id: number
  kbk_id: number | null
  study_programs?: string | null
  nidn: string
  title: string | null
  name: string
  display_name: string
  email?: string | null
  functional_position: string
  education: string | null
  bio: string | null
  expertise: string | null
  subjects?: string | null
  photo_url: string | null
  sinta_id: string | null
  scopus_id?: string | null
  scholar_id: string | null
  orcid?: string | null
  sinta_score_overall: number
  sinta_score_3yr: number
  h_index: number
  total_citations: number
  last_synced_at: string | null
  kbk: Pick<Kbk, 'id' | 'name' | 'study_program' | 'color_tag'> | null
  publications_count: number
  researches_count: number
  thesis_topics_count: number
}

export interface User {
  id: number
  name: string
  email: string
  nim: string | null
  role: Role
  is_active: boolean
  photo_url: string | null
  created_at?: string
  lecturer: Lecturer | null
}

export type PublicationSource = 'sinta' | 'scholar' | 'manual'

export interface Publication {
  id: number
  lecturer_id: number
  title: string
  year: number
  venue: string
  citations: number
  source: PublicationSource
  link: string | null
  sinta_tier: number | null
  is_scopus: boolean
  is_featured: boolean
  created_at?: string
  lecturer: {
    id: number
    display_name: string
    nidn: string
    photo_url: string | null
    sinta_id?: string | null
    scholar_id?: string | null
    kbk: Pick<Kbk, 'id' | 'name' | 'color_tag'> | null
  } | null
}

export interface Research {
  id: number
  lecturer_id: number
  title: string
  type: 'penelitian' | 'abdimas'
  funding_source: string | null
  year: number
  role: string
  lecturer: { id: number; display_name: string } | null
}

export type TopicStatus = 'tersedia' | 'penuh' | 'ditutup'
export type ApplicationStatus = 'menunggu' | 'disetujui' | 'revisi' | 'ditolak'

export interface ThesisTopic {
  id: number
  lecturer_id: number
  title: string
  description: string
  quota: number
  status: TopicStatus
  approved_count: number
  remaining_quota: number
  applications_count: number
  created_at: string
  lecturer: {
    id: number
    display_name: string
    title: string | null
    photo_url: string | null
    kbk: Pick<Kbk, 'id' | 'name' | 'color_tag'> | null
  } | null
}

export interface Application {
  id: number
  topic_id: number
  student_id: number
  proposal_summary: string
  status: ApplicationStatus
  lecturer_note: string | null
  submitted_at: string
  student: { id: number; name: string; nim: string | null; email: string } | null
  topic: {
    id: number
    title: string
    quota: number
    status: TopicStatus
    lecturer: {
      id: number
      display_name: string
      photo_url: string | null
      kbk: Pick<Kbk, 'id' | 'name' | 'color_tag'> | null
    } | null
  } | null
}

export interface ResearchNews {
  id: number
  author_id: number | null
  title: string
  content: string
  category: string
  published_at: string | null
  author: string | null
}

export interface Bookmark {
  id: number
  lecturer_id: number
  created_at: string
  lecturer: Lecturer | null
}

export interface SyncLog {
  id: number
  lecturer_name: string
  source: 'sinta' | 'scholar' | 'both'
  status: 'success' | 'error'
  message: string | null
  publications_added: number
  publications_updated: number
  triggered_by: string | null
  created_at: string
}

export interface TrendPoint {
  year: number
  publications: number
  citations: number
}

export interface ProgressRow {
  key: string
  label: string
  current: number
  target: number
  percent: number
  unit: 'count' | 'percent'
}

export interface KbkStat {
  id: number
  name: string
  color_tag: string
  coordinator_name: string | null
  lecturers_count: number
  publications_count: number
  citations: number
  scopus_count: number
  avg_sinta_3yr: number
}

export interface Overview {
  totals: {
    lecturers: number
    publications: number
    citations: number
    avg_sinta_overall: number
    avg_sinta_3yr: number
    scopus: number
    sinta_journal: number
    h_index_avg: number
    lecturers_with_scholar: number
    needs_sync: number
  }
  progress: ProgressRow[]
  trend: TrendPoint[]
  kbk_stats: KbkStat[]
  top_lecturers: Lecturer[]
  generated_at: string
}

export interface LecturerDetail {
  lecturer: Lecturer
  publications: Publication[]
  featured_publications: Publication[]
  researches: Research[]
  thesis_topics: ThesisTopic[]
  trend: TrendPoint[]
  is_bookmarked: boolean
}

export type SyncQueue = {
  perlu_sync: Lecturer[]
  terjadwal: Lecturer[]
  terverifikasi: Lecturer[]
}

export interface AdminDashboard {
  overview: Overview
  sync_queue: SyncQueue
  recent_publications: Publication[]
  logs: SyncLog[]
  kbks: Kbk[]
  news_count: number
  active_topics: number
  pending_applications: number
}

export interface DosenDashboard {
  lecturer: Lecturer
  metrics: {
    sinta_score_overall: number
    sinta_score_3yr: number
    total_citations: number
    h_index: number
    publications_count: number
    featured_count: number
  }
  trend: TrendPoint[]
  applications: {
    all: Application[]
    menunggu: Application[]
    disetujui: Application[]
  }
  recent_publications: Publication[]
  topics: ThesisTopic[]
  sync_logs: SyncLog[]
}

export interface MahasiswaDashboard {
  student: User
  applications: Application[]
  summary: {
    total_applications: number
    menunggu: number
    disetujui: number
    revisi: number
    bookmarks: number
  }
  bookmarks: Bookmark[]
  topics: ThesisTopic[]
  news: ResearchNews[]
}

export interface AccreditationReport {
  overview: Overview
  lecturers: Array<{
    id: number
    name: string
    nidn: string
    kbk: string | null
    functional_position: string
    sinta_score_overall: number
    sinta_score_3yr: number
    h_index: number
    total_citations: number
    publications_count: number
    scopus_publications_count: number
    featured_publications_count: number
    researches_count: number
    thesis_topics_count: number
    last_synced_at: string | null
  }>
  generated_at: string
}
