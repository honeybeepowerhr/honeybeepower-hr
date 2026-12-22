import type { Locale, ProductSummary } from '@/types'
import { getDeclaration, isGelPack } from '@/lib/declarations'
import { CJENIK_ITEMS } from '@/lib/cjenik-data'
import { sellingPriceEur, officialPriceFor } from '@/lib/prices'
import { KIND_LABEL, kindForCategory } from '@/lib/product-content'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { webImage } from '@/lib/images'
import { FLAVOURS, flavourName } from '@/lib/bundles-data'

/** Naziv okusa unutar rečenice (njemački imenice piše velikim slovom). */
const inName = (flavour: string, locale: Locale) => (locale === 'de' ? flavour : flavour.toLowerCase())

const PIECES: Record<Locale, string> = { hr: '10 komada', en: '10 pieces', de: '10 Stück', sl: '10 kosov', pl: '10 sztuk' }

/** Naziv kako ga vidi kupac: „Energetski gel naranča, 40 g”. */
export function productTitle(product: ProductSummary, locale: Locale): string {
  const kind = kindForCategory(product.category)
  const d = getDeclaration(product.slug)
  const size = isGelPack(product.slug) ? PIECES[locale] : kind === 'gel' ? '40 g' : kind === 'isotonic' ? '500 g' : '700 g'
  return `${KIND_LABEL[kind][locale]} ${inName(d?.flavour[locale] ?? product.variants[0].flavour, locale)}, ${nb(size)}`
}

/** Broj i mjerna jedinica ostaju u istom retku. */
export const nb = (text: string) => text.replace(/(\d) (kg|g|ml|€|%|kcal|kJ|mg|h)(?![a-zčćžšđ])/g, '$1\u00a0$2').replace(/(\d)–(\d)/g, '$1\u2060–\u2060$2')

export function imageOf(product: ProductSummary): { src: string; ratio: number } {
  const src = webImage(product.mainImage.asset._ref)
  return { src, ratio: IMAGE_RATIOS[src] ?? 1 }
}

export interface SizeOption {
  key: string
  /** natpis gumba, npr. „500 g” */
  label: string
  title: string
  priceEur: number
  /** cijena po kilogramu */
  perKg: number
  image: string
  ratio: number
}

const cutout = (file: string) => `/images/products-web/${file}.webp`

/**
 * Pakiranja istog okusa iz službenog cjenika: izotonik 500 g i 15 g, whey 700 g, 33 g i 2 kg.
 * Gelovi imaju jedno pakiranje; kutija od 10 komada ima vlastitu stranicu.
 */
export function sizeOptions(product: ProductSummary, locale: Locale): SizeOption[] {
  const kind = kindForCategory(product.category)
  const main = imageOf(product)
  const base = sellingPriceEur(product.slug) ?? 0
  const grams = isGelPack(product.slug) ? 400 : kind === 'gel' ? 40 : kind === 'isotonic' ? 500 : 700
  const round = (n: number) => Math.round(n * 100) / 100
  const first: SizeOption = {
    key: product.variants[0]._key,
    label: nb(kind === 'gel' ? '40 g' : `${grams} g`),
    title: productTitle(product, locale),
    priceEur: base,
    perKg: round((base / grams) * 1000),
    image: main.src,
    ratio: main.ratio,
  }
  const more = (size: string, g: number, vrsta: string, okus: string, title: string, image: string): SizeOption[] => {
    const price = officialPriceFor(vrsta, okus, size)
    return price === null
      ? []
      : [{ key: `v-${size.replace(' ', '')}`, label: nb(size), title: nb(`${title}, ${size}`), priceEur: price, perKg: round((price / g) * 1000), image, ratio: IMAGE_RATIOS[image] ?? 1 }]
  }

  if (kind === 'isotonic') {
    const orange = product.slug.includes('naranca')
    const file = cutout(orange ? 'izotoniknaranca15g-izrez' : 'izotoniklimun15g-izrez')
    return [first, ...more('15 g', 15, 'Instant izotonik', orange ? 'NARANČA' : 'LIMUN', first.title.split(',')[0], file)]
  }
  if (kind === 'whey') {
    const id = product.slug.includes('banana') ? 'banana' : product.slug.includes('jagoda') ? 'jagoda' : 'cokolada'
    const okus = { banana: 'BANANA', jagoda: 'JAGODA', cokolada: 'ČOKOLADA' }[id]
    const title = `${KIND_LABEL.whey[locale]} ${inName(flavourName('whey2', id, locale), locale)}`
    return [
      ...more('33 g', 33, 'Proteinski prah', okus, title, cutout(`protein${id}33g-izrez`)),
      first,
      ...more('2 kg', 2000, 'Proteinski prah', okus, title, FLAVOURS.whey.find((f) => f.id === id)!.image!),
    ]
  }
  return [first]
}

/** Najniža cijena u kategoriji (službeni cjenik). */
export function lowestInCategory(vrsta: string): number {
  return Math.min(...CJENIK_ITEMS.filter((i) => i.vrsta === vrsta).map((i) => i.aktualnaCijena))
}
