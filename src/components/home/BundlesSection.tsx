import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { BUNDLES } from '@/lib/bundles-data'
import { BundleCard } from '@/components/bundles/BundleCard'

/** Gotovi paketi na naslovnici: na mobitelu klizni red, na većim zaslonima mreža. */
export async function BundlesSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'bundles' })
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <section aria-labelledby="paketi-title" className="frame section" id="paketi">
      <div className="grid-12 items-end gap-y-6">
        <h2 id="paketi-title" data-reveal className="t-head col-span-12 lg:col-span-7">
          {t('homeTitle')}
        </h2>
        <div data-reveal className="col-span-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 lg:col-span-5">
          <p className="t-body max-w-[34ch] text-muted">{t('homeLead')}</p>
          <Link href={`${prefix}/paketi`} className="btn btn-honey">
            {t('all')}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <ul
        className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
      >
        {BUNDLES.map((b, i) => (
          <li key={b.slug} data-reveal>
            <BundleCard bundle={b} locale={locale} priority={i < 2} />
          </li>
        ))}
      </ul>
    </section>
  )
}
