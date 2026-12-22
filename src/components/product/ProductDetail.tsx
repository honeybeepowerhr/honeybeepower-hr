import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale, ProductSummary } from '@/types'
import { REAL_PRODUCTS } from '@/lib/products-data'
import {
  BALANCED_DIET_NOTE,
  GEL_APPROVED_CLAIM,
  GEL_CAFFEINE_SOURCE,
  GEL_DIRECTIONS,
  GEL_STORAGE,
  GEL_WARNING,
  MANUFACTURER,
  WHEY_PROTEIN_PER_33G,
  formatNumber,
  getDeclaration,
  isGelPack,
  singleSlugFor,
  type NutritionValues,
} from '@/lib/declarations'
import { formatEur, officialPriceFor } from '@/lib/prices'
import { webImage } from '@/lib/images'
import { PACK_TEXT, PRODUCT_FAQ, SPORTS, SPORTS_BY_KIND, kindForCategory, l } from '@/lib/product-content'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { nb, productTitle, sizeOptions } from '@/lib/shop'
import { FaqList } from '@/components/site/FaqList'
import { Crumbs } from '@/components/shop/Crumbs'
import { FirBranch } from '@/components/shop/Deco'
import { GiftStrip } from '@/components/shop/GiftStrip'
import { ProductCard, cardData } from '@/components/shop/ProductCard'
import { Tabs } from '@/components/shop/Tabs'
import { ProductMain } from '@/components/product/ProductMain'
import { CATEGORY_COPY } from '@/components/product/CategoryPage'

/** Za svaki slučaj uklanja ostatke oznaka za nedostajuće podatke iz teksta. */
function withTodo(text: string) {
  return text.replace(/\s*\[UPIŠI:[^\]]*\]/g, '')
}

const flavourOf = (p: ProductSummary) => p.variants[0]?.flavour ?? ''

