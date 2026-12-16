/**
 * Šesterokutne kuglice u boji meda koje vise s vrha uvoda i lagano se njišu.
 * Vidljive su samo kad <html> ima klasu `holiday` (vidi HolidaySeason).
 */
const BAUBLES = [
  { x: 7, len: 90, size: 64, delay: 0, tone: 'honey' },
  { x: 17, len: 150, size: 42, delay: -1.6, tone: 'gold' },
  { x: 83, len: 120, size: 56, delay: -0.8, tone: 'gold' },
  { x: 93, len: 70, size: 74, delay: -2.4, tone: 'honey' },
  { x: 74, len: 200, size: 34, delay: -3.1, tone: 'cream' },
] as const

export function HolidayBaubles({ greeting }: { greeting?: string }) {
  return (
    <>
      <div className="holiday-baubles" aria-hidden="true">
        {BAUBLES.map((b, i) => (
          <span
            key={i}
            className={`holiday-bauble holiday-bauble-${b.tone}`}
            style={{
              left: `${b.x}%`,
              ['--len' as string]: `${b.len}px`,
              ['--size' as string]: `${b.size}px`,
              animationDelay: `${b.delay}s`,
            }}
          >
            <svg viewBox="0 0 40 46" width="100%" height="100%">
              <circle cx="20" cy="3" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M20 6 37 15.5v19L20 44 3 34.5v-19Z" fill="currentColor" />
              <path d="M20 6 37 15.5v19L20 44 3 34.5v-19Z" fill="url(#hb-shine)" />
              <path d="M9 18.5 20 12.3l11 6.2" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round" />
              <defs>
                <radialGradient id="hb-shine" cx="0.32" cy="0.3" r="0.75">
                  <stop offset="0" stopColor="#fff" stopOpacity=".55" />
                  <stop offset=".45" stopColor="#fff" stopOpacity="0" />
                  <stop offset="1" stopColor="#000" stopOpacity=".3" />
                </radialGradient>
              </defs>
            </svg>
          </span>
        ))}
      </div>
      {greeting && (
        <p className="holiday-greeting rise">
          <span aria-hidden="true">✦</span> {greeting} <span aria-hidden="true">✦</span>
        </p>
      )}
    </>
  )
}
