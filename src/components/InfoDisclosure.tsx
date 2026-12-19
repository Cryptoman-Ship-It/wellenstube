import { useId, useState, type ReactNode } from 'react'
import { toggleInfoPanel } from '../lib/infoPanel'

export function InfoDisclosure({
  children,
  disputed,
  uncertaintyNote,
  leading,
  footer,
  source,
  sourceUrl,
  lastReviewed,
}: {
  children?: ReactNode
  disputed?: string
  uncertaintyNote?: string
  leading?: ReactNode
  footer?: ReactNode
  source?: string
  sourceUrl?: string
  lastReviewed?: string
}) {
  const [open, setOpen] = useState(false)
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const panelId = useId()
  const note = uncertaintyNote || disputed
  const hasSources = Boolean(source || sourceUrl || lastReviewed)

  return (
    <div className={open ? 'info-block open' : 'info-block'}>
      <div className="info-row">
        {leading ? <div className="info-leading">{leading}</div> : <span className="info-leading" />}
        <button
          type="button"
          className="more-btn"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => toggleInfoPanel(value))}
        >
          Mehr erfahren
          <span aria-hidden="true">{open ? '⌃' : '⌄'}</span>
        </button>
      </div>
      {footer}
      <div id={panelId} className="info-panel" hidden={!open}>
        {note ? (
          <p className="uncertainty-note">
            <strong>Hinweis</strong>
            <span>{note}</span>
          </p>
        ) : null}
        {children}
        {hasSources ? (
          <div className="source-block">
            <button
              type="button"
              className="source-toggle"
              aria-expanded={sourcesOpen}
              onClick={() => setSourcesOpen((value) => !value)}
            >
              Quellen anzeigen
              <span aria-hidden="true">{sourcesOpen ? '⌃' : '⌄'}</span>
            </button>
            {sourcesOpen ? (
              <div className="source-panel">
                {source ? <p>Quelle: {source}</p> : null}
                {sourceUrl ? (
                  <p>
                    <a href={sourceUrl} rel="noreferrer">
                      {sourceUrl}
                    </a>
                  </p>
                ) : null}
                {lastReviewed ? <p>Zuletzt geprüft: {lastReviewed}</p> : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
