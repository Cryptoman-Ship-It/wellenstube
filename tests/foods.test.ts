import { describe, expect, it } from 'vitest'
import { FOODS } from '../src/data/foods'
import {
  FOOD_SEARCH_BANNER,
  filterFoods,
  foodStatusLabel,
  foodSummary,
  foodTone,
  foodUncertainty,
  isRedStatus,
  searchIgnoresFilter,
} from '../src/lib/foodSearch'
import { toggleInfoPanel } from '../src/lib/infoPanel'

const UNCERTAIN_FOOD_IDS = [
  'petersilie',
  'spinat',
  'mangold',
  'knoblauch',
  'zitrus',
  'tomate-reif',
  'kartoffel-gekocht',
  'eisbergsalat',
  'grit',
  'golliwoog',
]

const EDITORIAL_PHRASES = [
  'in dieser Prüfung',
  'vorsichtig formulieren',
  'nicht mit Quelle geprüft',
  'besonderen Vermerk',
  'Die App sagt',
  'Gelb passt',
]

describe('Futterampel', () => {
  it('hat eine kuratierte Liste mit vier Sicherheitsstufen', () => {
    expect(FOODS.length).toBeGreaterThanOrEqual(35)
    expect(FOODS.length).toBeLessThanOrEqual(50)
    expect(FOODS.some((food) => food.status === 'erlaubt')).toBe(true)
    expect(FOODS.some((food) => food.status === 'masse')).toBe(true)
    expect(FOODS.some((food) => food.status === 'giftig')).toBe(true)
    expect(FOODS.some((food) => food.status === 'ungeeignet')).toBe(true)
    expect(FOODS.find((food) => food.id === 'avocado')?.status).toBe('giftig')
    expect(FOODS.find((food) => food.id === 'brot')?.status).toBe('ungeeignet')
    expect(FOODS.find((food) => food.id === 'salz')?.status).toBe('ungeeignet')
    expect(FOODS.find((food) => food.id === 'gewuerze')?.status).toBe('ungeeignet')
    expect(FOODS.find((food) => food.id === 'kartoffel-gekocht')?.status).toBe('ungeeignet')
    expect(FOODS.find((food) => food.id === 'zitrus')?.status).toBe('masse')
    expect(FOODS.find((food) => food.id === 'grit')).toBeTruthy()
    expect(FOODS.find((food) => food.id === 'tomate-reif')).toBeTruthy()
  })

  it('beschriftet die vier Stufen mit eigener Farbe und eigenem Wort', () => {
    expect(foodTone('erlaubt')).toBe('gruen')
    expect(foodTone('masse')).toBe('gelb')
    expect(foodTone('ungeeignet')).toBe('orange')
    expect(foodTone('giftig')).toBe('rot')
    expect(foodStatusLabel('erlaubt')).toBe('Geeignet')
    expect(foodStatusLabel('masse')).toBe('Nur in kleinen Mengen')
    expect(foodStatusLabel('ungeeignet')).toBe('Ungeeignet')
    expect(foodStatusLabel('giftig')).toBe('Giftig')
    expect(isRedStatus('giftig')).toBe(true)
    expect(isRedStatus('ungeeignet')).toBe(true)
    expect(isRedStatus('erlaubt')).toBe(false)
  })

  it('hält kurze Zusammenfassungen und unsichere Vermerke bereit', () => {
    for (const food of FOODS) {
      expect(foodSummary(food).length).toBeGreaterThan(8)
      expect(food.explanation.length).toBeGreaterThan(20)
      expect(food.tip.length).toBeGreaterThan(8)
    }
    for (const id of UNCERTAIN_FOOD_IDS) {
      expect(foodUncertainty(FOODS.find((food) => food.id === id)!)).toBeTruthy()
    }
  })

  it('sucht auf Deutsch und filtert nach Stufe, solange keine Suche läuft', () => {
    const cucumber = filterFoods(FOODS, 'Gurke', 'alle')
    expect(cucumber.some((food) => food.id === 'gurke')).toBe(true)

    const carrot = filterFoods(FOODS, 'Karotte', 'alle')
    expect(carrot.some((food) => food.id === 'moehre')).toBe(true)

    const toxic = filterFoods(FOODS, '', 'giftig')
    expect(toxic.length).toBeGreaterThan(5)
    expect(toxic.every((food) => food.status === 'giftig')).toBe(true)
    expect(toxic.some((food) => food.id === 'avocado')).toBe(true)
    expect(toxic.some((food) => food.id === 'brot')).toBe(false)

    const unsuitable = filterFoods(FOODS, '', 'ungeeignet')
    expect(unsuitable.every((food) => food.status === 'ungeeignet')).toBe(true)
    expect(unsuitable.some((food) => food.id === 'brot')).toBe(true)
  })

  it('zeigt Avocado trotz grünem Filter, sobald gesucht wird', () => {
    const hiddenWithoutSearch = filterFoods(FOODS, '', 'erlaubt')
    expect(hiddenWithoutSearch.some((food) => food.id === 'avocado')).toBe(false)

    const avocado = filterFoods(FOODS, 'Avocado', 'erlaubt')
    expect(avocado.some((food) => food.id === 'avocado')).toBe(true)
    expect(avocado.find((food) => food.id === 'avocado')?.status).toBe('giftig')
    expect(searchIgnoresFilter('Avocado', 'erlaubt')).toBe(true)
    expect(FOOD_SEARCH_BANNER).toContain('keine Warnung verborgen bleibt')
  })

  it('stellt Namens- und Synonymtreffer vor Erklärungstreffer', () => {
    const apples = filterFoods(FOODS, 'Apfel', 'alle')
    const appleIndex = apples.findIndex((food) => food.id === 'apfel')
    const seedIndex = apples.findIndex((food) => food.id === 'apfelkerne')
    const citrusIndex = apples.findIndex((food) => food.id === 'zitrus')

    expect(appleIndex).toBeGreaterThanOrEqual(0)
    expect(seedIndex).toBeGreaterThanOrEqual(0)
    expect(appleIndex).toBeLessThan(2)
    expect(seedIndex).toBeLessThan(2)
    if (citrusIndex >= 0) {
      expect(citrusIndex).toBeGreaterThan(appleIndex)
      expect(citrusIndex).toBeGreaterThan(seedIndex)
    }
  })

  it('hält redaktionelle Arbeitsnotizen aus den Futtertexten heraus', () => {
    const blob = FOODS.map((food) =>
      [food.summary, food.explanation, food.tip, food.uncertaintyNote, food.disputed, food.source]
        .filter(Boolean)
        .join(' '),
    ).join(' ')
    for (const phrase of EDITORIAL_PHRASES) {
      expect(blob).not.toContain(phrase)
    }
    expect(FOODS.find((food) => food.id === 'grit')?.uncertaintyNote).toContain('Universität Leipzig')
    expect(FOODS.find((food) => food.id === 'grit')?.uncertaintyNote).toContain('VCA')
    expect(FOODS.find((food) => food.id === 'zitrus')?.tip.toLowerCase()).toContain('schale')
  })

  it('öffnet und schließt das Infofeld', () => {
    expect(toggleInfoPanel(false)).toBe(true)
    expect(toggleInfoPanel(true)).toBe(false)
  })
})
