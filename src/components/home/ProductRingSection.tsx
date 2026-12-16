import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { sellingPriceEur, formatEur } from '@/lib/prices'
import ProductCarousel, { type CarouselItem } from '@/components/home/ProductCarousel'

// Samo pojedinačni proizvodi (bez paketa), slike iz public/images/products-web.
const RING = [
  { slug: 'honey-bee-power-energy-gel-naranca', image: 'gelnaranca-prednja', kind: 'gel', flavour: 'naranca', size: '40 g' },
  { slug: 'honey-bee-power-energy-gel-limun', image: 'gellimun-prednja', kind: 'gel', flavour: 'limun', size: '40 g' },
  { slug: 'honey-bee-power-energy-gel-malina', image: 'gelmalina-prednja', kind: 'gel', flavour: 'malina', size: '40 g' },
  { slug: 'honey-bee-power-izotonicki-napitak-limun', image: 'isolimun-prednja-v3', kind: 'iso', flavour: 'limun', size: '500 g' },
  { slug: 'honey-bee-power-izotonicki-napitak-naranca', image: 'isonaranca-prednja-v3', kind: 'iso', flavour: 'naranca', size: '500 g' },
  { slug: 'honey-bee-power-whey-protein-ljesnjak-cokolada-700g', image: 'proteincokolada700g-v3', kind: 'whey', flavour: 'ljesnjakCokolada', size: '700 g' },
  { slug: 'honey-bee-power-whey-protein-banana-vanilija-700g', image: 'proteinbanana700g-v3', kind: 'whey', flavour: 'bananaVanilija', size: '700 g' },
  { slug: 'honey-bee-power-whey-protein-jagoda-slag-700g', image: 'proteinjagodaslag700g-v3', kind: 'whey', flavour: 'jagodaSlag', size: '700 g' },
] as const

export async function ProductRingSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'home.ring' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const items: CarouselItem[] = RING.map((p) => {
    const price = sellingPriceEur(p.slug)
    return {
      href: `${prefix}/proizvodi/${p.slug}`,
      image: `/images/products-web/${p.image}.webp`,
      kind: t(`kind.${p.kind}`),
      flavour: t(`flavour.${p.flavour}`),
      size: p.size.replace(' ', ' '),
      price: price === null ? t('onRequest') : formatEur(price, locale),
    }
  })

  return (
    <section aria-labelledby="ring-title" className="frame section overflow-hidden" id="kolekcija">
      <h2 id="ring-title" className="t-display text-center text-[length:var(--text-display)]">
        {t('title')}
      </h2>
      <p className="t-lead mx-auto mt-4 max-w-[46ch] text-center text-[color:var(--color-muted)]">{t('lead')}</p>
      <ProductCarousel items={items} labels={{ prev: t('prev'), next: t('next'), hint: t('hint') }} />
    </section>
  )
}
