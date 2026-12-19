export const TOPIC_SLUGS = [
  'eingewoehnung',
  'vertrauen',
  'hirse',
  'koerpersprache',
  'finger',
  'clicker',
  'sprechen',
  'beschaeftigung',
  'herkunft',
  'haltung',
  'sicherheit',
  'gesundheit',
  'tierarzt',
] as const

export type TopicSlug = (typeof TOPIC_SLUGS)[number]

export function topicImageSrc(slug: string): string {
  return `./images/topics/${slug}.webp`
}

export function topicImageFile(slug: string): string {
  return `public/images/topics/${slug}.webp`
}
