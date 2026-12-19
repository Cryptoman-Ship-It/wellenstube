import {
  useCallback,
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
  dismissWeighPrompt,
  loadReactions,
  loadWeighPromptDismissed,
} from '../lib/companion'
import { DEFAULT_FLOCK_ITEMS, loadFlockItems, saveFlockItems } from '../lib/flockCheck'
import { loadLastExercise, saveLastExercise } from '../lib/lastExercise'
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
  FlockCheckItem,
  FontSize,
  LastExercise,
  ReactionEntry,
} from '../types'
import { AppContext } from './appContext'

function applyFontSize(fontSize: FontSize) {
  document.documentElement.classList.toggle('large-text', fontSize === 'large')
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState(false)
  const [birds, setBirds] = useState<Bird[]>([])
  const [settings, setSettings] = useState<AppSettings>({ fontSize: 'normal', weighDay: 'aus' })
  const [checklist, setChecklist] = useState<ChecklistState | null>(null)
  const [emergency, setEmergency] = useState<EmergencyContacts>(defaultEmergencyContacts)
  const [flockItems, setFlockItems] = useState<FlockCheckItem[]>(
    DEFAULT_FLOCK_ITEMS.map((item) => ({ ...item })),
  )
  const [lastExercise, setLastExercise] = useState<LastExercise | null>(null)
  const [reactions, setReactions] = useState<ReactionEntry[]>([])
  const [weighPromptDismissed, setWeighPromptDismissed] = useState('')

  const refresh = useCallback(async () => {
    try {
      const [
        nextBirds,
        nextSettings,
        nextChecklist,
        nextEmergency,
        nextFlock,
        nextExercise,
        nextReactions,
        nextDismissed,
      ] = await Promise.all([
        listBirds(),
        loadSettings(),
        loadChecklist(),
        loadEmergencyContacts(),
        loadFlockItems(),
        loadLastExercise(),
        loadReactions(),
        loadWeighPromptDismissed(),
      ])
      setBirds(nextBirds)
      setSettings(nextSettings)
      setChecklist(nextChecklist)
      setEmergency(nextEmergency)
      setFlockItems(nextFlock)
      setLastExercise(nextExercise)
      setReactions(nextReactions)
      setWeighPromptDismissed(nextDismissed)
      applyFontSize(nextSettings.fontSize)
      setStorageError(false)
    } catch {
      setStorageError(true)
    } finally {
      setReady(true)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refresh()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [refresh])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        void loadChecklist()
          .then(setChecklist)
          .catch(() => setStorageError(true))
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
    setReactions(await loadReactions())
    const exercise = await loadLastExercise()
    if (exercise?.birdId === id) {
      setLastExercise(
        await saveLastExercise({
          path: exercise.path,
          title: exercise.title,
          kind: exercise.kind,
        }),
      )
    } else {
      setLastExercise(exercise)
    }
  }, [])

  const setFontSize = useCallback(async (fontSize: FontSize) => {
    const next = await saveSettings({ ...settings, fontSize })
    setSettings(next)
    applyFontSize(next.fontSize)
  }, [settings])

  const setWeighDay = useCallback(async (weighDay: AppSettings['weighDay']) => {
    const next = await saveSettings({ ...settings, weighDay })
    setSettings(next)
  }, [settings])

  const saveEmergency = useCallback(async (contacts: EmergencyContacts) => {
    const next = await saveEmergencyContacts(contacts)
    setEmergency(next)
  }, [])

  const saveFlock = useCallback(async (items: FlockCheckItem[]) => {
    const next = await saveFlockItems(items)
    setFlockItems(next)
  }, [])

  const rememberExercise = useCallback(async (exercise: LastExercise) => {
    const next = await saveLastExercise(exercise)
    setLastExercise(next)
  }, [])

  const dismissWeighCard = useCallback(async () => {
    const next = await dismissWeighPrompt()
    setWeighPromptDismissed(next)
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
      storageError,
      birds,
      settings,
      checklist,
      emergency,
      flockItems,
      lastExercise,
      reactions,
      weighPromptDismissed,
      refresh,
      upsertBird,
      removeBird,
      setFontSize,
      setWeighDay,
      saveEmergency,
      saveFlock,
      rememberExercise,
      dismissWeighCard,
      toggleCheck,
    }),
    [
      ready,
      storageError,
      birds,
      settings,
      checklist,
      emergency,
      flockItems,
      lastExercise,
      reactions,
      weighPromptDismissed,
      refresh,
      upsertBird,
      removeBird,
      setFontSize,
      setWeighDay,
      saveEmergency,
      saveFlock,
      rememberExercise,
      dismissWeighCard,
      toggleCheck,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
