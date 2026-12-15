'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Props {
  titleStart: string
  titleEnd: string
  caption: string
  stageLabels: [string, string, string]
  imageAlt: string
}

/**
 * Poleđina gela naranča u jednom okviru, bez skrolanja kroz zaslone:
 * tri gumba približavaju fotografiju (cijela vrećica → sastav → nutritivna tablica).
 * Ishodišta zuma izračunata su na fotografiji poleđine (778 × 1600).
 */
const STAGES = [
  { scale: 1, origin: '50% 50%' },
  { scale: 2.1, origin: '42% 46%' },
  { scale: 3.3, origin: '67% 52%' },
] as const

export function BackLabelShowcase({ titleStart, titleEnd, caption, stageLabels, imageAlt }: Props) {
  const [stage, setStage] = useState(0)
  const s = STAGES[stage]

  return (
    <section aria-labelledby="poledina-title" className="frame section" id="poledina">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-[var(--radius)] bg-surface">
          <Image
            src="/images/products-web/gelnaranca-zadnja-xl.webp"
            alt={imageAlt}
            fill
            sizes="(min-width: 768px) 26rem, 90vw"
            className="object-contain transition-transform duration-700 ease-[var(--ease-out-expo)]"
            style={{ transform: `scale(${s.scale})`, transformOrigin: s.origin }}
          />
        </div>
        <div>
          <h2 id="poledina-title" className="t-display text-[length:var(--text-head)]">
            {titleStart} <span className="text-[color:var(--color-honey)]">{titleEnd}</span>
          </h2>
          <p className="mt-5 t-body measure text-[color:var(--color-muted)]">{caption}</p>
          <div role="group" aria-label={titleStart} className="mt-7 flex flex-wrap gap-2">
            {stageLabels.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={stage === i}
                onClick={() => setStage(i)}
                className="min-h-11 rounded-full px-5 font-medium shadow-[inset_0_0_0_1.5px_var(--color-line)] transition-[background-color,color,box-shadow] duration-200 hover:shadow-[inset_0_0_0_1.5px_var(--color-honey)] aria-pressed:bg-[color:var(--color-honey)] aria-pressed:text-[color:var(--color-honey-ink)] aria-pressed:shadow-none"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
