'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createPortal } from 'react-dom'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/types'
import { useCartStore } from '@/features/cart/store'
import { buildWhatsAppUrl } from '@/features/inquiry/whatsapp'
import { trackWhatsAppClick } from '@/lib/analytics/gtm'
import { formatEur } from '@/lib/prices'
import type { SizeOption } from '@/lib/shop'

interface OptionLink {
  label: string
  href: string
  active: boolean
}

interface Props {
  productId: string
  slug: string
  /** prvo pakiranje u popisu ne mora biti zadano; `initial` je ključ pakiranja ove stranice */
  sizes: SizeOption[]
  initial: string
  flavours: OptionLink[]
  /** pakiranja s vlastitom stranicom (gel: 1 komad, 10 komada) */
  packs: OptionLink[]
  back: { src: string; zoom: string; ratio: number } | null
  description: string
  fir?: React.ReactNode
}

/** Opis iz podataka spominje osnovno pakiranje („Posuda od 700 g; …”); uz drugo pakiranje taj se dio izostavlja. */
const withoutPack = (text: string) => text.replace(/\. [^.;]*(?:500|700)[^.;]*; (\S)/, (_, c: string) => `. ${c.toUpperCase()}`)

/** Galerija lijevo, odabir i kupnja desno. */
export function ProductMain({ productId, slug, sizes, initial, flavours, packs, back, description, fir }: Props) {
  const t = useTranslations('productPage')
  const ts = useTranslations('shop')
  const locale = useLocale() as Locale
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const [sizeKey, setSizeKey] = useState(initial)
  const [qty, setQty] = useState(1)
  const [view, setView] = useState<'front' | 'back'>('front')
  const [zoom, setZoom] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const closer = useRef<HTMLButtonElement>(null)

  const size = sizes.find((s) => s.key === sizeKey) ?? sizes[0]
  const twoKilo = size.key === 'v-2kg'

  useEffect(() => {
    if (!zoom) return
    document.body.style.overflow = 'hidden'
    closer.current?.focus()
    const back = opener.current
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(false)
      if (e.key === 'Tab') e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      back?.focus()
    }
  }, [zoom])

  const add = () => {
    addItem({
      productId,
      variantId: size.key,
      name: size.title,
      slug,
      imageSrc: size.image,
      variantLabel: '',
      unitPrice: Math.round(size.priceEur * 100),
      quantity: qty,
    })
    openCart()
  }

  const links = (id: string, label: string, options: OptionLink[]) =>
    options.length > 1 && (
      <div className="mb-5" role="group" aria-labelledby={id}>
        <p id={id} className="field-label">{label}</p>
        <div className="flex flex-wrap gap-2.5">
          {options.map((o) => (
            <Link key={o.href} href={o.href} scroll={false} className="opt" aria-current={o.active ? 'true' : undefined}>
              {o.label}
            </Link>
          ))}
        </div>
      </div>
    )

  return (
    <div className="grid items-start gap-x-15 gap-y-6 lg:grid-cols-2">
      <div>
        <div className="tile grid h-[22.5rem] place-items-center lg:h-[35rem]">
          {view === 'front' || !back ? (
            <>
              {fir}
              {twoKilo && <span className="badge badge-size">{size.label}</span>}
              <Image
                key={size.image}
                src={size.image}
                alt={t('frontAlt', { name: size.title })}
                width={Math.round(1200 * size.ratio)}
                height={1200}
                priority
                quality={90}
                sizes="(min-width: 1024px) 400px, 70vw"
                className="h-[87.5%] w-auto max-w-[80%] object-contain"
              />
            </>
          ) : (
            <button ref={opener} type="button" onClick={() => setZoom(true)} aria-label={t('zoomOpen')} className="grid h-full w-full cursor-zoom-in grid-rows-[100%] place-items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={back.src} alt={t('backAlt', { name: size.title })} width={Math.round(1000 * back.ratio)} height={1000} className="h-[94%] w-auto" />
            </button>
          )}
        </div>
        {twoKilo && view === 'front' && <p className="t-small mt-2.5 text-muted">{ts('whey2Photo')}</p>}
        {back && (
          <div className="mt-3 flex gap-3">
            <button type="button" className="tile thumb" aria-pressed={view === 'front'} aria-label={t('frontAlt', { name: size.title })} onClick={() => setView('front')}>
              <Image src={size.image} alt="" width={Math.round(200 * size.ratio)} height={200} sizes="80px" className="h-[84%] w-auto" />
            </button>
            <button type="button" className="tile thumb" aria-pressed={view === 'back'} aria-label={t('backAlt', { name: size.title })} onClick={() => setView('back')}>
              <Image src={back.src} alt="" width={200} height={Math.round(200 / back.ratio)} sizes="96px" className="h-full w-full object-cover" />
            </button>
          </div>
        )}
      </div>

      <div>
        <h1 className="text-[length:clamp(2.6rem,2.2rem+1.4vw,3.25rem)] leading-none">{size.title}</h1>
        <p className="tabular mt-3.5 text-[2rem] font-semibold leading-tight text-red" aria-live="polite">{formatEur(size.priceEur, locale)}</p>
        <p className="t-small tabular text-muted">{formatEur(size.perKg, locale)} / kg</p>
        <p className="mb-6 mt-4">{size.key === initial ? description : withoutPack(description)}</p>

        {links('okus', t('flavour'), flavours)}
        {links('pakiranje', t('pack'), packs)}
        {sizes.length > 1 && (
          <div className="mb-5" role="radiogroup" aria-labelledby="pakiranje">
            <p id="pakiranje" className="field-label">{t('pack')}</p>
            <div className="flex flex-wrap gap-2.5">
              {sizes.map((s) => (
                <button key={s.key} type="button" role="radio" aria-checked={s.key === size.key} className="opt" onClick={() => { setSizeKey(s.key); setView('front') }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <span className="qty" role="group" aria-label={t('quantity')}>
            <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} disabled={qty <= 1} aria-label={t('decrease')}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((n) => Math.min(99, n + 1))} disabled={qty >= 99} aria-label={t('increase')}>+</button>
          </span>
          <button type="button" onClick={add} className="btn flex-1 px-4">{t('addToCart')}</button>
        </div>
        <a
          href={buildWhatsAppUrl(ts('askMessage', { name: size.title }))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('product')}
          className="btn btn-wa mt-3 w-full"
        >
          {ts('askWhatsapp')}
        </a>

        <dl className="mt-6 border-t border-line pt-4">
          {(['delivery', 'payment', 'maker'] as const).map((k) => (
            <div key={k} className="flex justify-between gap-5 py-1.5">
              <dt className="font-semibold">{ts(k)}</dt>
              <dd className="text-right text-muted">{ts(`${k}Val`)}</dd>
            </div>
          ))}
        </dl>
      </div>

      {zoom && back &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={t('backAlt', { name: size.title })} className="lightbox" onClick={() => setZoom(false)}>
            <button ref={closer} type="button" onClick={() => setZoom(false)} className="btn btn-sm lightbox-close">{t('zoomClose')}</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={back.zoom} alt={t('backAlt', { name: size.title })} className="h-auto w-[min(1000px,100%)] cursor-default rounded-lg bg-white" onClick={(e) => e.stopPropagation()} />
          </div>,
          document.body,
        )}
    </div>
  )
}
