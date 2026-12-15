import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type ThemeId =
  | 'neobrutalism'
  | 'minimalist'
  | 'neumorphism'
  | 'claymorphism'
  | 'glassmorphism'
  | 'flat'
  | 'material3'

export interface ThemeOption {
  id: ThemeId
  name: string
  shortLabel: string
  description: string
  swatches: [string, string, string]
}

export const THEMES: ThemeOption[] = [
  {
    id: 'neobrutalism',
    name: 'Neo-Brutalism',
    shortLabel: 'Neo-Brutal',
    description: 'Border hitam tebal, hard shadow, aksen cerah',
    swatches: ['#FFFDF5', '#FACC15', '#38BDF8'],
  },
  {
    id: 'minimalist',
    name: 'Minimalist (Tema Sebelumnya)',
    shortLabel: 'Minimalist',
    description: 'Desain awal: sky hero lembut & kartu bersih',
    swatches: ['#F8F9FF', '#BFE8FF', '#00559A'],
  },
  {
    id: 'neumorphism',
    name: 'Neumorphism',
    shortLabel: 'Neumorph',
    description: 'Soft UI timbul/cekung pada kanvas #E0E5EC',
    swatches: ['#E0E5EC', '#FFFFFF', '#00559A'],
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    shortLabel: 'Claymorph',
    description: 'Kartu 3D mengembang, sudut bulat & pastel',
    swatches: ['#F0F4FF', '#0284C7', '#F59E0B'],
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    shortLabel: 'Glass',
    description: 'Kaca buram transparan di atas gradien mesh',
    swatches: ['#EDE9FE', '#FCE7F3', '#00559A'],
  },
  {
    id: 'flat',
    name: 'Flat Design',
    shortLabel: 'Flat',
    description: '2D murni tanpa bayangan, bersih & presisi',
    swatches: ['#F8FAFC', '#E2E8F0', '#00559A'],
  },
  {
    id: 'material3',
    name: 'Google Material 3',
    shortLabel: 'Material 3',
    description: 'Tonal surface elevation & tombol pill',
    swatches: ['#F8F9FF', '#F2F3FB', '#00559A'],
  },
]

const STORAGE_KEY = 'scholara-theme'
const VALID_THEMES = new Set<ThemeId>(THEMES.map((t) => t.id))

interface ThemeContextValue {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  currentTheme: ThemeOption
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readInitialTheme(): ThemeId {
  if (typeof window === 'undefined') return 'neobrutalism'
  const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null
  if (saved && VALID_THEMES.has(saved)) return saved
  return 'neobrutalism'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(readInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const setTheme = (next: ThemeId) => {
    setThemeState(next)
  }

  const currentTheme = THEMES.find((t) => t.id === theme) ?? THEMES[0]

  return (
    <ThemeContext.Provider value={{ theme, setTheme, currentTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
