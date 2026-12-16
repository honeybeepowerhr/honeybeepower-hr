import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { KIND_LABEL, SPORTS, SPORTS_BY_KIND, l, type ProductKind } from '@/lib/product-content'

const KINDS: ProductKind[] = ['gel', 'isotonic', 'whey']

/**
 * „Pronađi proizvod za svoj sport”: šest sportova, svaki vodi na svoju stranicu
 * s proizvodima i vodičima. Uz sport piše koje vrste proizvoda mu odgovaraju.
 */
export async function SportPanels({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'home.sport' })
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <section aria-labelledby="sport-title" id="sport" className="on-ink scroll-mt-20">
      <div className="frame section">
        <div className="grid-12 items-end gap-y-6">
          <h2 id="sport-title" data-reveal className="t-head col-span-12 lg:col-span-7">
            {t('title')}
          </h2>
          <p data-reveal className="col-span-12 t-body max-w-[42ch] text-muted lg:col-span-5">
            {t('lead')}
          </p>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SPORTS.map((s) => {
            const kinds = KINDS.filter((k) => SPORTS_BY_KIND[k].includes(s.slug))
            return (
              <li key={s.slug} data-reveal>
                <Link
                  href={`${prefix}/sport/${s.slug}`}
                  className="group flex min-h-36 flex-col justify-between gap-6 rounded-[var(--radius)] bg-[color:var(--color-surface)] p-6 transition-colors duration-200 hover:bg-[color:var(--color-surface-2)]"
                >
                  <span className="font-[family-name:var(--font-display)] text-[length:var(--text-sub)] font-extrabold leading-[1.05] tracking-[-0.02em]">
                    {l(s.name, locale)}
                  </span>
                  <span className="flex items-end justify-between gap-4 t-small text-muted">
                    <span>{kinds.map((k) => l(KIND_LABEL[k], locale)).join(' · ')}</span>
                    <span aria-hidden="true" className="text-[color:var(--color-honey-text)] transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
