import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { BUNDLES } from '@/lib/bundles-data'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { BundleCard } from '@/components/bundles/BundleCard'
import { PageHead } from '@/components/shop/PageHead'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'bundles' })
  return pageMetadata({
    locale,
    path: '/paketi',
    title: t('metaTitle'),
    description: t('metaDescription'),
    image: '/images/og/proizvodi.jpg',
  })
}

export default async function BundlesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'bundles' })
  const tp = await getTranslations({ locale, namespace: 'productPage' })
  const ts = await getTranslations({ locale, namespace: 'shop' })

  return (
    <>
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
          { name: t('title'), url: localeUrl(locale, '/paketi') },
        ])}
      />
      <div className="frame page">
        <PageHead locale={locale} title={t('title')} lead={t('lead')} />
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BUNDLES.map((b, i) => (
            <li key={b.slug}><BundleCard bundle={b} locale={locale} green={i % 2 === 1} /></li>
          ))}
        </ul>
        <p className="t-small measure mt-8 text-muted">{tp('orderNote')} {ts('whey2Photo')}</p>
      </div>
    </>
  )
}
