'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/types'
import { useCartStore } from '@/features/cart/store'
import { GEL_CAFFEINE_SOURCE, GEL_WARNING } from '@/lib/declarations'
import { formatEur } from '@/lib/prices'
import {
  FLAVOURS,
  KIND_LABEL,
  KIND_UNIT,
  cjenikSumEur,
  defaultSelection,
  cardLines,
  detailLines,
  flavourName,
  getBundle,
  getOption,
  hasKind,
  isSelectionComplete,
  selectedCount,
  slotFlavours,
  variantId,
  type BundleOption,
  type FlavourKind,
  type Selection,
} from '@/lib/bundles-data'
import { nb } from '@/lib/shop'
import { BundleScene, twoKiloBadge } from '@/components/shop/BundleScene'

/**
 * Odabir okusa i dodavanje paketa u upit. Gel i izotonik mogu biti sortirani (više okusa),
 * zbroj mora odgovarati broju komada u paketu; ostalo je jedan odabir.
 */
export default function BundleConfigurator({ slug, fir }: { slug: string; fir?: React.ReactNode }) {
  const bundle = getBundle(slug)!
  const t = useTranslations('bundles')
  const tp = useTranslations('productPage')
  const ts = useTranslations('shop')
  const locale = useLocale() as Locale
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const [optionId, setOptionId] = useState(bundle.options[0].id)
  const option = getOption(bundle, optionId)
  const [selection, setSelection] = useState<Selection>(() => defaultSelection(bundle.options[0]))
  const [packs, setPacks] = useState(1)
  const [gift, setGift] = useState(0)
  const [added, setAdded] = useState(false)

  const complete = isSelectionComplete(option, selection)
  const price = option.priceEur
  const separately = cjenikSumEur(option)
  const saving = Math.round((separately - price) * 100) / 100

  const switchOption = (next: BundleOption) => {
    const fresh = defaultSelection(next)
    // odabir se zadržava za vrste koje su i u novoj izvedbi s istim brojem komada
    for (const slot of next.slots) {
      const old = option.slots.find((s) => s.kind === slot.kind)
      if (old && old.count === slot.count && slot.kind !== 'shaker' && selection[slot.kind]) {
        fresh[slot.kind] = selection[slot.kind]
      }
    }
    setOptionId(next.id)
    setSelection(fresh)
    setGift(0)
    setAdded(false)
  }

  const setKind = (kind: FlavourKind, next: Record<string, number>) => {
    setSelection((s) => ({ ...s, [kind]: next }))
    setAdded(false)
  }

  const step = (kind: FlavourKind, id: string, delta: number, count: number) => {
    const unit = KIND_UNIT[kind]
    const cur = selection[kind] ?? {}
    const total = selectedCount(selection, kind)
    const n = cur[id] ?? 0
    if (delta > 0 && total + unit > count) return
    if (delta < 0 && n - unit < 0) return
    setKind(kind, { ...cur, [id]: n + delta * unit })
  }

  const add = () => {
    if (!complete) return
    addItem({
      productId: `bundle-${bundle.slug}`,
      variantId: variantId(option, selection, gift),
      name: bundle.name[locale],
      slug: bundle.slug,
      imageSrc: bundle.cover,
      variantLabel: option.label?.[locale] ?? '',
      details: detailLines(option, selection, locale, gift),
      unitPrice: Math.round(option.priceEur * 100),
      quantity: packs,
    })
    setAdded(true)
    openCart()
  }

  const size = twoKiloBadge(option)
  const stepper = (value: number, name: string | null, onMinus: () => void, onPlus: () => void, minusOff: boolean, plusOff: boolean, small = true) => (
    <span className={`qty ${small ? 'qty-sm' : ''}`} role="group" aria-label={name ?? t('packQty')}>
      <button type="button" onClick={onMinus} disabled={minusOff} aria-label={name ? t('decrease', { name }) : tp('decrease')}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={onPlus} disabled={plusOff} aria-label={name ? t('increase', { name }) : tp('increase')}>+</button>
    </span>
  )

  return (
    <div className="snow grid items-start gap-x-15 gap-y-7 lg:grid-cols-2">
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
        <div className="tile grid min-h-72 place-items-center py-10 sm:min-h-[27rem]">
          {fir}
          {size && <span className="badge badge-size">{size}</span>}
          <BundleScene option={option} selection={selection} priority />
        </div>
        {size && <p className="t-small mt-2.5 text-muted">{ts('whey2Photo')}</p>}
      </div>

      <div>
        <h1 className="text-[length:clamp(2.6rem,2.2rem+1.4vw,3.25rem)] leading-none">{bundle.name[locale]}</h1>
        <p className="tabular mt-3 flex flex-wrap items-baseline gap-x-3">
          <span className="text-[2rem] font-semibold text-red">{formatEur(price, locale)}</span>
          {saving > 0 && <span className="text-muted">{t('separately', { price: formatEur(separately, locale) })}</span>}
        </p>
        <ul className="mt-3 list-disc pl-5">
          {cardLines(bundle, locale).map((line) => (
            <li key={line}>{nb(line)}</li>
          ))}
        </ul>

        {bundle.options.length > 1 && (
          <fieldset className="mt-6">
            <legend className="field-label">{t('optionTitle')}</legend>
            <div role="radiogroup" aria-label={t('optionTitle')} className="flex flex-wrap gap-2.5">
              {bundle.options.map((o) => (
                <button key={o.id} type="button" role="radio" aria-checked={o.id === optionId} onClick={() => switchOption(o)} className="opt">
                  {o.label?.[locale]} · {formatEur(o.priceEur, locale)}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="rows mt-5 border-t border-line">
          {option.slots.map((slot) => {
            if (slot.kind === 'shaker') return null
            const label = nb(KIND_LABEL[slot.kind][locale])
            const kind = slot.kind as FlavourKind
            const flavours = slotFlavours(option, kind)
            const unit = KIND_UNIT[kind]
            const boxed = unit > 1
            const total = selectedCount(selection, kind)
            const left = slot.count - total
            // jedan komad ili jedna kutija: bira se samo okus
            const single = slot.count === unit
            return (
              <section key={slot.kind} aria-labelledby={`slot-${slot.kind}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h2 id={`slot-${slot.kind}`} className="font-[family-name:var(--font-text)] text-[length:var(--text-body)] font-semibold leading-normal">
                    {label}
                    {slot.count > 1 && ` × ${slot.count}`}
                  </h2>
                  {!single && (
                    <p className={`t-small tabular ${left === 0 ? 'text-green-text' : 'font-semibold text-alert'}`} aria-live="polite">
                      {left === 0 ? t('complete') : boxed ? t('remainingBoxes', { count: left / unit }) : t('remaining', { count: left })}
                    </p>
                  )}
                </div>
                {boxed && !single && <p className="t-small text-muted">{t('boxNote')}</p>}

                {single ? (
                  <div role="radiogroup" aria-labelledby={`slot-${slot.kind}`} className="mt-2.5 flex flex-wrap gap-2.5">
                    {flavours.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        role="radio"
                        aria-checked={(selection[kind]?.[f.id] ?? 0) === unit}
                        onClick={() => setKind(kind, Object.fromEntries(FLAVOURS[kind].map((x) => [x.id, x.id === f.id ? unit : 0])))}
                        className="opt"
                      >
                        {flavourName(kind, f.id, locale)}
                      </button>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-2 space-y-2">
                    {flavours.map((f) => {
                      const count = selection[kind]?.[f.id] ?? 0
                      const name = flavourName(kind, f.id, locale)
                      return (
                        <li key={f.id} className="flex items-center justify-between gap-3">
                          <span>
                            {name}
                            {boxed && <span className="t-small tabular ml-2 text-muted">{t('gelsCount', { count })}</span>}
                          </span>
                          {stepper(count / unit, name, () => step(kind, f.id, -1, slot.count), () => step(kind, f.id, 1, slot.count), count <= 0, total + unit > slot.count)}
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>
            )
          })}

          {option.gifts && option.gifts.length > 0 && (
            <section aria-labelledby="slot-gift">
              <h2 id="slot-gift" className="font-[family-name:var(--font-text)] text-[length:var(--text-body)] font-semibold leading-normal text-green-text">
                {t('gift')}
                {option.gifts.length === 1 && `: ${option.gifts[0][locale]}`}
              </h2>
              {option.gifts.length > 1 && (
                <div role="radiogroup" aria-labelledby="slot-gift" className="mt-2.5 flex flex-wrap gap-2.5">
                  {option.gifts.map((g, i) => (
                    <button
                      key={g.hr}
                      type="button"
                      role="radio"
                      aria-checked={gift === i}
                      onClick={() => {
                        setGift(i)
                        setAdded(false)
                      }}
                      className="opt"
                    >
                      {g[locale].charAt(0).toUpperCase() + g[locale].slice(1)}
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {stepper(packs, null, () => setPacks((n) => Math.max(1, n - 1)), () => setPacks((n) => Math.min(99, n + 1)), packs <= 1, packs >= 99, false)}
          <button type="button" onClick={add} disabled={!complete} className="btn flex-1">
            {t('addToCart')}
          </button>
        </div>
        <p className="t-small mt-2 min-h-6" aria-live="polite">
          {added ? t('added') : !complete ? t('incomplete') : packs > 1 ? `${packs} × ${formatEur(price, locale)} = ${formatEur(price * packs, locale)}` : ''}
        </p>
        <div className="t-small mt-2 space-y-2 text-muted">
          <p>{tp('orderNote')}</p>
          {(hasKind(option, 'whey') || hasKind(option, 'whey2')) && <p>{t('wheyNote')}</p>}
          {hasKind(option, 'gel') && <p>{nb(GEL_CAFFEINE_SOURCE[locale])} {GEL_WARNING[locale]}</p>}
        </div>
      </div>
    </div>
  )
}
