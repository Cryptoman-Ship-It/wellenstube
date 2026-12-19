import { useEffect, type ReactNode } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useApp } from '../context/useApp'

function scrollAppToTop() {
  window.scrollTo(0, 0)
  document.documentElement.scrollTop = 0
  document.body.scrollTop = 0
  document.querySelector('main')?.scrollTo(0, 0)
  document.querySelector('.app-shell')?.scrollTo(0, 0)
}

function IconBird() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="10" r="5.2" fill="#f4d56a" />
      <ellipse cx="12" cy="15.2" rx="5.4" ry="4.2" fill="#7eb6d9" />
      <circle cx="10.2" cy="9.6" r="0.9" fill="#1f2421" />
      <circle cx="13.8" cy="9.6" r="0.9" fill="#1f2421" />
    </svg>
  )
}

function IconLeaf() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 18c8-1 12-7 12-13-7 1-12 6-12 13Z" fill="#5f8f78" />
      <path d="M8 16c3-3 6-6 9-9" stroke="#2f5a48" strokeWidth="1.6" fill="none" />
    </svg>
  )
}

function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 19s-7-4.4-7-9.1C5 7.2 6.8 6 8.6 6c1.2 0 2.3.6 3.4 1.8C13.1 6.6 14.2 6 15.4 6 17.2 6 19 7.2 19 9.9 19 14.6 12 19 12 19Z"
        fill="#c9842a"
      />
    </svg>
  )
}

function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="#2f5a48" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="#c9842a" strokeWidth="2" />
      <circle cx="12" cy="12" r="1.6" fill="#2f5a48" />
    </svg>
  )
}

function IconBook() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5.5h6.2A2.8 2.8 0 0 1 14 8.3V19H7.2A2.2 2.2 0 0 1 5 16.8V5.5Z" fill="#7eb6d9" />
      <path d="M19 5.5h-6.2A2.8 2.8 0 0 0 10 8.3V19h6.8A2.2 2.2 0 0 0 19 16.8V5.5Z" fill="#2f5a48" />
    </svg>
  )
}

const TABS: {
  to: string
  label: string
  icon: ReactNode
  match: (path: string) => boolean
}[] = [
  { to: '/', label: 'Heute', icon: <IconBird />, match: (path) => path === '/' || path.startsWith('/vogel') },
  { to: '/futter', label: 'Futter', icon: <IconLeaf />, match: (path) => path.startsWith('/futter') },
  { to: '/zaehmen', label: 'Zähmen', icon: <IconHeart />, match: (path) => path.startsWith('/zaehmen') },
  { to: '/training', label: 'Training', icon: <IconTarget />, match: (path) => path.startsWith('/training') },
  {
    to: '/wissen',
    label: 'Wissen',
    icon: <IconBook />,
    match: (path) => path.startsWith('/wissen') || path.startsWith('/einstellungen'),
  },
]

export function Layout() {
  const { settings, setFontSize } = useApp()
  const location = useLocation()
  const largeText = settings.fontSize === 'large'

  useEffect(() => {
    scrollAppToTop()
  }, [location.pathname, location.key])

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img className="brand-mark" src="./icons/logo-header.webp" alt="" />
          <div>
            <h1>Wellenstube</h1>
            <p>Für deine Wellensittiche</p>
          </div>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="font-toggle"
            aria-pressed={largeText}
            aria-label="Größere Schrift umschalten"
            onClick={() => void setFontSize(largeText ? 'normal' : 'large')}
          >
            {largeText ? 'A−' : 'A+'}
          </button>
          <NavLink
            className="emergency-btn"
            to="/notfall"
            onClick={() => {
              scrollAppToTop()
            }}
          >
            Notfall
          </NavLink>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="Hauptbereiche">
        {TABS.map((tab) => {
          const active = tab.match(location.pathname)
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={active ? 'nav-item active' : 'nav-item'}
              aria-current={active ? 'page' : undefined}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span>{tab.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
