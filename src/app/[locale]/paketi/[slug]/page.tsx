import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { BUNDLES, cardLines, getBundle, lowestPriceEur } from '@/lib/bundles-data'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { pageMetadata, localeUrl, absoluteUrl } from '@/lib/seo/site'
import { formatEur } from '@/lib/prices'
import BundleConfigurator from '@/components/bundles/BundleConfigurator'
import { BundleCard } from '@/components/bundles/BundleCard'
import { Crumbs } from '@/components/shop/Crumbs'
import { FirBranch } from '@/components/shop/Deco'

export const revalidate = 3600

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>
}

export function generateStaticParams(): { slug: string }[] {
  return BUNDLES.map((b) => ({ slug: b.slug }))
}

const cut = (s: string, max = 155) => (s.length > max ? `${s.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : s)

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const bundle = getBundle(slug)
  if (!bundle) return pageMetadata({ locale, path: `/paketi/${slug}`, title: 'Honey Bee Power', description: 'Honey Bee Power', noIndex: true })
  const t = await getTranslations({ locale, namespace: 'bundles' })
  const multi = bundle.options.length > 1
  const price = `${multi ? `${t('from')} ` : ''}${formatEur(lowestPriceEur(bundle), locale)}`
  return pageMetadata({
    locale,
    path: `/paketi/${slug}`,
    title: `${bundle.name[locale]}: ${bundle.tagline[locale]}`.slice(0, 60),
    description: cut(`${bundle.name[locale]}: ${cardLines(bundle, locale).join(' · ')}. ${price}.`),
    image: '/images/og/proizvodi.jpg',
  })
}

export default async function BundlePage({ params }: PageProps) {
  const { locale, slug } = await params
  const bundle = getBundle(slug)
  if (!bundle) notFound()

  const t = await getTranslations({ locale, namespace: 'bundles' })
  const tp = await getTranslations({ locale, namespace: 'productPage' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const name = bundle.name[locale]
  const url = localeUrl(locale, `/paketi/${slug}`)
  const prices = bundle.options.map((o) => o.priceEur)
  const offers =
    bundle.options.length === 1
      ? { '@type': 'Offer', price: prices[0].toFixed(2), priceCurrency: 'EUR', url, seller: { '@type': 'Organization', name: 'Planet Bio' } }
      : {
          '@type': 'AggregateOffer',
          lowPrice: Math.min(...prices).toFixed(2),
          highPrice: Math.max(...prices).toFixed(2),
          priceCurrency: 'EUR',
          offerCount: prices.length,
          url,
          seller: { '@type': 'Organization', name: 'Planet Bio' },
        }

  return (
    <>
      <JsonLd
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name,
          description: cardLines(bundle, locale).join(', '),
          image: absoluteUrl(bundle.cover),
          brand: { '@type': 'Brand', name: 'Honey Bee Power' },
          offers,
        }}
      />
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
          { name: t('title'), url: localeUrl(locale, '/paketi') },
          { name, url },
        ])}
      />
      <div className="frame page">
        <Crumbs
          label={tp('breadcrumb')}
          items={[{ label: tp('home'), href: prefix || '/' }, { label: t('title'), href: `${prefix}/paketi` }, { label: name }]}
        />
        <BundleConfigurator slug={slug} fir={<FirBranch />} />

        <section className="block-gap" aria-labelledby="others-title">
          <div className="sec-head">
            <h2 id="others-title" className="h2">{t('others')}</h2>
            <Link href={`${prefix}/paketi`} className="more">{t('back')}</Link>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUNDLES.filter((b) => b.slug !== slug)
              .slice(0, 3)
              .map((b, i) => (
                <li key={b.slug} className={i === 2 ? 'sm:max-lg:hidden' : ''}><BundleCard bundle={b} locale={locale} green={i % 2 === 1} /></li>
              ))}
          </ul>
        </section>
      </div>
    </>
  )
}
