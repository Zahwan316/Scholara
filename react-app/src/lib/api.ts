import axios, { AxiosError } from 'axios'
import type {
  AdminDashboard,
  Application,
  ApplicationStatus,
  AccreditationReport,
  Bookmark,
  DosenDashboard,
  Kbk,
  Lecturer,
  LecturerDetail,
  MahasiswaDashboard,
  Overview,
  Publication,
  Research,
  ResearchNews,
  SyncLog,
  SyncQueue,
  ThesisTopic,
  User,
} from './types'

export const TOKEN_KEY = 'scholara.token'

const client = axios.create({
  baseURL: '/api',
  headers: { Accept: 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('scholara:unauthorized'))
    }
    return Promise.reject(error)
  },
)

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string; errors?: Record<string, string[]> }
      | undefined
    if (data?.errors) {
      const first = Object.values(data.errors)[0]
      if (first?.length) return first[0]
    }
    if (data?.message) return data.message
    if (error.code === 'ECONNABORTED') return 'Permintaan melewati batas waktu. Coba lagi.'
    if (!error.response) return 'Tidak dapat terhubung ke server API. Pastikan Laravel berjalan.'
  }
  return 'Terjadi kesalahan yang tidak terduga. Silakan coba lagi.'
}

function get<T>(url: string, params?: Record<string, unknown>) {
  return client.get<T>(url, { params }).then((response) => response.data)
}

function post<T>(url: string, body?: unknown) {
  return client.post<T>(url, body).then((response) => response.data)
}

function put<T>(url: string, body?: unknown) {
  return client.put<T>(url, body).then((response) => response.data)
}

function del<T>(url: string) {
  return client.delete<T>(url).then((response) => response.data)
}

