/**
 * Blagdanski ukrasi: snježni rub, lampice, jelova grana i brežuljci s jelama.
 * Sve je poslužiteljski SVG bez skripti; vidljivo samo dok <html> ima klasu `holiday`.
 * Raspored je „slučajan”, ali uvijek isti (zadano sjeme).
 */
function rng(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const W = 1920

function snowPath(seed: number): string {
  const r = rng(seed)
  let p = `M0 50H${W}V36`
  let x = W
  while (x > 0) {
    const next = Math.max(0, x - 38 - Math.round(r() * 42))
    p += `Q${Math.round((x + next) / 2)} ${Math.round(4 + r() * 20)} ${next} ${Math.round(35 + r() * 5)}`
    x = next
  }
  return `${p}Z`
}

const EDGE = snowPath(4)

export function SnowEdge() {
  return (
    <svg className="deco wide edge" viewBox={`0 0 ${W} 50`} aria-hidden="true">
      <path d={EDGE} fill="#fff" />
    </svg>
  )
}

const BULBS = ['#f8ab14', '#d02a44', '#ffd77a', '#2f8f66']

function Lights() {
  const step = W / 8
  return (
    <svg className="wide lights" viewBox={`0 0 ${W} 60`} aria-hidden="true">
      <path
        d={`M0 6${Array.from({ length: 8 }, (_, i) => `Q${i * step + step / 2} 58 ${(i + 1) * step} 6`).join('')}`}
        fill="none"
        stroke="#174a34"
        strokeWidth="2.5"
      />
      {Array.from({ length: 8 }, (_, i) =>
        [0.12, 0.31, 0.5, 0.69, 0.88].map((t, j) => {
          const x = Math.round((i + t) * step)
          const y = Math.round(6 * (1 - t) ** 2 + 116 * t * (1 - t) + 6 * t * t)
          const c = BULBS[(i * 5 + j) % 4]
          return (
            <g key={`${i}-${j}`} className="bulb">
              <circle cx={x} cy={y + 9} r="13" fill={c} opacity=".2" />
              <path d={`M${x - 3} ${y - 1}h6v6h-6z`} fill="#174a34" />
              <ellipse cx={x} cy={y + 10} rx="5.5" ry="7.5" fill={c} />
            </g>
          )
        }),
      )}
    </svg>
  )
}

/** Snježni rub i lampice ispod zaglavlja. */
export function TopDeco() {
  return (
    <div className="deco topdeco" aria-hidden="true">
      <SnowEdge />
      <Lights />
    </div>
  )
}

const NEEDLES = ['#1d6b48', '#2a8259', '#15573a', '#3b9468']

function branch(r: () => number, len: number, deg: number, x0: number, y0: number) {
  const a = (deg * Math.PI) / 180
  const ex = x0 + len * Math.cos(a)
  const ey = y0 + len * Math.sin(a)
  const paths = ['', '', '', '']
  const n = Math.floor(len / 5)
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + (ex - x0) * t
    const y = y0 + (ey - y0) * t
    for (const side of [-1, 1]) {
      const b = a + (side * (41 + r() * 14) * Math.PI) / 180
      const k = (34 - 14 * t) * (0.85 + r() * 0.25)
      paths[Math.floor(r() * 4)] += `M${Math.round(x)} ${Math.round(y)}l${(k * Math.cos(b)).toFixed(0)} ${(k * Math.sin(b)).toFixed(0)}`
    }
  }
  return { stem: `M${x0} ${y0}L${Math.round(ex)} ${Math.round(ey)}`, paths }
}

const FIR = (() => {
  const r = rng(11)
  return [branch(r, 230, 8, -10, 18), branch(r, 185, 36, -10, 5), branch(r, 200, 72, 8, -10), branch(r, 120, 52, 60, 40)]
})()

const BALLS: Array<[number, number, number, string]> = [
  [120, 88, 21, '#f8ab14'],
  [68, 140, 17, '#c0243d'],
  [182, 62, 14, '#fff0c4'],
]

