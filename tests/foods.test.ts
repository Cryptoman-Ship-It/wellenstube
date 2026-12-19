import { describe, expect, it } from 'vitest'
import { FOODS } from '../src/data/foods'
import {
  filterFoods,
  foodStatusLabel,
  foodSummary,
  foodTone,
  isRedStatus,
} from '../src/lib/foodSearch'
import { toggleInfoPanel } from '../src/lib/infoPanel'

const DISPUTED_FOOD_IDS = [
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

describe('Futterampel', () => {
  it('hat eine kuratierte Liste mit Grün, Gelb und Rot', () => {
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
    expect(FOODS.find((food) => food.id === 'grit')).toBeTruthy()
    expect(FOODS.find((food) => food.id === 'zitrus')).toBeTruthy()
    expect(FOODS.find((food) => food.id === 'tomate-reif')).toBeTruthy()
  })

  it('beschriftet die Ampel mit Farbe, Zeichen und Wort', () => {
    expect(foodTone('erlaubt')).toBe('gruen')
    expect(foodTone('masse')).toBe('gelb')
    expect(foodTone('giftig')).toBe('rot')
    expect(foodTone('ungeeignet')).toBe('rot')
    expect(foodStatusLabel('erlaubt')).toBe('Erlaubt')
    expect(foodStatusLabel('masse')).toBe('In Maßen')
    expect(foodStatusLabel('giftig')).toBe('Giftig')
    expect(foodStatusLabel('ungeeignet')).toBe('Ungeeignet')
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
    for (const id of DISPUTED_FOOD_IDS) {
      expect(FOODS.find((food) => food.id === id)?.disputed).toBeTruthy()
    }
  })

  it('sucht auf Deutsch und filtert nach Stufe', () => {
    const cucumber = filterFoods(FOODS, 'Gurke', 'alle')
    expect(cucumber.some((food) => food.id === 'gurke')).toBe(true)

    const carrot = filterFoods(FOODS, 'Karotte', 'alle')
    expect(carrot.some((food) => food.id === 'moehre')).toBe(true)

    const red = filterFoods(FOODS, '', 'rot')
    expect(red.length).toBeGreaterThan(5)
    expect(red.every((food) => isRedStatus(food.status))).toBe(true)
    expect(red.some((food) => food.id === 'brot')).toBe(true)
    expect(red.some((food) => food.id === 'avocado')).toBe(true)

    const allowedApple = filterFoods(FOODS, 'Apfel', 'erlaubt')
    expect(allowedApple.every((food) => food.status === 'erlaubt')).toBe(true)
  })

  it('öffnet und schließt das Infofeld', () => {
    expect(toggleInfoPanel(false)).toBe(true)
    expect(toggleInfoPanel(true)).toBe(false)
  })
})
