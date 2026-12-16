'use client'

import { useEffect, useState } from 'react'

/**
 * Kazalo poglavlja naslovnice uz desni rub (samo na većim zaslonima):
 * točka po poglavlju, naziv aktivnog poglavlja i prsten oko njegove točke.
 */
export default function ChapterNav({ label, chapters }: { label: string; chapters: Array<{ id: string; name: string }> }) {
  const [active, setActive] = useState(chapters[0]?.id)

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter((x): x is HTMLElement => !!x)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [chapters])

  return (
    <nav aria-label={label} className="chapter-nav">
      <ol>
        {chapters.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined}>
              <span className="chapter-name">{c.name}</span>
              <span className="chapter-dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
