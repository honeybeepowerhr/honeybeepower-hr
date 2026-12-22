'use client'

import { useTranslations } from 'next-intl'
import { useCartStore } from '@/features/cart/store'
import type { CartItem } from '@/types'

/** „Dodaj u košaricu” na kartici proizvoda: dodaje jedan komad i otvara ladicu košarice. */
export function AddButton({ item, label }: { item: Omit<CartItem, 'quantity'>; label?: string }) {
  const t = useTranslations('productPage')
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  return (
    <button
      type="button"
      className="btn btn-line btn-sm mt-3 w-full"
      aria-label={`${label ?? t('addToCart')}: ${item.name}`}
      onClick={() => {
        addItem({ ...item, quantity: 1 })
        openCart()
      }}
    >
      {label ?? t('addToCart')}
    </button>
  )
}
