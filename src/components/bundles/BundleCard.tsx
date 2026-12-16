import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { cardLines, cjenikSumEur, giftLine, lowestPriceEur, type Bundle } from '@/lib/bundles-data'
import { formatEur } from '@/lib/prices'

/** Kartica paketa: naslovna slika, sadržaj, cijena paketa i poziv na odabir okusa. */
export async function BundleCard({ bundle, locale, priority = false }: { bundle: Bundle; locale: Locale; priority?: boolean }) {
  const t = await getTranslations({ locale, namespace: 'bundles' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const name = bundle.name[locale]
  const multi = bundle.options.length > 1
  const option = bundle.options[0]
  const gift = giftLine(option, locale)
  const separately = cjenikSumEur(option)
  const saving = multi ? 0 : Math.round((separately - option.priceEur) * 100) / 100

  return (
    <article className="card pack-card" data-tilt="4">
      <Link href={`${prefix}/paketi/${bundle.slug}`} className="flex h-full flex-1 flex-col">
      <div className="pack-cover">
        {gift && <span className="holiday-only gift-corner">{t('giftBadge')}</span>}
        <Image
          src={bundle.cover}
          alt={t('coverAlt', { name })}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-sub)] font-extrabold leading-[1.1] tracking-[-0.015em]">
          {name}
        </h3>
        <p className="mt-1 t-body">{bundle.tagline[locale]}</p>
        <ul className="mt-3 space-y-1 t-small text-muted">
          {cardLines(bundle, locale).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {gift && (
          <p className="mt-3 t-small font-semibold">
            <span className="text-[color:var(--color-honey-text)]">{t('gift')}:</span> {gift}
          </p>
        )}
        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[length:var(--text-lead)] font-black leading-[1.1] tabular">
              {multi && <span className="mr-1.5 t-small font-medium text-muted">{t('from')}</span>}
              {formatEur(lowestPriceEur(bundle), locale)}
            </p>
            {saving > 0 && (
              <p className="mt-1 t-small text-muted tabular">
                {t('separatelyShort', { price: formatEur(separately, locale) })}
              </p>
            )}
          </div>
          <span className="btn btn-ghost min-h-11 px-4 t-small" aria-hidden="true">
            {t('cta')}
            <span className="btn-arrow">→</span>
          </span>
        </div>
      </div>
      </Link>
    </article>
  )
}
