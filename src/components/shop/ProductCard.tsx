import Link from 'next/link'
import Image from 'next/image'
import type { CartItem, Locale, ProductSummary } from '@/types'
import { formatEur, sellingPriceEur } from '@/lib/prices'
import { imageOf, productTitle } from '@/lib/shop'
import { AddButton } from './AddButton'

export interface CardData {
  slug: string
  href: string
  title: string
  price: string
  image: string
  ratio: number
  cart: Omit<CartItem, 'quantity'>
}

/** Podaci kartice (obični objekt, pa ga mogu koristiti i klijentske komponente). */
export function cardData(product: ProductSummary, locale: Locale): CardData {
  const { src, ratio } = imageOf(product)
  const price = sellingPriceEur(product.slug) ?? 0
  const title = productTitle(product, locale)
  return {
    slug: product.slug,
    href: `${locale === 'hr' ? '' : `/${locale}`}/proizvodi/${product.slug}`,
    title,
    price: formatEur(price, locale),
    image: src,
    ratio,
    cart: {
      productId: product._id,
      variantId: product.variants[0]._key,
      name: title,
      slug: product.slug,
      imageSrc: src,
      variantLabel: '',
      unitPrice: Math.round(price * 100),
    },
  }
}

export function ProductCard({ card, green = false }: { card: CardData; green?: boolean }) {
  return (
    <article className="pcard">
      <Link href={card.href} className="flex flex-1 flex-col">
        <span className={`tile ${green ? 'tile-g' : ''}`}>
          <Image src={card.image} alt="" width={Math.round(700 * card.ratio)} height={700} quality={90} sizes="(min-width: 1024px) 170px, 40vw" />
        </span>
        <span className="pname font-semibold leading-snug">{card.title}</span>
        <span className="tabular mt-1">{card.price}</span>
      </Link>
      <AddButton item={card.cart} />
    </article>
  )
}
