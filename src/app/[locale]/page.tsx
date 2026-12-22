import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { JsonLd } from '@/components/seo/JsonLd'
import type { Locale } from '@/types'
import { SITE_URL, buildAlternates } from '@/lib/seo/site'
import { buildOrganizationSchema, buildWebsiteSchema } from '@/lib/seo/schemas'
import { REAL_PRODUCTS } from '@/lib/products-data'
import { getBundle } from '@/lib/bundles-data'
import { getGuides } from '@/lib/guides-data'
import { formatEur } from '@/lib/prices'
import { lowestInCategory } from '@/lib/shop'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { FirBranch, HeroSnow, SnowEdge } from '@/components/shop/Deco'
import { ProductCard, cardData } from '@/components/shop/ProductCard'
import { BundleCard } from '@/components/bundles/BundleCard'

export const revalidate = 3600

const COPY: Record<Locale, { title: string; description: string }> = {
  hr: {
    title: 'Honey Bee Power: energetski gel od meda',
    description:
      'Energetski gelovi od višecvjetnog meda i liofiliziranog voća, izotonični napitci i whey protein. Proizvođač APIMAR (Poljska), distributer za Hrvatsku Planet Bio.',
  },
  en: {
    title: 'Honey Bee Power: honey-based energy gels',
    description:
      'Energy gels made from multifloral honey and freeze-dried fruit, isotonic drinks and whey protein. Made by APIMAR (Poland), distributed in Croatia by Planet Bio.',
  },
  de: {
    title: 'Honey Bee Power: Energiegel aus Honig',
    description:
      'Energiegels aus Mehrblütenhonig und gefriergetrockneten Früchten, isotonische Getränke und Whey Protein. Hersteller APIMAR (Polen), Vertrieb in Kroatien: Planet Bio.',
  },
  sl: {
    title: 'Honey Bee Power: energijski gel iz medu',
    description:
      'Energijski geli iz večcvetnega medu in liofiliziranega sadja, izotonični napitki in whey protein. Proizvajalec APIMAR (Poljska), distributer za Hrvaško Planet Bio.',
  },
  pl: {
    title: 'Honey Bee Power: żel energetyczny z miodu',
    description:
      'Żele energetyczne z miodu wielokwiatowego i liofilizowanych owoców, napoje izotoniczne i białko serwatkowe. Producent APIMAR (Polska), dystrybutor w Chorwacji Planet Bio.',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale }
  const copy = COPY[locale] ?? COPY.hr

  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: buildAlternates('/', locale),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: `${SITE_URL}${locale === 'hr' ? '' : `/${locale}`}`,
      siteName: 'Honey Bee Power',
      type: 'website',
      images: [{ url: `${SITE_URL}/images/og/naslovnica.jpg`, width: 1200, height: 630, alt: copy.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [`${SITE_URL}/images/og/naslovnica.jpg`],
    },
  }
}

const web = (file: string) => `/images/products-web/${file}.webp`

/** Izrezani proizvod na zadanom mjestu; visina i odmak su postoci okvira. */
function Cutout({ file, h, left, z = 0, sizes, priority }: { file: string; h: number; left: number; z?: number; sizes: string; priority?: boolean }) {
  const ratio = IMAGE_RATIOS[web(file)] ?? 1
  return (
    <Image
      src={web(file)}
      alt=""
      width={Math.round(900 * ratio)}
      height={900}
      quality={90}
      priority={priority}
      sizes={sizes}
      style={{ height: `${h}%`, left: `${left}%`, zIndex: z, aspectRatio: String(ratio) }}
    />
  )
}

