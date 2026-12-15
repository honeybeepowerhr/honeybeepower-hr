'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

export type CarouselItem = { href: string; image: string; kind: string; flavour: string; size: string; price: string }

/**
 * Vrteći krug svih pojedinačnih proizvoda: proizvodi kruže oko središta, onaj sprijeda je najveći.
 * Vrti se sam, staje dok je pokazivač iznad njega, može se povući mišem ili prstom,
 * a strelice i tipkovnica (Tab) dovode sljedeći proizvod naprijed. Svaki proizvod je poveznica.
 */
export default function ProductCarousel({ items, labels }: { items: CarouselItem[]; labels: { prev: string; next: string; hint: string } }) {
  const stage = useRef<HTMLDivElement>(null)
  const nodes = useRef<Array<HTMLLIElement | null>>([])
  const angle = useRef(0)
  const target = useRef<number | null>(null)
  // nakon strelice, povlačenja ili fokusa krug stoji na odabranom proizvodu 5 s
  const pauseUntil = useRef(0)
  const [front, setFront] = useState(0)
  const n = items.length
  const step = (Math.PI * 2) / n

  useEffect(() => {
    const el = stage.current
    if (!el) return
    let raf = 0
    let hover = false
    let drag: { x: number; a: number; moved: boolean } | null = null
    let visible = true
    let lastFront = -1

    const layout = () => {
      const w = el.clientWidth
      const rx = Math.min(w * 0.5, 720)
      const rz = rx * 0.35
      for (let i = 0; i < n; i++) {
        const li = nodes.current[i]
        if (!li) continue
        const t = i * step + angle.current
        const depth = (Math.cos(t) + 1) / 2 // 1 sprijeda, 0 straga
        const x = Math.sin(t) * rx
        const y = (1 - depth) * -70
        const s = 0.4 + depth * 0.6
        li.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${(depth * rz).toFixed(1)}px) scale(${s.toFixed(3)})`
        li.style.zIndex = String(Math.round(depth * 100))
        li.style.opacity = (0.25 + depth * 0.75).toFixed(3)
        li.style.filter = depth > 0.92 ? 'none' : `blur(${((1 - depth) * 3).toFixed(2)}px) brightness(${(0.55 + depth * 0.45).toFixed(2)})`
      }
      const f = ((Math.round(-angle.current / step) % n) + n) % n
      if (f !== lastFront) {
        lastFront = f
        setFront(f)
      }
    }

    const tick = () => {
      if (target.current !== null) {
        const d = target.current - angle.current
        angle.current += d * 0.07
        if (Math.abs(d) < 0.001) {
          angle.current = target.current
          target.current = null
        }
      } else if (!hover && !drag && performance.now() > pauseUntil.current) {
        angle.current -= 0.0005
      }
      layout()
      if (visible) raf = requestAnimationFrame(tick)
    }

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, a: angle.current, moved: false }
      target.current = null
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      if (Math.abs(dx) > 6) drag.moved = true
      angle.current = drag.a + dx * 0.006
    }
    const up = () => {
      if (!drag) return
      const wasDrag = drag.moved
      drag = null
      if (wasDrag) {
        target.current = Math.round(angle.current / step) * step
        pauseUntil.current = performance.now() + 5000
        // povlačenje ne smije otvoriti proizvod
        const block = (ev: MouseEvent) => {
          ev.preventDefault()
          ev.stopPropagation()
        }
        el.addEventListener('click', block, { capture: true, once: true })
        window.setTimeout(() => el.removeEventListener('click', block, { capture: true }), 50)
      }
    }
    const enter = () => (hover = true)
    const leave = () => {
      hover = false
      up()
    }

    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', up)
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    layout()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
    }
  }, [n, step])

  const goTo = (i: number) => {
    // najkraći put do proizvoda i
    const base = -i * step
    const k = Math.round((angle.current - base) / (Math.PI * 2))
    target.current = base + k * Math.PI * 2
    pauseUntil.current = performance.now() + 5000
  }
  const by = (d: number) => goTo((front + d + n) % n)
  const cur = items[front]

  return (
    <div className="ring-wrap">
      <div ref={stage} className="ring-stage" aria-roledescription="carousel">
        <div className="ring-floor" aria-hidden="true" />
        <ul className="ring-list">
          {items.map((it, i) => (
            <li key={it.href} ref={(el) => { nodes.current[i] = el }} className="ring-item">
              <Link href={it.href} draggable={false} onFocus={() => goTo(i)} className="ring-link" aria-label={`${it.kind}: ${it.flavour}, ${it.size}, ${it.price}`}>
                <Image src={it.image} alt="" width={420} height={620} sizes="(min-width: 1024px) 260px, 40vw" draggable={false} className="ring-img" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="ring-caption" aria-live="polite">
        <button type="button" className="ring-arrow" onClick={() => by(-1)} aria-label={labels.prev}>←</button>
        <Link href={cur.href} className="ring-info">
          <span className="t-small text-[color:var(--color-honey-text)]">{cur.kind}</span>
          <span className="ring-name">{cur.flavour}</span>
          <span className="t-small text-[color:var(--color-muted)]">
            {cur.size} · <strong className="text-[color:var(--color-ink)]">{cur.price}</strong>
          </span>
        </Link>
        <button type="button" className="ring-arrow" onClick={() => by(1)} aria-label={labels.next}>→</button>
      </div>
      <p className="t-small mt-3 text-center text-[color:var(--color-muted)]">{labels.hint}</p>
    </div>
  )
}
