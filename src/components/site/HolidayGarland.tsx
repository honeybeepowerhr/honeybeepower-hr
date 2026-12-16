/**
 * Blagdanska girlanda za podstranice: vrpca u lukovima, medene šesterokutne kuglice
 * na najnižim točkama, lampice duž vrpce i zvjezdice na vrhovima lukova.
 * Crtano za širinu 1440; na užim zaslonima prikazuje se sredina (bez razvlačenja).
 * Vidljiva samo kad <html> ima klasu `holiday`.
 */
const W = 1440
const SPAN = 240
const TOP = 6
const SAG = 30
const SWAGS = W / SPAN

const COLORS = ['#f7ab12', '#c98a1b', '#e8951a']
const SIZES = [14, 10, 16, 11, 15, 12]
const DROPS = [14, 22, 10, 19, 15, 22]

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
}

/** točka na kvadratnoj krivulji luka k u trenutku t */
function onSwag(k: number, t: number) {
  const x0 = k * SPAN
  const x = x0 + SPAN * t
  const y = (1 - t) * (1 - t) * TOP + 2 * (1 - t) * t * (TOP + SAG * 2) + t * t * TOP
  return { x, y }
}

export function HolidayGarland() {
  const path = Array.from({ length: SWAGS }, (_, k) => `Q${k * SPAN + SPAN / 2},${TOP + SAG * 2} ${(k + 1) * SPAN},${TOP}`).join(' ')
  const lights = Array.from({ length: SWAGS }, (_, k) => [0.16, 0.32, 0.68, 0.84].map((t) => onSwag(k, t))).flat()

  return (
    <div className="holiday-garland" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 96`} preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <radialGradient id="hg-shine" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#fff3c9" stopOpacity="0.85" />
            <stop offset="0.45" stopColor="#fff3c9" stopOpacity="0" />
          </radialGradient>
          <filter id="hg-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* jelova grana: sjena, gusto zelje u tri sloja iglica, zlatna nit po sredini */}
        <path d={`M0,${TOP} ${path}`} fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="14" transform="translate(0 3)" />
        <path d={`M0,${TOP} ${path}`} fill="none" stroke="#14432b" strokeWidth="13" strokeLinecap="round" />
        <path d={`M0,${TOP} ${path}`} fill="none" stroke="#1f5c3b" strokeWidth="10" strokeDasharray="1.5 3" />
        <path d={`M0,${TOP} ${path}`} fill="none" stroke="#2e7a4f" strokeWidth="6" strokeDasharray="1 4" strokeDashoffset="2" />
        <path d={`M0,${TOP} ${path}`} fill="none" stroke="#d9a63a" strokeOpacity="0.9" strokeWidth="1.2" strokeDasharray="10 6" />

        {/* lampice */}
        {lights.map((p, i) => (
          <g key={`l${i}`} className="hg-light" style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}>
            <circle cx={p.x} cy={p.y + 3} r="5" fill="#ffd27a" filter="url(#hg-glow)" />
            <circle cx={p.x} cy={p.y + 3} r="2.3" fill={i % 3 === 0 ? '#fff1c4' : '#ffc14d'} />
          </g>
        ))}

        {/* zvjezdice na vrhovima lukova */}
        {Array.from({ length: SWAGS + 1 }, (_, k) => (
          <path
            key={`s${k}`}
            d="M0,-7 L1.8,-1.8 L7,0 L1.8,1.8 L0,7 L-1.8,1.8 L-7,0 L-1.8,-1.8 Z"
            transform={`translate(${k * SPAN} ${TOP + 1})`}
            fill="#ffd27a"
          />
        ))}

        {/* kuglice na najnižim točkama */}
        {Array.from({ length: SWAGS }, (_, k) => {
          const cx = k * SPAN + SPAN / 2
          const top = TOP + SAG
          const r = SIZES[k % SIZES.length]
          const drop = DROPS[k % DROPS.length]
          const cy = top + drop + r
          return (
            <g key={`b${k}`} className="hg-bauble" style={{ animationDelay: `${k * -0.7}s`, transformOrigin: `${cx}px ${top}px` }}>
              <line x1={cx} y1={top} x2={cx} y2={cy - r} stroke="#b9831f" strokeWidth="1.2" />
              <rect x={cx - 3.5} y={cy - r - 4} width="7" height="5" rx="1" fill="#8a6418" />
              <polygon points={hex(cx, cy, r)} fill={COLORS[k % COLORS.length]} />
              <polygon points={hex(cx, cy, r * 0.62)} fill="none" stroke="#120f0a" strokeOpacity="0.22" strokeWidth="1.2" />
              <polygon points={hex(cx, cy, r)} fill="url(#hg-shine)" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
