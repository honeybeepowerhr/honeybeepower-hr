'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { CartItem as CartItemType, Locale } from '@/types'
import { formatEur } from '@/lib/prices'

interface CartItemProps {
  item: CartItemType
  locale: Locale
  onRemove: () => void
  onUpdateQuantity: (qty: number) => void
  /** širi raspored na stranici košarice */
  wide?: boolean
}

export function CartItem({ item, locale, onRemove, onUpdateQuantity, wide = false }: CartItemProps) {
  const t = useTranslations('cart')
  const name = item.name.replace(/^Honey Bee Power\s+/, '')
  const total = item.unitPrice > 0 ? formatEur((item.unitPrice * item.quantity) / 100, locale) : t('priceOnEnquiry')

  return (
    <li className={`grid grid-cols-[4.75rem_1fr] gap-x-3.5 border-b border-line py-4 ${wide ? 'sm:grid-cols-[6rem_1fr_auto_5.75rem] sm:items-center sm:gap-x-5' : ''}`}>
      <div className={`tile grid aspect-square place-items-center self-start ${wide ? 'sm:self-center' : ''}`}>
        {item.imageSrc && <Image src={item.imageSrc} alt="" fill sizes="96px" className={item.imageSrc.includes('/bundles/') ? 'object-cover' : 'object-contain p-[9%]'} />}
      </div>
      <div className="min-w-0">
        <p className="font-semibold leading-snug">{name}</p>
        {item.variantLabel && <p className="t-small text-muted">{item.variantLabel}</p>}
        {item.details && item.details.length > 0 && (
          <ul className="t-small mt-1 text-muted">
            {item.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        {item.unitPrice > 0 && <p className="tabular mt-0.5">{formatEur(item.unitPrice / 100, locale)}</p>}
        <button type="button" onClick={onRemove} className="link t-small min-h-9 text-muted" aria-label={`${t('remove')}: ${name}`}>
          {t('remove')}
        </button>
      </div>
      <div className={`col-start-2 mt-1 flex items-center justify-between gap-3 ${wide ? 'sm:contents' : ''}`}>
        <span className="qty qty-sm" role="group" aria-label={t('quantityFor', { name })}>
          <button type="button" onClick={() => onUpdateQuantity(item.quantity - 1)} disabled={item.quantity <= 1} aria-label={t('decrease', { name })}>−</button>
          <output aria-live="polite">{item.quantity}</output>
          <button type="button" onClick={() => onUpdateQuantity(item.quantity + 1)} aria-label={t('increase', { name })}>+</button>
        </span>
        <b className="tabular text-right">{total}</b>
      </div>
    </li>
  )
}
