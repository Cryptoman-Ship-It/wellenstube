import { describe, expect, it } from 'vitest'
import { FOODS } from '../src/data/foods'
import { filterFoods } from '../src/lib/foodSearch'

describe('Futterampel', () => {
  it('hat eine kuratierte Liste mit allen drei Stufen', () => {
    expect(FOODS.length).toBeGreaterThanOrEqual(35)
    expect(FOODS.length).toBeLessThanOrEqual(45)
    expect(FOODS.some((food) => food.status === 'erlaubt')).toBe(true)
    expect(FOODS.some((food) => food.status === 'masse')).toBe(true)
    expect(FOODS.some((food) => food.status === 'giftig')).toBe(true)
    expect(FOODS.find((food) => food.id === 'avocado')?.status).toBe('giftig')
  })

  it('sucht auf Deutsch und filtert nach Stufe', () => {
    const cucumber = filterFoods(FOODS, 'Gurke', 'alle')
    expect(cucumber.some((food) => food.id === 'gurke')).toBe(true)

    const carrot = filterFoods(FOODS, 'Karotte', 'alle')
    expect(carrot.some((food) => food.id === 'moehre')).toBe(true)

    const toxic = filterFoods(FOODS, '', 'giftig')
    expect(toxic.length).toBeGreaterThan(5)
    expect(toxic.every((food) => food.status === 'giftig')).toBe(true)

    const allowedApple = filterFoods(FOODS, 'Apfel', 'erlaubt')
    expect(allowedApple.every((food) => food.status === 'erlaubt')).toBe(true)
  })
})
