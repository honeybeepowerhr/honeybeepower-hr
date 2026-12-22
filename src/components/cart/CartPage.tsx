'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import type { InquiryChannel, Locale } from '@/types'
import { useCartStore } from '@/features/cart'
import { formatEur } from '@/lib/prices'
import { CartItem } from './CartItem'
import { QuickInquiryModal } from './QuickInquiryModal'

/** Stranica košarice: stavke lijevo, sažetak i slanje narudžbe desno. */
export function CartPage() {
  const t = useTranslations('cart')
  const ts = useTranslations('shop')
  const locale = useLocale() as Locale
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()
  const [channel, setChannel] = useState<InquiryChannel | null>(null)
  const [ready, setReady] = useState(false)

  // Košarica je u pregledniku; do učitavanja se ne tvrdi da je prazna.
  useEffect(() => {
    void Promise.resolve(useCartStore.persist.rehydrate()).then(() => setReady(true))
  }, [])

  const subtotal = formatEur(items.reduce((s, i) => s + i.unitPrice * i.quantity, 0) / 100, locale)

  return (
    <>
      {!ready ? null : items.length === 0 ? (
        <div className="mt-6">
          <p className="t-lead font-semibold">{t('empty')}</p>
          <p className="mt-1.5 text-muted">{t('emptySub')}</p>
          <Link href={`${prefix}/proizvodi`} className="btn mt-6">{t('viewProducts')}</Link>
        </div>
      ) : (
        <div className="mt-4 grid items-start gap-x-14 gap-y-8 lg:grid-cols-[1.6fr_1fr]">
          <ul>
            {items.map((item) => (
              <CartItem
                key={`${item.productId}-${item.variantId}`}
                wide
                item={item}
                locale={locale}
                onRemove={() => removeItem(item.productId, item.variantId)}
                onUpdateQuantity={(qty) => updateQuantity(item.productId, item.variantId, qty)}
              />
            ))}
          </ul>
          <section className="box" aria-labelledby="sazetak">
            <h2 id="sazetak" className="h3 mb-3">{ts('summary')}</h2>
            <dl className="tabular">
              <div className="flex justify-between gap-5 py-2"><dt>{ts('productsRow')}</dt><dd>{subtotal}</dd></div>
              <div className="flex justify-between gap-5 py-2"><dt>{ts('delivery')}</dt><dd className="text-right">{ts('deliveryRow')}</dd></div>
              <div className="mt-2 flex justify-between gap-5 border-t border-[#d9cec5] pt-3.5 text-[1.3rem] font-semibold"><dt>{ts('total')}</dt><dd>{subtotal}</dd></div>
            </dl>
            {items.some((i) => i.unitPrice === 0) && <p className="t-small mt-2">{t('partialSubtotal')}</p>}
            <button type="button" onClick={() => setChannel('whatsapp')} className="btn btn-wa-solid mt-4 w-full">{t('whatsappBtn')}</button>
            <button type="button" onClick={() => setChannel('email')} className="btn btn-wa mt-3 w-full">{t('emailBtn')}</button>
            <p className="t-small mt-3.5 text-muted">{ts('cartNote')}</p>
            <p className="holiday-only t-small mt-3 text-green-text">{t('holidayHint')}</p>
          </section>
        </div>
      )}
      {channel && <QuickInquiryModal open channel={channel} items={items} onClose={() => setChannel(null)} onSuccess={clearCart} />}
    </>
  )
}
