import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { localStore } from './storage'

export const ACCENTS = [
  { id: 'indigo', label: 'Indigo', rgb: '124 140 255' },
  { id: 'cyan', label: 'Cyan', rgb: '56 189 248' },
  { id: 'violet', label: 'Violet', rgb: '167 139 250' },
  { id: 'emerald', label: 'Emerald', rgb: '52 211 153' },
  { id: 'amber', label: 'Amber', rgb: '251 191 36' },
  { id: 'rose', label: 'Rose', rgb: '251 113 133' },
] as const

export type AccentId = (typeof ACCENTS)[number]['id']

export interface Settings {
  displayName: string
  accent: AccentId
  reduceMotion: boolean
  sidebarCollapsed: boolean
}

const DEFAULTS: Settings = {
  displayName: '',
  accent: 'indigo',
  reduceMotion: false,
  sidebarCollapsed: false,
}

interface SettingsContextValue {
  settings: Settings
  update: (patch: Partial<Settings>) => void
}

const SettingsContext = createContext<SettingsContextValue | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => ({
    ...DEFAULTS,
    ...localStore.get<Partial<Settings>>('settings', {}),
  }))

  useEffect(() => {
    localStore.set('settings', settings)
    const accent = ACCENTS.find((a) => a.id === settings.accent) ?? ACCENTS[0]
    document.documentElement.style.setProperty('--accent', accent.rgb)
    document.documentElement.classList.toggle('reduce-motion', settings.reduceMotion)
  }, [settings])

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((s) => ({ ...s, ...patch }))
  }, [])

  const value = useMemo(() => ({ settings, update }), [settings, update])
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>')
  return ctx
}
