'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/types'
import { useCartStore } from '@/features/cart'
import { formatEur } from '@/lib/prices'
import { CartItem } from './CartItem'

/** Ladica koja se otvori kad se nešto doda; narudžba se šalje sa stranice košarice. */
export function CartPanel() {
  const t = useTranslations('cart')
  const ts = useTranslations('shop')
  const locale = useLocale() as Locale
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore()
  const count = items.reduce((s, i) => s + i.quantity, 0)
  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0) / 100

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="drawer" aria-describedby={undefined}>
          <div className="flex items-center justify-between bg-red py-3 pl-5 pr-3 text-cream">
            <Dialog.Title className="text-[1.9rem]">
              {t('title')} <span className="tabular">({count})</span>
            </Dialog.Title>
            <Dialog.Close className="icon-btn" aria-label={t('close')}>
              <X className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </Dialog.Close>
          </div>
          {items.length === 0 ? (
            <div className="px-5 py-8">
              <p className="t-lead font-semibold">{t('empty')}</p>
              <p className="mt-1.5 text-muted">{t('emptySub')}</p>
              <Link href={`${prefix}/proizvodi`} onClick={closeCart} className="btn mt-6">{t('viewProducts')}</Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 overflow-y-auto px-5">
                {items.map((item) => (
                  <CartItem
                    key={`${item.productId}-${item.variantId}`}
                    item={item}
                    locale={locale}
                    onRemove={() => removeItem(item.productId, item.variantId)}
                    onUpdateQuantity={(qty) => updateQuantity(item.productId, item.variantId, qty)}
                  />
                ))}
              </ul>
              <div className="border-t border-line bg-surface px-5 py-5">
                <p className="tabular flex justify-between gap-5 text-[1.2rem] font-semibold">
                  <span>{ts('total')}</span>
                  <span>{formatEur(subtotal, locale)}</span>
                </p>
                <Link href={`${prefix}/kosarica`} onClick={closeCart} className="btn mt-4 w-full">{ts('openCart')}</Link>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
