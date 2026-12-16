import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { BUNDLES, giftLine, type Bundle } from '@/lib/bundles-data'
import { formatEur } from '@/lib/prices'

/**
 * Blagdanska sekcija „Pokloni energiju”: samo paketi koji stvarno dolaze s poklonom
 * (majica, vrećica-ruksak ili šejker). Prikazuje se samo kad <html> ima klasu `holiday`.
 */
export async function HolidayGifts({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'home.gifts' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const withGift = BUNDLES.filter((b): b is Bundle => !!b.options[0]?.gifts?.length)

  return (
    <section aria-labelledby="pokloni-title" className="holiday-only frame section" id="pokloni">
      <div className="gift-panel">
        <span className="gift-ribbon-v" aria-hidden="true" />
        <span className="gift-ribbon-h" aria-hidden="true" />
        <svg className="gift-bow" viewBox="0 0 120 70" aria-hidden="true">
          <path d="M60 38C44 14 14 6 10 24c-3 14 22 20 50 14Z" fill="currentColor" />
          <path d="M60 38c16-24 46-32 50-14 3 14-22 20-50 14Z" fill="currentColor" />
          <path d="M54 38 40 68l12-4 6 6 2-32Z" fill="currentColor" opacity=".85" />
          <path d="m66 38 14 30-12-4-6 6-2-32Z" fill="currentColor" opacity=".85" />
          <circle cx="60" cy="38" r="8" fill="currentColor" />
          <path d="M22 22c8-4 22 2 30 10M98 22c-8-4-22 2-30 10" stroke="#000" strokeOpacity=".18" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>

        <div className="relative z-[1] mx-auto max-w-[46rem] text-center">
          <p className="t-small font-semibold uppercase tracking-[0.16em] text-[color:var(--color-honey)]">{t('kicker')}</p>
          <h2 id="pokloni-title" className="t-display mt-3 text-[length:var(--text-display)]">
            {t('title')}
          </h2>
          <p className="t-lead mt-4 text-[color:var(--color-muted)]">{t('lead')}</p>
        </div>

        <ul className="relative z-[1] mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {withGift.map((b) => {
            const o = b.options[0]
            return (
              <li key={b.slug}>
                <Link href={`${prefix}/paketi/${b.slug}`} className="gift-card">
                  <span className="gift-tag">{t('tag')}</span>
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[1rem]">
                    <Image src={b.cover} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                  </span>
                  <span className="mt-4 block font-[family-name:var(--font-display)] text-[1.5rem] font-bold uppercase leading-none">{b.name[locale]}</span>
                  <span className="mt-1 block t-small text-[color:var(--color-muted)]">{b.tagline[locale]}</span>
                  <span className="mt-3 block t-small">
                    <span className="text-[color:var(--color-honey)]">✦ {t('gift')}:</span> {giftLine(o, locale)}
                  </span>
                  <span className="mt-4 flex items-center justify-between">
                    <strong className="text-[1.25rem]">{formatEur(o.priceEur, locale)}</strong>
                    <span className="gift-cta">
                      {t('cta')} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <p className="relative z-[1] mt-6 text-center t-small text-[color:var(--color-muted)]">{t('note')}</p>
      </div>
    </section>
  )
}
