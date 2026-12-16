/**
 * Šesterokutne kuglice koje vise s vrha uvoda i lagano se njišu: tamnozelene (boja jele)
 * i sjajno zlatne, sa zlatnim obrubom i kapicom, da se jasno vide na fotografiji saća.
 * Vidljive su samo kad <html> ima klasu `holiday` (vidi HolidaySeason).
 */
const BAUBLES = [
  { x: 7, len: 90, size: 70, delay: 0, tone: 'pine' },
  { x: 17, len: 150, size: 48, delay: -1.6, tone: 'gold' },
  { x: 83, len: 120, size: 60, delay: -0.8, tone: 'gold' },
  { x: 93, len: 70, size: 78, delay: -2.4, tone: 'pine' },
  { x: 74, len: 200, size: 40, delay: -3.1, tone: 'pine' },
] as const

const HEX = 'M20 9 36 18v18L20 45 4 36V18Z'
const HEX_IN = 'M20 15.5 30.4 21.4v11.8L20 39.1 9.6 33.2V21.4Z'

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
            <svg viewBox="0 0 40 47" width="100%" height="100%">
              <defs>
                <linearGradient id="hb-pine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2f8456" />
                  <stop offset=".55" stopColor="#17492f" />
                  <stop offset="1" stopColor="#0b2618" />
                </linearGradient>
                <linearGradient id="hb-gold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffe9a8" />
                  <stop offset=".4" stopColor="#ffbf2e" />
                  <stop offset="1" stopColor="#a8650a" />
                </linearGradient>
                <radialGradient id="hb-shine" cx="0.3" cy="0.28" r="0.6">
                  <stop offset="0" stopColor="#fff" stopOpacity=".75" />
                  <stop offset=".5" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* omča i zlatna kapica */}
              <circle cx="20" cy="2.6" r="2.2" fill="none" stroke="#ffd27a" strokeWidth="1.4" />
              <rect x="16" y="4.6" width="8" height="5.4" rx="1.2" fill="#e0a52c" stroke="#8a5a0c" strokeWidth=".6" />
              {/* tijelo */}
              <path d={HEX} fill={`url(#hb-${b.tone})`} stroke="#ffd27a" strokeWidth="1.6" strokeLinejoin="round" />
              <path d={HEX_IN} fill="none" stroke={b.tone === 'pine' ? '#ffd27a' : '#7a4a06'} strokeOpacity=".7" strokeWidth="1.1" />
              <path d={HEX} fill="url(#hb-shine)" />
              {/* iskra */}
              <path d="M13 20.5 14 23l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" fill="#fff" opacity=".9" />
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
