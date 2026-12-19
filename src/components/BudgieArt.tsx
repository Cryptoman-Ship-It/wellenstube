interface BudgieArtProps {
  title?: string
  className?: string
}

export function BudgieArt({ title = 'Wellensittich', className }: BudgieArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 180"
      role="img"
      aria-label={title}
    >
      <ellipse cx="110" cy="158" rx="62" ry="10" fill="#e4efe8" />
      <path
        d="M148 118c22 10 38 8 50-6"
        fill="none"
        stroke="#5b8fb8"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <ellipse cx="108" cy="112" rx="46" ry="38" fill="#7eb6d9" />
      <ellipse cx="108" cy="124" rx="30" ry="22" fill="#d7eef8" />
      <circle cx="108" cy="78" r="40" fill="#f4d56a" />
      <path
        d="M82 52c8-18 20-26 26-26s18 8 26 26"
        fill="none"
        stroke="#1f2421"
        strokeWidth="3"
      />
      <path d="M86 62h44" stroke="#1f2421" strokeWidth="2.4" />
      <path d="M88 70h40" stroke="#1f2421" strokeWidth="2.4" />
      <circle cx="92" cy="80" r="5" fill="#1f2421" />
      <circle cx="124" cy="80" r="5" fill="#1f2421" />
      <circle cx="80" cy="94" r="7" fill="#3d6fa8" />
      <circle cx="136" cy="94" r="7" fill="#3d6fa8" />
      <path d="M102 92c4 8 12 8 16 0" fill="#e8a15a" />
      <path d="M78 118c-16 8-22 22-16 30" fill="none" stroke="#5b8fb8" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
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
    <div className="avatar" aria-hidden="true">
      <BudgieArt title="" />
    </div>
  )
}
