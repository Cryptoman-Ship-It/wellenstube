import { useId, useState, type ReactNode } from 'react'
import { toggleInfoPanel } from '../lib/infoPanel'

export function InfoDisclosure({
  children,
  disputed,
  leading,
  footer,
  source,
}: {
  children: ReactNode
  disputed?: string
  leading?: ReactNode
  footer?: ReactNode
  source?: string
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className={open ? 'info-block open' : 'info-block'}>
      <div className="info-row">
        {leading ? <div className="info-leading">{leading}</div> : <span className="info-leading" />}
        <button
          type="button"
          className="info-btn"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Weiterführende Informationen"
          onClick={() => setOpen((value) => toggleInfoPanel(value))}
        >
          !
        </button>
      </div>
      {footer}
      <div id={panelId} className="info-panel" hidden={!open}>
        {disputed ? (
          <p className="disputed-note">
            <strong>Besonderer Vermerk (unsicher / umstritten)</strong>
            <span>{disputed}</span>
          </p>
        ) : null}
        {children}
        {source ? <p className="source-note">Quelle: {source}</p> : null}
      </div>
    </div>
  )
}
