'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

/**
 * Animacijski sloj stranice.
 * - ulazak dijelova sekcija ([data-reveal]) jednom, kad uđu na zaslon
 * - trake sastava rastu slijeva, fotografije s događaja ulaze odozdo
 * - fotografije u pločama sporta lagano se pomiču uz skrolanje
 * Sadržaj je vidljiv i bez JavaScripta; sve se preskače uz „smanji pokrete”.
 */
export function SectionMotionImpl() {
  useGSAP(() => {
    const main = document.getElementById('main-content')
    if (!main) return
    const mm = gsap.matchMedia()

    // 0. Filmski uvod (po uzoru na Corn Revolution): uz skrolanje se kamera „približava”
    //    gelu, bočni proizvodi se razmiču, naslov se razvlači i nestaje, sjaj se širi.
    mm.add('all', () => {
      const hero = document.querySelector<HTMLElement>('.hero-cine')
      if (!hero) return
      const q = gsap.utils.selector(hero)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        // uvod se zadrži na zaslonu dok kamera prilazi gelu, zatim odlazi
        scrollTrigger: { trigger: hero, start: 'top top', end: '+=75%', scrub: 0.8, pin: true, anticipatePin: 1 },
      })
      tl.to(q('.hero-cine-main img'), { scale: 1.45, yPercent: -12 }, 0)
        .to(q('.hero-cine-left img'), { xPercent: -70, yPercent: -20, opacity: 0, rotate: -10 }, 0)
        .to(q('.hero-cine-right img'), { xPercent: 70, yPercent: -24, opacity: 0, rotate: 10 }, 0)
        .to(q('.hero-cine-title'), { letterSpacing: '0.12em', yPercent: -40, opacity: 0 }, 0)
        .to(q('.hero-cine-glow'), { scale: 1.6, opacity: 0.4 }, 0)
        .to(q('.hero-cine-foot'), { yPercent: -30, opacity: 0 }, 0)

      // pokazivač pomiče proizvode u dubini (samo uz miš)
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      const layers = [
        { el: q('.hero-cine-main .hero-cine-depth'), d: 18 },
        { el: q('.hero-cine-left .hero-cine-depth'), d: -30 },
        { el: q('.hero-cine-right .hero-cine-depth'), d: -30 },
      ].map(({ el, d }) => ({ d, x: gsap.quickTo(el, 'x', { duration: 1.1, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: 1.1, ease: 'power3' }) }))
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d) })
      }
      hero.addEventListener('pointermove', onMove)
      return () => hero.removeEventListener('pointermove', onMove)
    })

    // Uvod i glavna fotografija proizvoda ulaze čistim CSS-om (bez čekanja na skripte).
    // Ostalo se inicijalizira kad je preglednik slobodan, da ne drži prvo iscrtavanje.
    const run = () => mm.add('all', () => {
      const vh = window.innerHeight
      const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92

      // 1a. Naslovi sekcija (po uzoru na Corn Revolution): slova izranjaju iz zamućenja jedno za drugim,
      //     a kad se skrola natrag iznad naslova, ponovno nestaju.
      gsap.utils
        .toArray<HTMLElement>('.t-head, .t-display', main)
        .filter((el) => !el.matches('[data-hero-title], [data-verb], [data-no-reveal]') && !el.closest('[data-hero-title], [data-panel], header, footer') && below(el))
        .forEach((el) => {
          el.removeAttribute('data-reveal')
          el.setAttribute('data-split', '')
          SplitText.create(el, {
            type: 'words,chars',
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.chars,
                { opacity: 0, yPercent: 60, filter: 'blur(12px)' },
                {
                  opacity: 1,
                  yPercent: 0,
                  filter: 'blur(0px)',
                  duration: 0.9,
                  ease: 'expo.out',
                  stagger: { each: 0.025, from: 'start' },
                  scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
                },
              ),
          })
        })

      // 1a2. Sekcije naslovnice kao filmski kadrovi: ulaze iz dubine, odlaze prema gore i blijede.
      if (document.querySelector('.hero-cine')) {
        gsap.utils.toArray<HTMLElement>(':scope > section:not(.hero-cine)', main).forEach((sec) => {
          gsap.fromTo(
            sec,
            { opacity: 0.15, y: 90, scale: 0.965 },
            { opacity: 1, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 55%', scrub: 0.6 } },
          )
          gsap.fromTo(
            sec,
            { opacity: 1, y: 0 },
            { opacity: 0.2, y: -70, ease: 'none', immediateRender: false, scrollTrigger: { trigger: sec, start: 'bottom 40%', end: 'bottom top', scrub: 0.6 } },
          )
        })
      }

      // 1b. Paralaksa: elementi s [data-parallax] putuju sporije ili brže od skrola
      gsap.utils.toArray<HTMLElement>('[data-parallax]', main).forEach((el) => {
        const speed = parseFloat(el.dataset.parallax ?? '0.2') || 0
        gsap.fromTo(
          el,
          { y: () => -speed * 140 },
          {
            y: () => speed * 140,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true },
          },
        )
      })

      // 1c. Brojke se „natoče” do vrijednosti kad uđu na zaslon (decimalni zarez ostaje)
      gsap.utils.toArray<HTMLElement>('[data-countup]', main).forEach((el) => {
        const original = el.textContent ?? ''
        const re = /\d+(?:[.,]\d+)?/g
        if (!original.match(re)) return
        const render = (p: number) => {
          el.textContent = original.replace(re, (m) => {
            const decimals = (m.split(/[.,]/)[1] ?? '').length
            const sep = m.includes(',') ? ',' : '.'
            return (parseFloat(m.replace(',', '.')) * p).toFixed(decimals).replace('.', sep)
          })
        }
        const state = { p: 1 }
        if (below(el)) {
          state.p = 0
          render(0)
        }
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () =>
            gsap.to(state, { p: 1, duration: 1.6, ease: 'power3.out', onUpdate: () => render(state.p), onComplete: () => { el.textContent = original } }),
        })
      })

      // 1d. Prstenasti grafikon sastava: segmenti se crtaju jedan za drugim
      gsap.utils.toArray<HTMLElement>('[data-donut]', main).forEach((box) => {
        const segs = gsap.utils.toArray<SVGCircleElement>('[data-donut-seg]', box)
        if (!segs.length || !below(box)) return
        segs.forEach((seg) => seg.setAttribute('stroke-dasharray', `0 ${seg.dataset.dash?.split(' ')[1] ?? 400}`))
        ScrollTrigger.create({
          trigger: box,
          start: 'top 82%',
          once: true,
          onEnter: () =>
            segs.forEach((seg, i) =>
              gsap.to(seg, {
                attr: { 'stroke-dasharray': seg.dataset.dash ?? '' },
                duration: 1.3,
                delay: i * 0.18,
                ease: 'power3.out',
              }),
            ),
        })
      })

      // 2. Ulazak dijelova sekcija, samo za ono što je ispod prvog zaslona.
      //    Uz označene elemente ([data-reveal]) ulaze i naslovi, odlomci, retci i slike sekcija.
      const skip = '[data-split], [data-split] *, [data-reveal] *, [data-panel] *, [data-hero-title] *, #poledina *, details *, header *, [data-no-reveal], [data-no-reveal] *'
      const auto = gsap.utils
        .toArray<HTMLElement>('section h2, section h3, section > div > p, section li, section figure, section tr, article h2, article p', main)
        .filter((el) => !el.matches(skip) && !el.closest('[data-reveal]'))
      const strip = gsap.utils.toArray<HTMLElement>('#kontakt-podnozje > a > span')
      const reveal = [...gsap.utils.toArray<HTMLElement>('[data-reveal]', main), ...auto, ...strip].filter(below)
      gsap.set(reveal, { y: 28, opacity: 0 })
      ScrollTrigger.batch(reveal, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.08, overwrite: true }),
      })

      // 3. Trake sastava rastu slijeva
      gsap.utils.toArray<HTMLElement>('[data-bar-segment]', main).forEach((seg, i) => {
        gsap.from(seg, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          ease: 'expo.out',
          delay: (i % 4) * 0.12,
          scrollTrigger: { trigger: seg, start: 'top 90%', once: true },
        })
      })

      // 4. Fotografije s događaja ulaze odozdo, jedna po jedna
      gsap.utils.toArray<HTMLElement>('[data-print]', main).forEach((el, i) => {
        gsap.from(el, {
          y: 56,
          opacity: 0,
          scale: 0.96,
          duration: 0.9,
          delay: (i % 3) * 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // 5. Slika u pokretu: ploče sporta
      gsap.utils.toArray<HTMLElement>('[data-panel]', main).forEach((panel) => {
        const img = panel.querySelector('[data-panel-image]')
        if (!img) return
        gsap.fromTo(img, { scale: 1.14, yPercent: -4 }, {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
        const verb = panel.querySelector('[data-verb]')
        if (verb) gsap.from(verb, { yPercent: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: panel, start: 'top 60%', once: true } })
      })

      // 6. Sličice u izjavi o sastavu
      const thumbs = gsap.utils.toArray<HTMLElement>('[data-thumb]', main)
      if (thumbs.length) {
        gsap.from(thumbs, {
          scale: 0,
          duration: 0.7,
          ease: 'back.out(1.8)',
          stagger: 0.12,
          scrollTrigger: { trigger: thumbs[0], start: 'top 85%', once: true },
        })
      }
    })

    const idle = (
      window.requestIdleCallback
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 1200 })
        : (cb: () => void) => window.setTimeout(cb, 300)
    )(run)

    // Fontovi i slike mijenjaju visine, pa se pozicije preračunaju kad se učitaju.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => {})
    return () => {
      window.removeEventListener('load', refresh)
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number)
      else window.clearTimeout(idle as number)
      mm.revert()
    }
  })

  return null
}
