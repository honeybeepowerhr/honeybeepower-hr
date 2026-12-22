'use client'

import { useEffect, useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ProductCard, type CardData } from '@/components/shop/ProductCard'

export interface CatalogueItem {
  kind: 'gel' | 'isotonic' | 'whey'
  sports: string[]
  card: CardData
}

interface Props {
  items: CatalogueItem[]
  kinds: Array<{ id: CatalogueItem['kind']; label: string }>
  sports: Array<{ slug: string; label: string }>
}

/**
 * Mreža proizvoda s filtrom po vrsti i sportu sa strane. Odabir se čuva u adresi
 * (?vrsta=gel,whey&sport=trcanje). Bez JavaScripta prikazuju se svi proizvodi.
 */
export function CatalogueList({ items, kinds, sports }: Props) {
  const t = useTranslations('productPage')
  const ts = useTranslations('shop')
  const [kind, setKind] = useState<string[]>([])
  const [sport, setSport] = useState<string[]>([])
  const [sort, setSort] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const read = (key: string, allowed: string[]) => (q.get(key) ?? '').split(',').filter((x) => allowed.includes(x))
    setKind(read('vrsta', kinds.map((k) => k.id)))
    setSport(read('sport', sports.map((s) => s.slug)))
    setReady(true)
  }, [kinds, sports])

  useEffect(() => {
    if (!ready) return
    const q = new URLSearchParams(window.location.search)
    for (const [key, value] of [['vrsta', kind], ['sport', sport]] as const) {
      if (value.length) q.set(key, value.join(','))
      else q.delete(key)
    }
    const qs = q.toString().replace(/%2C/g, ',')
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`)
  }, [kind, sport, ready])

  const visible = useMemo(() => {
    const list = items.filter((i) => (!kind.length || kind.includes(i.kind)) && (!sport.length || i.sports.some((s) => sport.includes(s))))
    if (sort) list.sort((a, b) => (a.card.cart.unitPrice - b.card.cart.unitPrice) * (sort === 'low' ? 1 : -1))
    return list
  }, [items, kind, sport, sort])

  const toggle = (set: typeof setKind, id: string) => set((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]))

  const group = (legend: string, options: Array<{ id: string; label: string }>, value: string[], set: typeof setKind) => (
    <fieldset>
      <legend className="mb-1.5 font-semibold">{legend}</legend>
      {options.map((o) => (
        <label key={o.id} className="check">
          <input type="checkbox" checked={value.includes(o.id)} onChange={() => toggle(set, o.id)} />
          {o.label}
        </label>
      ))}
    </fieldset>
  )
  const filters = (
    <div className="grid grid-cols-2 gap-6 lg:grid-cols-1">
      {group(t('filterKind'), kinds, kind, setKind)}
      {group(t('filterSport'), sports.map((s) => ({ id: s.slug, label: s.label })), sport, setSport)}
    </div>
  )

  return (
    <div className="mt-7 grid gap-x-11 gap-y-6 lg:grid-cols-[13rem_1fr]">
      <details className="panel px-4 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer items-center font-semibold">{ts('filters')}{kind.length + sport.length > 0 ? ` (${kind.length + sport.length})` : ''}</summary>
        <div className="pb-4 pt-1">{filters}</div>
      </details>
      <div className="hidden lg:block">{filters}</div>

      <div>
        <div className="mb-4 flex items-center justify-between gap-4 text-muted">
          <p aria-live="polite">{t('count', { count: visible.length })}</p>
          <label className="flex items-center gap-1.5">
            <span className="max-sm:sr-only">{ts('sort')}:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-11 max-w-48 rounded-lg bg-transparent text-ink">
              <option value="">{ts('sortDefault')}</option>
              <option value="low">{ts('sortLow')}</option>
              <option value="high">{ts('sortHigh')}</option>
            </select>
          </label>
        </div>
        {visible.length === 0 ? (
          <div className="py-12">
            <p className="t-lead">{t('empty')}</p>
            <button type="button" className="btn btn-line mt-5" onClick={() => { setKind([]); setSport([]) }}>
              {t('reset')}
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
            {visible.map((i, n) => (
              <li key={i.card.slug}><ProductCard card={i.card} green={n % 2 === 1} /></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
