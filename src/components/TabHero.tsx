export function TabHero({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="tab-hero">
      <img src={src} alt={alt} />
    </figure>
  )
}