export const api = {
  login: (login: string, password: string) =>
    post<{ token: string; user: User }>('/auth/login', { login, password }),
  me: () => get<{ user: User }>('/auth/me'),
  logout: () => post<{ message: string }>('/auth/logout'),

  public: {
    stats: () => get<Overview>('/public/stats'),
    kbks: () => get<{ data: Kbk[] }>('/public/kbks'),
    lecturers: (params?: Record<string, unknown>) =>
      get<{ data: Lecturer[]; meta: { total: number } }>('/public/lecturers', params),
    lecturer: (id: number | string) => get<{ data: LecturerDetail }>(`/public/lecturers/${id}`),
    publications: (params?: Record<string, unknown>) =>
      get<{ data: Publication[]; meta: { total: number; years: number[] } }>(
        '/public/publications',
        params,
      ),
    news: (params?: Record<string, unknown>) =>
      get<{ data: ResearchNews[]; meta: { categories: string[] } }>('/public/news', params),
    newsDetail: (id: number | string) =>
      get<{ data: ResearchNews }>(`/public/news/${id}`),
    topics: (params?: Record<string, unknown>) =>
      get<{ data: ThesisTopic[]; meta: { total: number } }>('/public/thesis-topics', params),
  },

  admin: {
    dashboard: () => get<AdminDashboard>('/admin/dashboard'),

    users: (params?: Record<string, unknown>) =>
      get<{ data: User[] }>('/admin/users', params),
    createUser: (body: Record<string, unknown>) =>
      post<{ message: string; data: User }>('/admin/users', body),
    updateUser: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: User }>(`/admin/users/${id}`, body),
    deleteUser: (id: number) => del<{ message: string }>(`/admin/users/${id}`),

    lecturers: (params?: Record<string, unknown>) =>
      get<{ data: Lecturer[] }>('/admin/lecturers', params),
    createLecturer: (body: Record<string, unknown>) =>
      post<{ message: string; data: Lecturer }>('/admin/lecturers', body),
    updateLecturer: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Lecturer }>(`/admin/lecturers/${id}`, body),
    deleteLecturer: (id: number) => del<{ message: string }>(`/admin/lecturers/${id}`),

    kbks: () => get<{ data: Kbk[] }>('/admin/kbks'),
    createKbk: (body: Record<string, unknown>) =>
      post<{ message: string; data: Kbk }>('/admin/kbks', body),
    updateKbk: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Kbk }>(`/admin/kbks/${id}`, body),
    deleteKbk: (id: number) => del<{ message: string }>(`/admin/kbks/${id}`),

    publications: (params?: Record<string, unknown>) =>
      get<{ data: Publication[] }>('/admin/publications', params),
    createPublication: (body: Record<string, unknown>) =>
      post<{ message: string; data: Publication }>('/admin/publications', body),
    updatePublication: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Publication }>(`/admin/publications/${id}`, body),
    deletePublication: (id: number) => del<{ message: string }>(`/admin/publications/${id}`),

    researches: (params?: Record<string, unknown>) =>
      get<{ data: Research[] }>('/admin/researches', params),
    createResearch: (body: Record<string, unknown>) =>
      post<{ message: string; data: Research }>('/admin/researches', body),
    updateResearch: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Research }>(`/admin/researches/${id}`, body),
    deleteResearch: (id: number) => del<{ message: string }>(`/admin/researches/${id}`),

    news: (params?: Record<string, unknown>) =>
      get<{ data: ResearchNews[]; meta: { categories: string[] } }>('/admin/news', params),
    createNews: (body: Record<string, unknown>) =>
      post<{ message: string; data: ResearchNews }>('/admin/news', body),
    updateNews: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: ResearchNews }>(`/admin/news/${id}`, body),
    deleteNews: (id: number) => del<{ message: string }>(`/admin/news/${id}`),

    report: () => get<AccreditationReport>('/admin/reports/accreditation'),
    exportReport: async () => {
      const response = await client.get('/admin/reports/accreditation/export', {
        responseType: 'blob',
      })
      const url = URL.createObjectURL(response.data as Blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `laporan-akreditasi-${new Date().toISOString().slice(0, 10)}.csv`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    },

    syncStatus: () =>
      get<{ sync_queue: SyncQueue; logs: SyncLog[]; mode: string }>('/admin/sync'),
    syncAll: (source: 'both' | 'sinta' | 'scholar' = 'both') =>
      post<{ message: string; summary: Record<string, unknown>; logs: SyncLog[] }>(
        '/admin/sync/all',
        { source },
      ),
    syncLecturer: (id: number, source: 'both' | 'sinta' | 'scholar' = 'both') =>
      post<{
        status: 'success' | 'error'
        partial: boolean
        added: number
        updated: number
        errors: Record<string, string>
        message: string
        lecturer: Lecturer
      }>(`/admin/sync/lecturer/${id}`, { source }),
    syncLogs: () => get<{ data: SyncLog[] }>('/admin/sync/logs'),
  },

  dosen: {
    dashboard: () => get<DosenDashboard>('/dosen/dashboard'),
    profile: () => get<{ data: Lecturer }>('/dosen/profile'),
    updateProfile: (body: Record<string, unknown>) =>
      put<{ message: string; data: Lecturer }>('/dosen/profile', body),

    publications: (params?: Record<string, unknown>) =>
      get<{ data: Publication[] }>('/dosen/publications', params),
    createPublication: (body: Record<string, unknown>) =>
      post<{ message: string; data: Publication }>('/dosen/publications', body),
    updatePublication: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Publication }>(`/dosen/publications/${id}`, body),
    deletePublication: (id: number) =>
      del<{ message: string }>(`/dosen/publications/${id}`),

    researches: (params?: Record<string, unknown>) =>
      get<{ data: Research[] }>('/dosen/researches', params),
    createResearch: (body: Record<string, unknown>) =>
      post<{ message: string; data: Research }>('/dosen/researches', body),
    updateResearch: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: Research }>(`/dosen/researches/${id}`, body),
    deleteResearch: (id: number) =>
      del<{ message: string }>(`/dosen/researches/${id}`),

    topics: (params?: Record<string, unknown>) =>
      get<{ data: ThesisTopic[] }>('/dosen/thesis-topics', params),
    createTopic: (body: Record<string, unknown>) =>
      post<{ message: string; data: ThesisTopic }>('/dosen/thesis-topics', body),
    updateTopic: (id: number, body: Record<string, unknown>) =>
      put<{ message: string; data: ThesisTopic }>(`/dosen/thesis-topics/${id}`, body),
    deleteTopic: (id: number) =>
      del<{ message: string }>(`/dosen/thesis-topics/${id}`),

    applications: (params?: Record<string, unknown>) =>
      get<{ data: Application[] }>('/dosen/applications', params),
    updateApplication: (
      id: number,
      body: { status: ApplicationStatus; lecturer_note?: string },
    ) =>
      put<{ message: string; data: Application; topic: ThesisTopic }>(
        `/dosen/applications/${id}`,
        body,
      ),

    sync: (source: 'both' | 'sinta' | 'scholar' = 'both') =>
      post<{
        status: 'success' | 'error'
        partial: boolean
        added: number
        updated: number
        message: string
        errors: Record<string, string>
        lecturer: Lecturer
      }>('/dosen/sync', { source }),
    syncLogs: () => get<{ data: SyncLog[] }>('/dosen/sync/logs'),
  },

  mahasiswa: {
    dashboard: () => get<MahasiswaDashboard>('/mahasiswa/dashboard'),
    applications: (params?: Record<string, unknown>) =>
      get<{ data: Application[] }>('/mahasiswa/applications', params),
    apply: (body: { topic_id: number; proposal_summary: string }) =>
      post<{ message: string; data: Application }>('/mahasiswa/applications', body),
    cancelApplication: (id: number) =>
      del<{ message: string }>(`/mahasiswa/applications/${id}`),
    bookmarks: () => get<{ data: Bookmark[] }>('/mahasiswa/bookmarks'),
    bookmark: (lecturerId: number) =>
      post<{ message: string; data: Bookmark }>(`/mahasiswa/bookmarks/${lecturerId}`),
    unbookmark: (lecturerId: number) =>
      del<{ message: string }>(`/mahasiswa/bookmarks/${lecturerId}`),
  },
}
