import { PageHead } from '@/components/shop/PageHead'
import { InfoList } from '@/components/shop/InfoList'
import type { Locale } from '@/types'
import { getTranslations } from 'next-intl/server'
import { LEGAL_ENTITY } from '@/lib/cjenik-data'
import { MANUFACTURER } from '@/lib/declarations'
import { PHOTO_CREDITS } from '@/lib/photo-credits'

export default async function ImpressumClient({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'legal' })

  const rows: Array<[string, React.ReactNode]> = [
    [t('companyName'), LEGAL_ENTITY.nazivTvrtke],
    [t('address'), `${LEGAL_ENTITY.adresa}, ${LEGAL_ENTITY.postanskiBroj} ${LEGAL_ENTITY.grad}, ${LEGAL_ENTITY.drzava}`],
    ['OIB', LEGAL_ENTITY.oib],
    [t('registrationNumber'), LEGAL_ENTITY.maticniBroj],
    [
      t('contactDetails'),
      <>
        <a href="mailto:info@planetbio.hr" className="link">info@planetbio.hr</a> · <a href="tel:+385977097962" className="link">+385 97 709 7962</a>
      </>,
    ],
    [
      t('manufacturer'),
      <>
        {MANUFACTURER.name}, {MANUFACTURER.address} ·{' '}
        <a href={MANUFACTURER.web} className="link" rel="noopener" target="_blank">honeybeepower.pl</a>
        <br />
        {t('distributorNote')}
      </>,
    ],
  ]

  return (
    <article className="frame page">
      <PageHead locale={locale} title={t('impressumTitle')} />
      <div className="max-w-[48rem]">
        <InfoList rows={rows} />
      </div>
      <section id="fotografije" className="mt-12" aria-labelledby="foto-title">
        <h2 id="foto-title" className="h3">{t('photosTitle')}</h2>
        <p className="measure mt-2">{t('photosText')}</p>
        <ul className="t-small mt-4 space-y-1.5">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.file}>
              <a href={c.page} className="link" rel="noopener" target="_blank">{c.title}</a>
              {c.creator ? `, ${c.creator}` : ''}, <a href={c.licenseUrl} className="link" rel="noopener license" target="_blank">{c.license}</a>
            </li>
          ))}
        </ul>
        <p className="t-small measure mt-8 text-muted">{t('disclaimerNotice')}</p>
      </section>
    </article>
  )
}
