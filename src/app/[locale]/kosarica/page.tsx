import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { pageMetadata } from '@/lib/seo/site'
import { PageHead } from '@/components/shop/PageHead'
import { CartPage } from '@/components/cart/CartPage'

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'cart' })
  return pageMetadata({ locale, path: '/kosarica', title: t('title'), description: t('emptySub'), noIndex: true })
}

export default async function BasketPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'cart' })
  return (
    <div className="frame page min-h-[55svh]">
      <PageHead locale={locale} title={t('title')} />
      <CartPage />
    </div>
  )
}
