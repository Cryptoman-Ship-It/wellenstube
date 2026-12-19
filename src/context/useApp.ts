import { useContext } from 'react'
import { AppContext, type AppContextValue } from './appContext'

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) {
    throw new Error('App-Kontext fehlt.')
  }
  return value
}
