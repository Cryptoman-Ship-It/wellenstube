import { useNavigate } from 'react-router-dom'

export function BackButton({ fallback = '/' }: { fallback?: string }) {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      className="back-btn no-print"
      onClick={() => {
        if (window.history.length > 1) {
          navigate(-1)
          return
        }
        navigate(fallback)
      }}
    >
      ← Zurück
    </button>
  )
}
