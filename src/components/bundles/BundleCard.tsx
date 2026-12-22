import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { cjenikSumEur, defaultSelection, giftLine, type Bundle } from '@/lib/bundles-data'
import { formatEur } from '@/lib/prices'
import { nb } from '@/lib/shop'
import { BundleScene, twoKiloBadge } from '@/components/shop/BundleScene'

/** Kartica paketa: prizor, sadržaj, poklon, cijena paketa i cijena kupljeno pojedinačno. */
export async function BundleCard({ bundle, locale, green = false }: { bundle: Bundle; locale: Locale; green?: boolean }) {
  const t = await getTranslations({ locale, namespace: 'bundles' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const option = bundle.options[0]
  const gift = giftLine(option, locale)
  const size = twoKiloBadge(option)

  return (
    <article className="panel flex h-full flex-col overflow-hidden">
      <Link href={`${prefix}/paketi/${bundle.slug}`} className="flex flex-1 flex-col" aria-label={`${bundle.name[locale]}: ${bundle.tagline[locale]}`}>
        <div className={`tile rounded-none! ${green ? 'tile-g' : ''}`}>
          {gift && <span className="badge">{t('giftBadge')}</span>}
          {size && <span className="badge badge-size">{size}</span>}
          <BundleScene option={option} selection={defaultSelection(option)} />
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
          <h3 className="h3">{bundle.name[locale]}</h3>
          <p className="mt-2">{nb(bundle.tagline[locale])}</p>
          {gift && <p className="mt-2 font-semibold text-green-text">{t('gift')}: {gift}</p>}
          <p className="tabular mb-3.5 mt-auto flex flex-wrap items-baseline gap-x-2.5 pt-3.5">
            <span className="text-[1.625rem] font-semibold text-red">{formatEur(option.priceEur, locale)}</span>
            <s className="text-muted">
              <span className="sr-only">{t('separatelyShort', { price: '' })}</span>
              {formatEur(cjenikSumEur(option), locale)}
            </s>
          </p>
          <span className="btn btn-sm w-full">{t('cta')}</span>
        </div>
      </Link>
    </article>
  )
}
