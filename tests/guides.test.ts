import { existsSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { KNOWLEDGE_GUIDES, TAMING_GUIDES, TRAINING_GUIDES } from '../src/data/guides'
import { DAILY_CHECKLIST_ITEMS } from '../src/lib/checklistLogic'
import { toggleSection } from '../src/lib/sectionToggle'
import {
  SECTION_IMAGE_KEYS,
  sectionImageFile,
  sectionImageSrc,
} from '../src/lib/sectionImages'
import { TOPIC_SLUGS, topicImageFile, topicImageSrc } from '../src/lib/topicImages'

function articleText(slug: string): string {
  const article = KNOWLEDGE_GUIDES.find((item) => item.slug === slug)
  if (!article) return ''
  return [
    article.title,
    article.summary,
    article.disputed ?? '',
    article.uncertaintyNote ?? '',
    ...(article.more ?? []),
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
      section.disputed ?? '',
      section.uncertaintyNote ?? '',
      ...(section.more ?? []),
    ]),
  ].join(' ')
}

describe('Wissen und Ratgeber', () => {
  it('korrigiert Lebenserwartung, Paarhaltung, Käfig und Spiegel', () => {
    const origin = articleText('herkunft')
    expect(origin).toContain('10 bis 15')
    expect(origin).toContain('5. Lebensjahr')
    expect(origin).not.toContain('Typisch sind etwa 7 bis 10')
    expect(origin).toContain('mindestens zu zweit')
    expect(origin).not.toContain('besonders viel Ansprache')

    const housing = articleText('haltung')
    expect(housing).toContain('4 m²')
    expect(housing).toContain('2 m')
    expect(housing).toContain('Zoofachhandel')
    expect(housing).toContain('Spiegel und Plastikvögel gehören nicht in den Käfig')
    expect(housing).toContain('18 bis 20')
    expect(housing).toContain('Sandpapier')
  })

  it('nimmt die neuen Sicherheitsthemen und den Tierarzt auf', () => {
    expect(KNOWLEDGE_GUIDES.some((article) => article.slug === 'sicherheit')).toBe(true)
    expect(KNOWLEDGE_GUIDES.some((article) => article.slug === 'tierarzt')).toBe(true)

    const safety = articleText('sicherheit')
    expect(safety).toContain('Teflon')
    expect(safety).toContain('Raclette')
    expect(safety).toContain('Zink')
    expect(safety).toContain('Blei')
    expect(safety).toContain('Efeu')

    const health = articleText('gesundheit')
    expect(health).toContain('unverdaute Körner')
    expect(health).toContain('Megabakterien')
    expect(health).toContain('Durchfall')
    expect(health).toContain('Polyurie')

    const vet = articleText('tierarzt')
    expect(vet).toContain('vogelkundigen Fachtierarzt')
    expect(vet).toContain('6 Wochen')

    for (const slug of ['sicherheit', 'gesundheit', 'tierarzt']) {
      expect(KNOWLEDGE_GUIDES.find((article) => article.slug === slug)?.healthCallout).toBe(
        true,
      )
    }
  })

  it('markiert unsichere Wissensthemen mit besonderem Vermerk', () => {
    const flagged = [
      articleText('herkunft'),
      articleText('haltung'),
      articleText('sicherheit'),
      TRAINING_GUIDES.find((article) => article.slug === 'sprechen')?.uncertaintyNote ?? '',
      TAMING_GUIDES.find((article) => article.slug === 'koerpersprache')
        ?.sections.find((section) => section.heading === 'Füttern unter Partnern')
        ?.uncertaintyNote ?? '',
    ].join(' ')

    expect(flagged).toContain('Durchschnittsalter ist nur geschätzt')
    expect(flagged).toContain('UVB')
    expect(flagged).toContain('Spiegel')
    expect(flagged).toContain('Golliwoog')
    expect(TRAINING_GUIDES.find((article) => article.slug === 'sprechen')?.uncertaintyNote).toBeTruthy()
    expect(flagged).not.toContain('nicht mit Quelle geprüft')
    expect(flagged).not.toContain('besonderen Vermerk')
    expect(flagged).not.toContain('Die App sagt')
  })

  it('ergänzt die Tagesliste um Baden und Näpfe je Vogel', () => {
    expect(DAILY_CHECKLIST_ITEMS.some((item) => item.id === 'water')).toBe(true)
    expect(DAILY_CHECKLIST_ITEMS.some((item) => item.id === 'look')).toBe(true)
    expect(DAILY_CHECKLIST_ITEMS).toHaveLength(4)
  })

  it('ordnet jedem Thema ein relatives Aquarellbild zu', () => {
    const articles = [...TAMING_GUIDES, ...TRAINING_GUIDES, ...KNOWLEDGE_GUIDES]
    expect(articles.map((article) => article.slug)).toEqual([...TOPIC_SLUGS])
    expect(articles.flatMap((article) => article.sections)).toHaveLength(43)

    for (const slug of TOPIC_SLUGS) {
      expect(topicImageSrc(slug)).toBe(`./images/topics/${slug}.webp`)
      const file = topicImageFile(slug)
      expect(existsSync(file)).toBe(true)
      expect(statSync(file).size).toBeLessThan(90 * 1024)
    }
  })

  it('klappt Abschnitte auf und wieder zu', () => {
    expect(toggleSection(false)).toBe(true)
    expect(toggleSection(true)).toBe(false)
  })

  it('ordnet jedem Abschnitt ein vorhandenes 16:9-Bild zu', () => {
    const articles = [...TAMING_GUIDES, ...TRAINING_GUIDES, ...KNOWLEDGE_GUIDES]
    const sections = articles.flatMap((article) => article.sections)
    expect(sections).toHaveLength(43)
    expect(SECTION_IMAGE_KEYS).toHaveLength(42)

    const used = new Set(sections.map((section) => section.image))
    expect(used.size).toBe(42)
    expect([...used].sort()).toEqual([...SECTION_IMAGE_KEYS].sort())

    for (const section of sections) {
      expect(section.image).toBeTruthy()
      expect(sectionImageSrc(section.image)).toBe(`./images/sections/${section.image}.webp`)
      const file = sectionImageFile(section.image)
      expect(existsSync(file)).toBe(true)
      expect(statSync(file).size).toBeGreaterThan(20 * 1024)
      expect(statSync(file).size).toBeLessThan(45 * 1024)
    }

    const sicherheitSpiegel = KNOWLEDGE_GUIDES.find((article) => article.slug === 'sicherheit')
      ?.sections.find((section) => section.heading === 'Spiegel und Plastikvögel')
    expect(sicherheitSpiegel?.image).toBe('haltung-spiegel')
  })
})
