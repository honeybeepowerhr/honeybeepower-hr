import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { REAL_PRODUCTS } from '@/lib/products-data'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { isGelPack } from '@/lib/declarations'
import { KIND_LABEL, SPORTS, SPORTS_BY_KIND, kindForCategory, l } from '@/lib/product-content'
import { CatalogueList, type CatalogueItem } from '@/components/product/CatalogueList'
import { PageHead } from '@/components/shop/PageHead'
import { cardData } from '@/components/shop/ProductCard'

export const revalidate = 3600

/** Redoslijed „preporučeno”. */
const ORDER = [
  'honey-bee-power-energy-gel-naranca',
  'honey-bee-power-energy-gel-limun',
  'honey-bee-power-energy-gel-malina',
  'honey-bee-power-izotonicki-napitak-limun',
  'honey-bee-power-izotonicki-napitak-naranca',
  'honey-bee-power-whey-protein-ljesnjak-cokolada-700g',
  'honey-bee-power-whey-protein-banana-vanilija-700g',
  'honey-bee-power-whey-protein-jagoda-slag-700g',
]

const TITLES: Record<Locale, string> = {
  hr: 'Energetski gelovi, izotonik i whey protein',
  en: 'Energy gels, isotonic drinks and whey protein',
  de: 'Energiegels, isotonische Getränke und Whey',
  sl: 'Energijski geli, izotonik in whey protein',
  pl: 'Żele energetyczne, izotoniki i białko whey',
}

const DESCRIPTIONS: Record<Locale, string> = {
  hr: 'Energetski gelovi od meda, izotonični napitci i whey protein Honey Bee Power. Cijene iz službenog cjenika, filtar po vrsti i sportu, narudžba na upit.',
  en: 'Honey Bee Power honey energy gels, isotonic drinks and whey protein. Prices from the official price list, filter by type and sport, order by enquiry.',
  de: 'Honey Bee Power Energiegels aus Honig, isotonische Getränke und Whey Protein. Preise laut Preisliste, Filter nach Art und Sport, Bestellung per Anfrage.',
  sl: 'Energijski geli iz medu, izotonični napitki in whey protein Honey Bee Power. Cene iz uradnega cenika, filter po vrsti in športu, naročilo s povpraševanjem.',
  pl: 'Żele energetyczne z miodu, napoje izotoniczne i białko Honey Bee Power. Ceny z oficjalnego cennika, filtr według rodzaju i sportu, zamówienie przez zapytanie.',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({
    locale,
    path: '/proizvodi',
    title: TITLES[locale] ?? TITLES.hr,
    description: DESCRIPTIONS[locale] ?? DESCRIPTIONS.hr,
    image: '/images/og/proizvodi.jpg',
  })
}

export default async function ProizvodiPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'productPage' })

  // Pojedinačni proizvodi; kutija od 10 gelova bira se kao pakiranje na stranici gela.
  const items: CatalogueItem[] = REAL_PRODUCTS.filter((p) => !isGelPack(p.slug))
    .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))
    .map((p) => {
      const kind = kindForCategory(p.category)
      return { kind, sports: SPORTS_BY_KIND[kind], card: cardData(p, locale) }
    })

  return (
    <>
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
          { name: t('catalogueTitle'), url: localeUrl(locale, '/proizvodi') },
        ])}
      />
      <div className="frame page">
        <PageHead locale={locale} title={t('catalogueTitle')} lead={t('catalogueLead')} />
        <CatalogueList
          items={items}
          kinds={(['gel', 'isotonic', 'whey'] as const).map((k) => ({ id: k, label: l(KIND_LABEL[k], locale) }))}
          sports={SPORTS.map((s) => ({ slug: s.slug, label: s.name[locale] }))}
        />
      </div>
    </>
  )
}
