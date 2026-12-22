'use client'

import { useId, useRef, useState } from 'react'

/** Kartice s tekstom. Sve ploče su u HTML-u (tražilice i bez skripti vide prvu). */
export function Tabs({ label, items }: { label: string; items: Array<{ label: string; content: React.ReactNode }> }) {
  const uid = useId()
  const [active, setActive] = useState(0)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const go = (i: number) => {
    const n = (i + items.length) % items.length
    setActive(n)
    refs.current[n]?.focus()
  }
  return (
    <div className="block-gap">
      <div role="tablist" aria-label={label} className="tabs">
        {items.map((it, i) => (
          <button
            key={it.label}
            ref={(el) => { refs.current[i] = el }}
            id={`${uid}-t${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${uid}-p${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(i + 1)
              if (e.key === 'ArrowLeft') go(i - 1)
            }}
          >
            {it.label}
          </button>
        ))}
      </div>
      {items.map((it, i) => (
        <div key={it.label} id={`${uid}-p${i}`} role="tabpanel" aria-labelledby={`${uid}-t${i}`} hidden={i !== active} className="pt-7">
          {it.content}
        </div>
      ))}
    </div>
  )
}
