import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AppProvider } from './context/AppProvider'
import { useApp } from './context/useApp'
import { BirdFormScreen } from './screens/BirdFormScreen'
import { BirdProfileScreen } from './screens/BirdProfileScreen'
import { FoodScreen } from './screens/FoodScreen'
import {
  KnowledgeDetailScreen,
  KnowledgeScreen,
  TamingDetailScreen,
  TamingListScreen,
  TrainingDetailScreen,
  TrainingListScreen,
} from './screens/GuideScreens'
import { EmergencyScreen } from './screens/EmergencyScreen'
import { HomeScreen } from './screens/HomeScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { VetSheetScreen } from './screens/VetSheetScreen'

function AppRoutes() {
  const { ready } = useApp()
  if (!ready) {
    return (
      <div className="app-shell">
        <main className="main">
          <p>Wellenstube wird vorbereitet …</p>
        </main>
      </div>
    )
  }

  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/vogel/neu" element={<BirdFormScreen />} />
          <Route path="/vogel/:id" element={<BirdProfileScreen />} />
          <Route path="/vogel/:id/bearbeiten" element={<BirdFormScreen />} />
          <Route path="/vogel/:id/steckbrief" element={<VetSheetScreen />} />
          <Route path="/futter" element={<FoodScreen />} />
          <Route path="/notfall" element={<EmergencyScreen />} />
          <Route path="/zaehmen" element={<TamingListScreen />} />
          <Route path="/zaehmen/:slug" element={<TamingDetailScreen />} />
          <Route path="/training" element={<TrainingListScreen />} />
          <Route path="/training/:slug" element={<TrainingDetailScreen />} />
          <Route path="/wissen" element={<KnowledgeScreen />} />
          <Route path="/wissen/:slug" element={<KnowledgeDetailScreen />} />
          <Route path="/einstellungen" element={<SettingsScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