const FEATURED = ['honey-bee-power-energy-gel-naranca', 'honey-bee-power-energy-gel-malina', 'honey-bee-power-izotonicki-napitak-limun', 'honey-bee-power-whey-protein-ljesnjak-cokolada-700g']
const HOME_GUIDES = ['kada-uzeti-energetski-gel', 'kako-procitati-deklaraciju-gela', 'protein-nakon-treninga']

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale = raw as Locale
  const t = await getTranslations({ locale, namespace: 'shop' })
  const th = await getTranslations({ locale, namespace: 'home.hero' })
  const tn = await getTranslations({ locale, namespace: 'nav' })
  const prefix = locale === 'hr' ? '' : `/${locale}`

  const categories = [
    { href: '/proizvodi/energetski-gelovi', name: tn('energyGels'), from: lowestInCategory('Energetski gel'), plane: 'plane-g', images: [{ file: 'gellimun-prednja', h: 80, left: 53 }, { file: 'gelnaranca-prednja', h: 86, left: 73, z: 2 }] },
    { href: '/proizvodi/izotonicki-napitci', name: tn('isotonicDrinks'), from: lowestInCategory('Instant izotonik'), plane: 'plane-r', images: [{ file: 'isonaranca-prednja-v3', h: 72, left: 38 }, { file: 'isolimun-prednja-v3', h: 78, left: 66, z: 2 }] },
    { href: '/proizvodi/whey-proteini', name: 'Whey protein', from: lowestInCategory('Proteinski prah'), plane: 'plane-g', images: [{ file: 'proteinbanana700g-v3', h: 80, left: 44 }, { file: 'proteincokolada700g-v3', h: 85, left: 68, z: 2 }] },
  ]
  const trust = [
    { title: t('trustDelivery'), text: t('trustDeliveryText') },
    { title: t('trustPay'), text: t('trustPayText') },
    { title: t('trustStock'), text: t('trustStockText') },
    { title: t('trustAsk'), text: '097 709 7962', href: 'https://wa.me/385977097962' },
  ]
  const featured = FEATURED.map((slug) => cardData(REAL_PRODUCTS.find((p) => p.slug === slug)!, locale))
  const bundles = ['paket-1', 'paket-4', 'paket-6'].map((slug) => getBundle(slug)!)
  const all = getGuides(locale)
  const guides = HOME_GUIDES.map((slug) => all.find((g) => g.slug === slug)!)

  return (
    <>
      <JsonLd schema={buildOrganizationSchema(SITE_URL)} />
      <JsonLd schema={buildWebsiteSchema(SITE_URL)} />

      <section className="hero on-dark" aria-labelledby="hero-title">
        <HeroSnow />
        <FirBranch />
        <div className="frame relative grid items-center gap-x-6 pb-6 pt-14 lg:min-h-[37.5rem] lg:grid-cols-[1fr_1.1fr] lg:py-0">
          <div>
            <h1 id="hero-title">{t('heroTitle')}</h1>
            <p className="mt-4 max-w-[25em] text-[length:var(--text-lead)] lg:text-xl">{th('lead')}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={`${prefix}/proizvodi`} className="btn">{th('cta')}</Link>
              <Link href={`${prefix}/paketi`} className="btn btn-light">{t('giftPacks')}</Link>
            </div>
          </div>
          <div className="hero-stage" aria-hidden="true">
            <Cutout file="proteincokolada700g-v3" h={80} left={56} sizes="(min-width: 1024px) 230px, 40vw" priority />
            <Cutout file="isolimun-prednja-v3" h={64} left={4} sizes="(min-width: 1024px) 230px, 40vw" priority />
            <Cutout file="gellimun-prednja" h={64} left={25} z={2} sizes="(min-width: 1024px) 170px, 30vw" priority />
            <Cutout file="gelmalina-prednja" h={64} left={57} z={2} sizes="(min-width: 1024px) 170px, 30vw" priority />
            <Cutout file="gelnaranca-prednja" h={77} left={37.5} z={3} sizes="(min-width: 1024px) 200px, 34vw" priority />
          </div>
        </div>
        <SnowEdge />
      </section>

      <div className="frame page">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4 lg:pb-14">
          {trust.map((x) => (
            <li key={x.title}>
              <b className="block leading-snug">{x.title}</b>
              {x.href ? (
                <a href={x.href} target="_blank" rel="noopener noreferrer" className="link text-muted">{x.text}</a>
              ) : (
                <span className="text-muted">{x.text}</span>
              )}
            </li>
          ))}
        </ul>

        <ul className="mt-3 grid gap-3.5 lg:mt-0 lg:grid-cols-3 lg:gap-6">
          {categories.map((c) => (
            <li key={c.href}>
              <Link href={`${prefix}${c.href}`} className={`cat ${c.plane}`}>
                <span className="relative z-10 block max-w-[11rem] font-[family-name:var(--font-display)] text-[2rem] font-bold leading-none lg:max-w-none lg:text-[2.375rem]">{c.name}</span>
                <span className="tabular relative z-10 mt-1.5 block">{t('from', { price: formatEur(c.from, locale) })}</span>
                {c.images.map((i) => (
                  <Cutout key={i.file} {...i} sizes="150px" />
                ))}
              </Link>
            </li>
          ))}
        </ul>

        <section className="block-gap" aria-labelledby="izdvojeno">
          <div className="sec-head">
            <h2 id="izdvojeno" className="h2">{t('featured')}</h2>
            <Link href={`${prefix}/proizvodi`} className="more">{t('allProducts')}</Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
            {featured.map((c, i) => (
              <li key={c.slug}><ProductCard card={c} green={i % 2 === 1} /></li>
            ))}
          </ul>
        </section>

        <section className="block-gap" aria-labelledby="paketi">
          <div className="sec-head">
            <h2 id="paketi" className="h2">{t('giftPacks')}</h2>
            <Link href={`${prefix}/paketi`} className="more">{t('allPacks')}</Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {bundles.map((b, i) => (
              <li key={b.slug}><BundleCard bundle={b} locale={locale} green={i % 2 === 1} /></li>
            ))}
          </ul>
        </section>

        <section className="block-gap" aria-labelledby="vodici">
          <div className="sec-head">
            <h2 id="vodici" className="h2">{t('guides')}</h2>
            <Link href={`${prefix}/vodici`} className="more">{t('allGuides')}</Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`${prefix}/vodici/${g.slug}`} className="panel block h-full p-6">
                  <h3 className="text-[1.9rem]">{g.title}</h3>
                  <p className="mt-2 text-muted">{g.excerpt}</p>
                  <span className="more mt-3.5 inline-block">{t('readGuide')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="box block-gap items-center justify-between gap-8 md:flex" aria-labelledby="klubovi">
          <div>
            <h2 id="klubovi" className="h2">{t('clubsTitle')}</h2>
            <p className="mt-1.5">{t('clubsText')}</p>
          </div>
          <Link href={`${prefix}/b2b`} className="btn mt-5 w-full shrink-0 md:mt-0 md:w-auto">{t('clubsCta')}</Link>
        </section>
      </div>
    </>
  )
}