/** Jelova grana s kuglicama u kutu slike. */
export function FirBranch() {
  return (
    <svg className="deco fir" viewBox="0 0 300 260" aria-hidden="true">
      <g strokeLinecap="round" fill="none">
        {FIR.map((b, i) => (
          <g key={i}>
            <path d={b.stem} stroke="#5a3a20" strokeWidth="5" />
            {b.paths.map((d, j) => (
              <path key={j} d={d} stroke={NEEDLES[j]} strokeWidth="3.4" />
            ))}
          </g>
        ))}
      </g>
      {BALLS.map(([x, y, q, c]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={q} fill={c} />
          <ellipse cx={x - q * 0.35} cy={y - q * 0.4} rx={q * 0.25} ry={q * 0.18} fill="#fff" opacity=".6" />
          <rect x={x - 4} y={y - q - 6} width="8" height="8" rx="2" fill="#d9a441" />
        </g>
      ))}
    </svg>
  )
}

const FLAKES = (() => {
  const r = rng(9)
  return Array.from({ length: 45 }, () => ({
    x: `${(50 + r() * 50).toFixed(1)}%`,
    y: `${(8 + r() * 84).toFixed(1)}%`,
    q: [1.5, 2, 3, 4][Math.floor(r() * 4)],
    o: [0.3, 0.5, 0.75][Math.floor(r() * 3)],
  }))
})()

export function HeroSnow() {
  return (
    <svg className="deco hero-snow max-md:hidden!" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <circle key={i} cx={f.x} cy={f.y} r={f.q} fill="#fff" opacity={f.o} />
      ))}
    </svg>
  )
}

const TREES = (() => {
  const r = rng(23)
  const colors = ['#1d5a40', '#174a34', '#28704f']
  const out: Array<{ d: string; c: string }> = []
  for (let x = 30; x < W; x += 64) {
    if (r() > 0.72) continue
    const h = 60 + r() * 52
    const y = 128 + r() * 12
    const n = (v: number) => Math.round(v * h)
    out.push({
      c: colors[Math.floor(r() * 3)],
      d: `M${x} ${Math.round(y - h)}l${n(0.2)} ${n(0.36)}h${-n(0.09)}l${n(0.17)} ${n(0.3)}h${-n(0.1)}l${n(0.18)} ${n(0.34)}H${x - n(0.36)}l${n(0.18)} ${-n(0.34)}h${-n(0.1)}l${n(0.17)} ${-n(0.3)}h${-n(0.09)}Z`,
    })
  }
  return out
})()

/** Brežuljci s jelama iznad podnožja. */
export function Hills() {
  return (
    <div className="deco hills" aria-hidden="true">
      <svg className="wide" viewBox={`0 0 ${W} 150`}>
        <path d="M0 96Q240 40 520 88T1060 78T1560 92T1920 70V150H0Z" fill="#e6efe9" />
        {TREES.map((t, i) => (
          <path key={i} d={t.d} fill={t.c} />
        ))}
        <path d="M0 126Q300 96 640 124T1280 118T1920 124V150H0Z" fill="#123d2b" />
      </svg>
    </div>
  )
}

/** Mašna na traci s poklonom. */
export function Bow({ className }: { className?: string }) {
  return (
    <svg className={`deco ${className ?? ''}`} viewBox="0 0 120 80" aria-hidden="true">
      <path d="M54 40 34 76l14-5 8 8 8-36Z" fill="#d98e08" />
      <path d="m66 40 20 36-14-5-8 8-8-36Z" fill="#d98e08" />
      <path d="M60 38C44 10 10 2 6 22c-3 16 24 24 54 16Z" fill="#f8ab14" />
      <path d="M60 38c16-28 50-36 54-16 3 16-24 24-54 16Z" fill="#ffbd3a" />
      <circle cx="60" cy="38" r="9" fill="#ffd77a" />
    </svg>
  )
}
