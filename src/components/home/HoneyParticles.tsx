'use client'

import { useEffect, useRef } from 'react'

/**
 * Zlatne čestice meda koje polako lebde prema gore, s mekim sjajem.
 * Lagan 2D canvas: crta se samo dok je uvod vidljiv, a uz „smanji pokrete” ostaje mirna slika.
 */
export default function HoneyParticles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; tw: number; hue: number }
    let ps: P[] = []

    const spawn = (anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: 0.6 + Math.random() * Math.random() * 3.2,
      vy: 0.12 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.15,
      a: 0.25 + Math.random() * 0.75,
      tw: Math.random() * Math.PI * 2,
      hue: 34 + Math.random() * 14,
    })

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(110, (w * h) / 14000))
      ps = Array.from({ length: n }, () => spawn(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of ps) {
        p.tw += 0.02
        const glow = p.a * (0.65 + 0.35 * Math.sin(p.tw))
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6)
        g.addColorStop(0, `hsla(${p.hue}, 100%, 62%, ${glow})`)
        g.addColorStop(0.25, `hsla(${p.hue}, 100%, 55%, ${glow * 0.35})`)
        g.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    const tick = () => {
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        p.y -= p.vy
        p.x += p.vx + Math.sin(p.tw * 0.5) * 0.08
        if (p.y < -20) ps[i] = spawn(false)
      }
      draw()
      if (visible) raf = requestAnimationFrame(tick)
    }

    resize()
    draw()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(tick)
    })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
