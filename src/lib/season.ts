/**
 * Blagdanski izgled (Božić i Nova godina): uključuje se i isključuje sam prema datumu.
 * Za iduću sezonu dovoljno je promijeniti datume.
 */
export const HOLIDAY_SEASON = {
  start: '2026-12-16T00:00:00+01:00',
  end: '2027-01-15T23:59:59+01:00',
} as const

export function isHolidaySeason(now: Date = new Date()): boolean {
  const t = now.getTime()
  return t >= Date.parse(HOLIDAY_SEASON.start) && t <= Date.parse(HOLIDAY_SEASON.end)
}

/** Skripta u <head>: klasu `holiday` dodaje prije iscrtavanja, pa ukrasi ne uskaču i sadržaj se ne pomiče. */
export const HOLIDAY_INLINE_SCRIPT = `(function(){var t=Date.now();if(t>=${Date.parse(HOLIDAY_SEASON.start)}&&t<=${Date.parse(HOLIDAY_SEASON.end)})document.documentElement.classList.add('holiday')})()`
