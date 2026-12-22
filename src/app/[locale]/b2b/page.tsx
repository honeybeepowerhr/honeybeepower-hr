import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHead } from '@/components/shop/PageHead'
import { InfoList } from '@/components/shop/InfoList'
import { KIND_LABEL } from '@/lib/bundles-data'
import { nb } from '@/lib/shop'
import B2BClient from './B2BClient'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'b2bPage' })
  return pageMetadata({ locale, path: '/b2b', title: t('metaTitle'), description: t('metaDescription'), image: '/images/og/b2b.jpg' })
}

export default async function B2BPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'b2bPage' })
  const ts = await getTranslations({ locale, namespace: 'shop' })
  const products = (['gel', 'iso', 'whey', 'whey2'] as const).map((k) => ({ id: k, label: nb(KIND_LABEL[k][locale]) }))
  const info: Array<[string, React.ReactNode]> = [
    [ts('howOrder'), ts('howOrderText')],
    [t('fact3Label'), `${t('fact3')}.`],
    [ts('phone'), <a key="t" href="tel:+385977097962" className="link">097 709 7962</a>],
    [t('emailLabel'), <a key="e" href="mailto:info@planetbio.hr" className="link">info@planetbio.hr</a>],
  ]

  return (
    <>
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: t('title'), url: localeUrl(locale, '/b2b') },
      ])} />
      <div className="frame page grid items-start gap-x-17 gap-y-9 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <PageHead locale={locale} title={t('title')} lead={t('subtitle')} />
          <InfoList rows={info} />
        </div>
        <section className="box lg:mt-29" aria-labelledby="b2b-form-title">
          <h2 id="b2b-form-title" className="h2 mb-5">{t('formTitle')}</h2>
          <B2BClient products={products} />
        </section>
      </div>
    </>
  )
}
