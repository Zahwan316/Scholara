import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { api, TOKEN_KEY, getErrorMessage } from './api'
import type { Role, User } from './types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (login: string, password: string) => Promise<User>
  logout: () => Promise<void>
  refresh: () => Promise<void>
  hasRole: (...roles: Role[]) => boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function dashboardPath(role: Role | undefined | null): string {
  if (role === 'admin') return '/admin'
  if (role === 'dosen') return '/dosen-area'
  if (role === 'mahasiswa') return '/mahasiswa-area'
  return '/masuk'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const response = await api.me()
      setUser(response.user)
    } catch {
      localStorage.removeItem(TOKEN_KEY)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    const handleUnauthorized = () => setUser(null)
    window.addEventListener('scholara:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('scholara:unauthorized', handleUnauthorized)
  }, [])

  const login = useCallback(async (loginValue: string, password: string) => {
    try {
      const response = await api.login(loginValue, password)
      localStorage.setItem(TOKEN_KEY, response.token)
      setUser(response.user)
      return response.user
    } catch (error) {
      throw new Error(getErrorMessage(error))
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } catch {
      // Tetap bersihkan sesi lokal meskipun API tidak tersedia.
    } finally {
      localStorage.removeItem(TOKEN_KEY)
      setUser(null)
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login,
      logout,
      refresh,
      hasRole: (...roles: Role[]) => Boolean(user && roles.includes(user.role)),
    }),
    [user, loading, login, logout, refresh],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider')
  }
  return context
}
