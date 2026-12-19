import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { deleteBird, listBirds, saveBird } from '../lib/birds'
import { toggleChecklistItem } from '../lib/checklistLogic'
import {
  defaultEmergencyContacts,
  loadEmergencyContacts,
  saveEmergencyContacts,
} from '../lib/emergency'
import {
  loadChecklist,
  loadSettings,
  saveChecklist,
  saveSettings,
} from '../lib/settings'
import type {
  AppSettings,
  Bird,
  ChecklistState,
  EmergencyContacts,
  FontSize,
} from '../types'

interface AppContextValue {
  ready: boolean
  birds: Bird[]
  settings: AppSettings
  checklist: ChecklistState | null
  emergency: EmergencyContacts
  refresh: () => Promise<void>
  upsertBird: (bird: Bird) => Promise<Bird>
  removeBird: (id: string) => Promise<void>
  setFontSize: (fontSize: FontSize) => Promise<void>
  saveEmergency: (contacts: EmergencyContacts) => Promise<void>
  toggleCheck: (kind: 'daily' | 'weekly', id: string) => Promise<void>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [birds, setBirds] = useState<Bird[]>([])
  const [settings, setSettings] = useState<AppSettings>({ fontSize: 'normal' })
  const [checklist, setChecklist] = useState<ChecklistState | null>(null)
  const [emergency, setEmergency] = useState<EmergencyContacts>(defaultEmergencyContacts)

  const refresh = useCallback(async () => {
    const [nextBirds, nextSettings, nextChecklist, nextEmergency] = await Promise.all([
      listBirds(),
      loadSettings(),
      loadChecklist(),
      loadEmergencyContacts(),
    ])
    setBirds(nextBirds)
    setSettings(nextSettings)
    setChecklist(nextChecklist)
    setEmergency(nextEmergency)
    setReady(true)
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', settings.fontSize === 'large')
  }, [settings.fontSize])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        void loadChecklist().then(setChecklist)
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])

  const upsertBird = useCallback(async (bird: Bird) => {
    const saved = await saveBird(bird)
    setBirds(await listBirds())
    return saved
  }, [])

  const removeBird = useCallback(async (id: string) => {
    await deleteBird(id)
    setBirds(await listBirds())
  }, [])

  const setFontSize = useCallback(async (fontSize: FontSize) => {
    const next = await saveSettings({ fontSize })
    setSettings(next)
  }, [])

  const saveEmergency = useCallback(async (contacts: EmergencyContacts) => {
    const next = await saveEmergencyContacts(contacts)
    setEmergency(next)
  }, [])

  const toggleCheck = useCallback(
    async (kind: 'daily' | 'weekly', id: string) => {
      const current = checklist ?? (await loadChecklist())
      const next = toggleChecklistItem(current, kind, id)
      await saveChecklist(next)
      setChecklist(next)
    },
    [checklist],
  )

  const value = useMemo(
    () => ({
      ready,
      birds,
      settings,
      checklist,
      emergency,
      refresh,
      upsertBird,
      removeBird,
      setFontSize,
      saveEmergency,
      toggleCheck,
    }),
    [
      ready,
      birds,
      settings,
      checklist,
      emergency,
      refresh,
      upsertBird,
      removeBird,
      setFontSize,
      saveEmergency,
      toggleCheck,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) {
    throw new Error('App-Kontext fehlt.')
  }
  return value
}
