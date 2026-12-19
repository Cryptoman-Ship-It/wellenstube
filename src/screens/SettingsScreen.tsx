import { useState } from 'react'
import { BackButton } from '../components/BackButton'
import { useApp } from '../context/AppContext'
import {
  exportBackup,
  importBackup,
  parseBackup,
  serializeBackup,
} from '../lib/backup'
import { previewBackup, type BackupPreview } from '../lib/backupPreview'
import { todayIso } from '../lib/dates'
import { downloadTextFile } from '../lib/share'

export function SettingsScreen() {
  const { settings, setFontSize, refresh, birds } = useApp()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pendingImport, setPendingImport] = useState<string | null>(null)
  const [preview, setPreview] = useState<BackupPreview | null>(null)

  async function onSaveBackup() {
    setError('')
    const payload = await exportBackup()
    downloadTextFile(
      `wellenstube-sicherung-${todayIso()}.json`,
      serializeBackup(payload),
      'application/json',
    )
    setMessage('Die Sicherungsdatei wurde auf diesem Gerät gespeichert.')
  }

  async function onPickFile(file: File | undefined) {
    if (!file) return
    setError('')
    setMessage('')
    try {
      const text = await file.text()
      const payload = parseBackup(text)
      setPendingImport(text)
      setPreview(previewBackup(payload))
    } catch (caught) {
      setPendingImport(null)
      setPreview(null)
      setError(caught instanceof Error ? caught.message : 'Die Sicherung konnte nicht gelesen werden.')
    }
  }

  async function confirmImport() {
    if (!pendingImport) return
    try {
      await importBackup(parseBackup(pendingImport))
      await refresh()
      setPendingImport(null)
      setPreview(null)
      setMessage('Die Sicherung wurde wiederhergestellt.')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Die Sicherung konnte nicht geladen werden.')
    }
  }

  return (
    <div className="stack">
      <BackButton fallback="/" />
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
        <p>
          Speichert alle deine Vögel, Gewichte, Fotos und Notizen in einer Sicherungsdatei
          auf diesem Gerät.
        </p>
        <button type="button" className="btn" onClick={() => void onSaveBackup()}>
          Meine Vogeldaten sichern
        </button>
        <label className="btn ghost">
          Sicherung wiederherstellen
          <input
            className="hidden-file"
            type="file"
            accept="application/json,.json,.wellenstube-sicherung.json"
            onChange={(event) => void onPickFile(event.target.files?.[0])}
          />
        </label>
        {preview ? (
          <div className="note stack import-preview">
            <h3>Import-Vorschau</h3>
            <p>
              Anzahl Vögel: {preview.birdCount}
              {preview.birdNames.length ? ` (${preview.birdNames.join(', ')})` : ''}
            </p>
            <p>Anzahl Fotos: {preview.photoCount}</p>
            <p>Anzahl Gewichtseinträge: {preview.weightCount}</p>
            <p>Anzahl Tagebuch-/Übungseinträge: {preview.diaryCount}</p>
            <p>Sicherungsdatum: {preview.exportedAtLabel}</p>
            <p>
              Beim Wiederherstellen werden die aktuellen Daten auf diesem Gerät durch
              diese Sicherung ersetzt.
            </p>
            <button type="button" className="btn" onClick={() => void confirmImport()}>
              Jetzt wiederherstellen
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setPendingImport(null)
                setPreview(null)
              }}
            >
              Abbrechen
            </button>
          </div>
        ) : null}
        {message ? <p className="success">{message}</p> : null}
        {error ? <p className="error">{error}</p> : null}
      </section>

      <section className="card stack">
        <h2>Datenschutz & Hinweis</h2>
        <p>
          Vogelprofile, Fotos, Gewichte und Notfallnummern bleiben ausschließlich lokal
          auf diesem Gerät. Nichts davon wird an einen Server geschickt.
        </p>
        <p>
          Die App selbst wird über GitHub Pages geladen. Beim Öffnen der Seite entstehen
          dabei die üblichen Server-Zugriffsprotokolle von GitHub.
        </p>
        <p>
          Die Texte in Wellenstube sind eine freundliche Alltagshilfe und ersetzen keinen
          Tierarztbesuch.
        </p>
      </section>
    </div>
  )
}
