import { useState } from 'react'
import { BackButton } from '../components/BackButton'
import { useApp } from '../context/AppContext'
import { exportBackup, importBackup, parseBackup, serializeBackup } from '../lib/backup'
import { todayIso } from '../lib/dates'
import { downloadTextFile } from '../lib/share'

export function SettingsScreen() {
  const { settings, setFontSize, refresh, birds } = useApp()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pendingImport, setPendingImport] = useState<string | null>(null)

  async function onSaveBackup() {
    setError('')
    const payload = await exportBackup()
    downloadTextFile(
      `wellenstube-sicherung-${todayIso()}.json`,
      serializeBackup(payload),
      'application/json',
    )
    setMessage('Die Sicherung wurde gespeichert.')
  }

  async function onPickFile(file: File | undefined) {
    if (!file) return
    setError('')
    setMessage('')
    try {
      const text = await file.text()
      parseBackup(text)
      setPendingImport(text)
    } catch (caught) {
      setPendingImport(null)
      setError(caught instanceof Error ? caught.message : 'Die Sicherung konnte nicht gelesen werden.')
    }
  }

  async function confirmImport() {
    if (!pendingImport) return
    try {
      await importBackup(parseBackup(pendingImport))
      await refresh()
      setPendingImport(null)
      setMessage('Die Sicherung wurde geladen.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Die Sicherung konnte nicht geladen werden.')
    }
  }

  return (
    <div className="stack">
      <BackButton fallback="/wissen" />
      <h2 className="page-title">Einstellungen</h2>

      <section className="card stack">
        <h2>Schriftgröße</h2>
        <button
          type="button"
          className={settings.fontSize === 'normal' ? 'btn' : 'btn ghost'}
          onClick={() => void setFontSize('normal')}
        >
          Normal
        </button>
        <button
          type="button"
          className={settings.fontSize === 'large' ? 'btn' : 'btn ghost'}
          onClick={() => void setFontSize('large')}
        >
          Groß A+
        </button>
      </section>

      <section className="card stack">
        <h2>Sicherung</h2>
        <p className="muted">
          Gerade sind {birds.length} {birds.length === 1 ? 'Vogel' : 'Vögel'} gespeichert.
        </p>
        <button type="button" className="btn" onClick={() => void onSaveBackup()}>
          Sicherung speichern
        </button>
        <label className="btn ghost">
          Sicherung laden
          <input
            className="hidden-file"
            type="file"
            accept="application/json,.json"
            onChange={(event) => void onPickFile(event.target.files?.[0])}
          />
        </label>
        {pendingImport ? (
          <div className="note stack">
            <p>
              Beim Laden werden die aktuellen Vögel, Fotos und die Checkliste auf diesem
              Gerät durch die Sicherung ersetzt.
            </p>
            <button type="button" className="btn" onClick={() => void confirmImport()}>
              Ja, Sicherung laden
            </button>
            <button type="button" className="btn ghost" onClick={() => setPendingImport(null)}>
              Abbrechen
            </button>
          </div>
        ) : null}
        {message ? <p className="success">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </section>

      <section className="card stack">
        <h2>Datenschutz</h2>
        <p>
          Alle Daten bleiben lokal auf diesem Gerät. Es gibt keinen Server, kein Konto und
          kein Tracking. Fotos werden nur hier gespeichert.
        </p>
      </section>

      <section className="card stack">
        <h2>Hinweis zur späteren Veröffentlichung</h2>
        <p>
          Die Texte in Wellenstube sind eine freundliche Alltagshilfe und ersetzen keinen
          Tierarztbesuch. Vor einer späteren Veröffentlichung in einem Store braucht es
          noch eine fachliche Prüfung und ein Impressum. Die App ist derzeit nicht
          veröffentlicht.
        </p>
      </section>
    </div>
  )
}