export async function ProductDetail({ product, locale }: { product: ProductSummary; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'productPage' })
  const ts = await getTranslations({ locale, namespace: 'shop' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const kind = kindForCategory(product.category)
  const decl = getDeclaration(product.slug)
  const isPack = isGelPack(product.slug)
  const back = decl?.backImage ? webImage(decl.backImage) : null

  // Okusi istog pakiranja i, za gel, pakiranje 1 ili 10 komada (vlastite stranice).
  const flavours = REAL_PRODUCTS.filter((p) => p.category === product.category && isGelPack(p.slug) === isPack).map((p) => ({
    label: getDeclaration(p.slug)?.flavour[locale] ?? flavourOf(p),
    href: `${prefix}/proizvodi/${p.slug}`,
    active: p.slug === product.slug,
  }))
  const single = isPack ? singleSlugFor(product.slug) : product.slug
  const packs =
    kind === 'gel'
      ? [
          { label: ts('piece1'), href: `${prefix}/proizvodi/${single}`, active: !isPack },
          { label: ts('piece10'), href: `${prefix}/proizvodi/${single}-paket-10`, active: isPack },
        ]
      : []

  // Nutritivna tablica.
  const rows = (v: NutritionValues | null | undefined) => v
  const per100 = decl?.per100g
  const perServ = rows(decl?.perServing)
  const servingGrams = decl?.servingGrams ?? 40
  const computedServing =
    !perServ && per100 && kind === 'isotonic'
      ? ({
          energyKj: Math.round(per100.energyKj * 0.15),
          energyKcal: Math.round(per100.energyKcal * 0.15),
          fat: 0,
          carbohydrates: Math.round(per100.carbohydrates * 15) / 100,
          sugars: Math.round(per100.sugars * 15) / 100,
          protein: Math.round(per100.protein * 15) / 100,
          salt: Math.round(per100.salt * 15) / 100,
          magnesiumMg: per100.magnesiumMg !== undefined ? Math.round(per100.magnesiumMg * 15) / 100 : undefined,
          potassiumMg: per100.potassiumMg !== undefined ? Math.round(per100.potassiumMg * 15) / 100 : undefined,
          sodiumMg: per100.sodiumMg !== undefined ? Math.round(per100.sodiumMg * 15) / 100 : undefined,
        } as NutritionValues)
      : null
  const serving: NutritionValues | null = perServ ?? computedServing
  const g = (v: number | undefined | null) => (v === undefined || v === null ? '–' : `${formatNumber(v, locale)} g`)
  const mg = (v: number | undefined | null) => (v === undefined || v === null ? '–' : `${formatNumber(v, locale)} mg`)
  const nutritionRows: Array<[string, string, string]> = per100
    ? [
        [t('energy'), `${per100.energyKj} kJ / ${per100.energyKcal} kcal`, serving ? `${serving.energyKj} kJ / ${serving.energyKcal} kcal` : '–'],
        [t('fat'), g(per100.fat), serving ? g(serving.fat) : '–'],
        ...(per100.saturatedFat !== undefined ? [[t('saturated'), g(per100.saturatedFat), serving ? g(serving.saturatedFat ?? 0) : '–'] as [string, string, string]] : []),
        [t('carbs'), g(per100.carbohydrates), serving ? g(serving.carbohydrates) : '–'],
        [t('sugars'), g(per100.sugars), serving ? g(serving.sugars) : '–'],
        ...(per100.fibre !== undefined && per100.fibre !== null ? [[t('fibre'), g(per100.fibre), serving ? g(serving.fibre ?? 0) : '–'] as [string, string, string]] : []),
        [t('protein'), g(per100.protein), serving ? g(serving.protein) : kind === 'whey' ? g(WHEY_PROTEIN_PER_33G[product.slug]) : '–'],
        [t('salt'), g(per100.salt), serving ? g(serving.salt) : '–'],
        ...(per100.magnesiumMg !== undefined
          ? ([
              [t('magnesium'), mg(per100.magnesiumMg), serving ? mg(serving.magnesiumMg) : '–'],
              [t('potassium'), mg(per100.potassiumMg), serving ? mg(serving.potassiumMg) : '–'],
              [t('sodium'), mg(per100.sodiumMg), serving ? mg(serving.sodiumMg) : '–'],
            ] as Array<[string, string, string]>)
          : []),
      ]
    : []

  const faq = PRODUCT_FAQ[kind].map((f) => {
    const smallPrice =
      kind === 'isotonic'
        ? officialPriceFor('Instant izotonik', flavourOf(product).toUpperCase().includes('NARAN') ? 'NARANČA' : 'LIMUN', '15 g')
        : null
    const answer = l(f.a, locale).replace('{price}', smallPrice !== null ? formatEur(smallPrice, locale) : '')
    return { q: l(f.q, locale), a: <>{nb(withTodo(answer))}</> }
  })

  const para = (label: string, text: string) => (
    <p>
      <strong>{label}:</strong> {nb(text)}
    </p>
  )

  const description = (
    <div className="grid items-start gap-x-15 gap-y-7 lg:grid-cols-2">
      <div className="space-y-3.5">
        {isPack && <p>{l(PACK_TEXT, locale)}</p>}
        {decl?.ingredients && para(ts('ingredients'), decl.ingredients[locale])}
        {decl?.allergens && para(t('allergensTitle'), decl.allergens[locale])}
        {kind === 'gel' && (
          <>
            {para(ts('directions'), GEL_DIRECTIONS[locale])}
            {para(t('warningTitle'), `${GEL_CAFFEINE_SOURCE[locale]} ${GEL_WARNING[locale]}`)}
            {para(t('storageTitle'), GEL_STORAGE[locale])}
            {para(t('claimTitle'), GEL_APPROVED_CLAIM[locale])}
            <p className="t-small text-muted">{BALANCED_DIET_NOTE[locale]}</p>
            <p><Link href={`${prefix}/oporavak-nakon-treninga`} className="more">{t('calcLink')}</Link></p>
          </>
        )}
        <p>
          <strong>{t('sportsTitle')}:</strong>{' '}
          {SPORTS.filter((s) => SPORTS_BY_KIND[kind].includes(s.slug)).map((s, i) => (
            <span key={s.slug}>
              {i > 0 && ', '}
              <Link href={`${prefix}/sport/${s.slug}`} className="link">{s.name[locale]}</Link>
            </span>
          ))}
        </p>
        <p className="t-small text-muted">{t('madeBy', { maker: `${MANUFACTURER.name}, ${MANUFACTURER.address}` })}</p>
      </div>
      {nutritionRows.length > 0 && (
        <div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">{t('nutritionTitle')}</th>
                <th scope="col" className="num">{nb('100 g')}</th>
                <th scope="col" className="num">{kind === 'whey' ? nb('33 g') : `${servingGrams}\u00a0g`}</th>
              </tr>
            </thead>
            <tbody>
              {nutritionRows.map(([label, a, b]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td className="num">{nb(a)}</td>
                  <td className="num">{nb(b)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="t-small mt-3 text-muted">
            {decl?.source === 'prezentacija' ? t('sourcePresentation') : t('sourceLabel')}
            {computedServing ? ` ${nb(t('computed'))}` : ''}
          </p>
        </div>
      )}
    </div>
  )

  const more = (href: string) => (
    <p><Link href={`${prefix}${href}`} className="more">{ts('details')}</Link></p>
  )

  return (
    <article className="frame page snow">
      <Crumbs
        label={t('breadcrumb')}
        items={[
          { label: t('home'), href: prefix || '/' },
          { label: t('products'), href: `${prefix}/proizvodi` },
          { label: l(CATEGORY_COPY[product.category].title, locale), href: `${prefix}/proizvodi/${product.category}` },
          { label: productTitle(product, locale) },
        ]}
      />
      <ProductMain
        key={product.slug}
        productId={product._id}
        slug={product.slug}
        sizes={sizeOptions(product, locale)}
        initial={product.variants[0]._key}
        flavours={flavours}
        packs={packs}
        back={back ? { src: back, zoom: back.replace('.webp', '-xl.webp'), ratio: IMAGE_RATIOS[back] ?? 0.49 } : null}
        description={nb(`${product.shortDescription[locale] ?? product.shortDescription.hr}${kind === 'gel' ? ` ${GEL_CAFFEINE_SOURCE[locale]}` : ''}`)}
        fir={<FirBranch />}
      />

      <Tabs
        label={ts('details')}
        items={[
          { label: ts('tabDesc'), content: description },
          { label: ts('tabDelivery'), content: <div className="measure space-y-3.5"><p>{ts('deliveryText')}</p><p>{ts('deliveryText2')}</p>{more('/dostava-i-placanje')}</div> },
          { label: ts('tabReturns'), content: <div className="measure space-y-3.5"><p>{ts('returnsText')}</p><p>{ts('returnsText2')}</p>{more('/pravo-na-povrat')}</div> },
          { label: ts('tabFaq'), content: <FaqList items={faq} /> },
        ]}
      />

      <GiftStrip locale={locale} />

      <section className="block-gap" aria-labelledby="related-title">
        <h2 id="related-title" className="h2 mb-5">{ts('related')}</h2>
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
          {related(product).map((p, i) => (
            <li key={p.slug}><ProductCard card={cardData(p, locale)} green={i % 2 === 0} /></li>
          ))}
        </ul>
      </section>
    </article>
  )
}

/** Dva druga okusa iste vrste i po jedan proizvod druge vrste. */
function related(product: ProductSummary): ProductSummary[] {
  const same = REAL_PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug && !isGelPack(p.slug) && !p.slug.includes('shaker')).slice(0, 2)
  const others = ['energetski-gelovi', 'izotonicki-napitci', 'whey-proteini']
    .filter((c) => c !== product.category)
    .map((c) => REAL_PRODUCTS.find((p) => p.category === c && !isGelPack(p.slug) && !p.slug.includes('shaker'))!)
  return [...same, ...others].filter(Boolean).slice(0, 4)
}
