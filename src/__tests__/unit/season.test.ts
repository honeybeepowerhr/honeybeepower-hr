import { describe, it, expect } from 'vitest'
import { isHolidaySeason } from '@/lib/season'

describe('blagdanski izgled', () => {
  it('uključen je od 16. 12. 2026. do 15. 1. 2027.', () => {
    expect(isHolidaySeason(new Date('2026-12-16T10:00:00+01:00'))).toBe(true)
    expect(isHolidaySeason(new Date('2026-12-31T23:00:00+01:00'))).toBe(true)
    expect(isHolidaySeason(new Date('2027-01-15T20:00:00+01:00'))).toBe(true)
  })
  it('isključen je prije i poslije', () => {
    expect(isHolidaySeason(new Date('2026-12-15T12:00:00+01:00'))).toBe(false)
    expect(isHolidaySeason(new Date('2027-01-16T08:00:00+01:00'))).toBe(false)
  })
})
