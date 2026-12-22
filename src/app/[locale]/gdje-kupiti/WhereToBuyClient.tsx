import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { PageHead } from '@/components/shop/PageHead'

/** Gdje kupiti: dok nema potvrđenih prodajnih mjesta, kupuje se izravno od distributera. */
export default async function WhereToBuyClient({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'whereToBuyPage' })
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <div className="frame page">
      <PageHead locale={locale} title={t('title')} lead={t('subtitle')} />
      <div className="mt-9 grid items-start gap-x-15 gap-y-10 lg:grid-cols-2">
        <section aria-labelledby="kako-title">
          <h2 id="kako-title" className="h2">{t('howTitle')}</h2>
          <ol className="rows mt-3">
            {[1, 2, 3, 4].map((i) => (
              <li key={i} className="flex gap-3.5">
                <span aria-hidden="true" className="tabular font-semibold text-red">{i}.</span>
                <span>{t(`step${i}`)}</span>
              </li>
            ))}
          </ol>
          <Link href={`${prefix}/proizvodi`} className="btn mt-7">{t('ctaProducts')}</Link>
        </section>
        <section className="box" aria-labelledby="mjesta-title">
          <h2 id="mjesta-title" className="h2">{t('shopsTitle')}</h2>
          <p className="mt-2.5">{t('shopsText')}</p>
          <Link href={`${prefix}/b2b`} className="btn btn-line mt-6">{t('ctaB2b')}</Link>
        </section>
      </div>
    </div>
  )
}
