export const LOGO_SRC = './icons/logo-header.webp'

export function BudgieArt({ title = 'Wellensittich' }: { title?: string; className?: string }) {
  return <img className="empty-logo" src={LOGO_SRC} alt={title} />
}

export function BirdAvatar({
  photoDataUrl,
  name,
}: {
  photoDataUrl?: string
  name: string
}) {
  if (photoDataUrl) {
    return <img className="avatar" src={photoDataUrl} alt={`Foto von ${name}`} />
  }
  return (
    <img
      className="avatar"
      src={LOGO_SRC}
      alt={`Wellensittich-Bild für ${name}`}
    />
  )
}
