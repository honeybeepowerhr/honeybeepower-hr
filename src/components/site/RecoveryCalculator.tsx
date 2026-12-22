'use client'

import { useId, useMemo, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/types'
import { GEL_APPROVED_CLAIM, GEL_DECLARATIONS, GEL_WARNING, formatNumber } from '@/lib/declarations'
import {
  DEFAULT_WEIGHT_KG,
  GUIDE_WEIGHTS,
  MAX_WEIGHT_KG,
  MIN_WEIGHT_KG,
  clampWeight,
  recoveryPlan,
} from '@/features/recovery/calc'
import { REAL_PRODUCTS } from '@/lib/products-data'
import { officialPriceEur } from '@/lib/prices'
import { useCartStore } from '@/features/cart'
import { webImage } from '@/lib/images'
import { nb, productTitle } from '@/lib/shop'

/**
 * Kalkulator oporavka (varijanta B). Unos: tjelesna težina. Prikaz: ukupni
 * ugljikohidrati (4 g/kg), doze unutar prva 4 sata i udio jednog gela.
 * Bez JavaScripta vidi se tablica smjernica ispod obrasca.
 */
export function RecoveryCalculator() {
  const t = useTranslations('calculator')
  const locale = useLocale() as Locale
  const id = useId()
  const [weight, setWeight] = useState(DEFAULT_WEIGHT_KG)
  const [raw, setRaw] = useState(String(DEFAULT_WEIGHT_KG))
  const [flavourSlug, setFlavourSlug] = useState(GEL_DECLARATIONS[0].slug)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)

  const gel = GEL_DECLARATIONS.find((d) => d.slug === flavourSlug) ?? GEL_DECLARATIONS[0]
  const gelCarbs = gel.perServing!.carbohydrates
  const plan = useMemo(() => recoveryPlan(weight, gelCarbs), [weight, gelCarbs])
  const n = (v: number) => formatNumber(v, locale, 1)

  const inName = (f: string) => (locale === 'de' ? f : f.toLowerCase())

  const onNumber = (value: string) => {
    setRaw(value)
    const parsed = Number(value.replace(',', '.'))
    if (Number.isFinite(parsed) && parsed >= MIN_WEIGHT_KG && parsed <= MAX_WEIGHT_KG) setWeight(Math.round(parsed))
  }

  const addGel = () => {
    const product = REAL_PRODUCTS.find((p) => p.slug === gel.slug)
    if (!product) return
    const variant = product.variants[0]
    const price = officialPriceEur(gel.slug)
    addItem({
      productId: product._id,
      variantId: variant._key,
      name: productTitle(product, locale),
      slug: product.slug,
      imageSrc: webImage(product.mainImage.asset._ref),
      variantLabel: '',
      unitPrice: price !== null ? Math.round(price * 100) : 0,
      quantity: 1,
    })
    setAdded(true)
    openCart()
  }

  return (
    <>
      <div className="mt-8 grid gap-x-12 gap-y-9 rounded-xl bg-surface p-5 md:p-9 lg:grid-cols-[1fr_1.25fr]">
        <form className="space-y-7" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-note`}>
          <div>
            <label htmlFor={`${id}-kg`} className="block font-semibold">{t('weightLabel')}</label>
            <div className="mt-2 flex items-center gap-4">
              <input
                type="range"
                min={MIN_WEIGHT_KG}
                max={MAX_WEIGHT_KG}
                step={1}
                value={weight}
                onChange={(e) => {
                  setWeight(Number(e.target.value))
                  setRaw(e.target.value)
                }}
                className="range flex-1"
                aria-label={t('weightLabel')}
                aria-valuetext={`${weight} kg`}
              />
              <input
                id={`${id}-kg`}
                inputMode="decimal"
                value={raw}
                onChange={(e) => onNumber(e.target.value)}
                onBlur={() => {
                  const v = clampWeight(Number(raw.replace(',', '.')))
                  setWeight(v)
                  setRaw(String(v))
                }}
                aria-describedby={`${id}-range-hint`}
                className="field-input tabular w-20! text-center"
              />
              <span>kg</span>
            </div>
            <p id={`${id}-range-hint`} className="t-small mt-1 text-muted">{nb(t('rangeHint', { min: MIN_WEIGHT_KG, max: MAX_WEIGHT_KG }))}</p>
          </div>

          <div role="radiogroup" aria-labelledby={`${id}-okus`}>
            <p id={`${id}-okus`} className="mb-2 font-semibold">{t('flavourLabel')}</p>
            <div className="flex flex-wrap gap-2.5">
              {GEL_DECLARATIONS.map((d) => (
                <button key={d.slug} type="button" role="radio" aria-checked={d.slug === flavourSlug} onClick={() => setFlavourSlug(d.slug)} className="opt">
                  {d.flavour[locale]}, {n(d.perServing!.carbohydrates)}&nbsp;g
                </button>
              ))}
            </div>
          </div>
        </form>

        <div aria-live="polite">
          <p className="font-[family-name:var(--font-display)] text-[5rem] font-bold leading-none text-red">{plan.totalCarbsG}&nbsp;g</p>
          <p className="mt-2">
            <strong>{t('resultLead')}</strong> {t('resultUnit')}
          </p>
          <h2 className="mt-6 font-[family-name:var(--font-text)] text-[length:var(--text-body)] font-semibold">{t('dosesTitle')}</h2>
          <ol className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {plan.doses.map((d) => (
              <li key={d.hour} className="rounded-lg bg-white p-3.5">
                <span className="tabular block text-xl font-semibold">{n(d.carbsG)}&nbsp;g</span>
                <span className="t-small block text-muted">{d.hour === 0 ? t('doseNow') : t('doseAfter', { hours: d.hour })}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            {nb(t('gelShare', { flavour: inName(gel.flavour[locale]), grams: n(gelCarbs), pct: plan.gelSharePct }))} {nb(t('restFromFood', { rest: n(plan.restCarbsG) }))}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="button" onClick={addGel} className="btn">{t('addGel', { flavour: inName(gel.flavour[locale]) })}</button>
            {added && <span>{t('added')}</span>}
          </div>
        </div>
      </div>

      <div className="mt-9 grid items-start gap-x-15 gap-y-8 lg:grid-cols-2">
        <div id={`${id}-note`} className="space-y-3">
          <p><strong>{t('claimTitle')}</strong> {nb(GEL_APPROVED_CLAIM[locale])}</p>
          <p>{GEL_WARNING[locale]}</p>
          <p className="text-muted">{t('disclaimer')}</p>
        </div>
        <table className="table">
          <caption className="mb-1 text-left font-semibold">{t('tableTitle')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('colWeight')}</th>
              <th scope="col" className="num whitespace-normal!">{t('colTotal')}</th>
              <th scope="col" className="num whitespace-normal!">{t('colDose')}</th>
            </tr>
          </thead>
          <tbody>
            {GUIDE_WEIGHTS.map((w) => (
              <tr key={w}>
                <th scope="row">{w}&nbsp;kg</th>
                <td className="num">{w * 4}&nbsp;g</td>
                <td className="num">{t('tableDose', { grams: n(w) }).replace(/ /g, '\u00a0')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
