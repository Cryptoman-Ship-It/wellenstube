export const SECTION_IMAGE_KEYS = [
  'eingewoehnung-ankommen',
  'eingewoehnung-erste-tage',
  'eingewoehnung-geduld',
  'vertrauen-berechenbar',
  'vertrauen-langsam',
  'vertrauen-erfolge',
  'hirse-angebot',
  'hirse-naeher',
  'hirse-ohne-druck',
  'koerpersprache-entspannt',
  'koerpersprache-stress',
  'koerpersprache-fuettern',
  'koerpersprache-handeln',
  'finger-vertrauen',
  'finger-schritte',
  'finger-noch-nicht',
  'clicker-bedeutung',
  'clicker-target',
  'clicker-ohne',
  'sprechen-zuhoeren',
  'sprechen-spielerisch',
  'sprechen-talent',
  'beschaeftigung-kauen-klettern',
  'beschaeftigung-futter-suchen',
  'beschaeftigung-schreddern',
  'herkunft-australien',
  'herkunft-alter',
  'haltung-kaefig',
  'haltung-sitzaeste-baden',
  'haltung-raumklima',
  'haltung-freiflug',
  'haltung-spiegel',
  'haltung-sicheres-zimmer',
  'sicherheit-teflon',
  'sicherheit-zink-blei',
  'sicherheit-giftpflanzen',
  'gesundheit-hinschauen',
  'gesundheit-warnzeichen',
  'gesundheit-ruhig-handeln',
  'tierarzt-fachtierarzt',
  'tierarzt-quarantaene',
  'tierarzt-mitnehmen',
] as const

export function sectionImageSrc(key: string): string {
  return `./images/sections/${key}.webp`
}

export function sectionImageFile(key: string): string {
  return `public/images/sections/${key}.webp`
}
