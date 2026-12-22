import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import ContactForm from '@/components/contact/ContactForm'
import { InfoList } from '@/components/shop/InfoList'
import { PageHead } from '@/components/shop/PageHead'
import { LEGAL_ENTITY } from '@/lib/cjenik-data'

const MAP_QUERY = encodeURIComponent('Krndijska 4, 31500 Našice, Hrvatska')

/** Kontakt: podaci lijevo, obrazac desno. */
export default async function ContactClient({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'contactPage' })
  const ts = await getTranslations({ locale, namespace: 'shop' })
  const hours = t('hours')

  return (
    <div className="frame page grid items-start gap-x-17 gap-y-9 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <PageHead locale={locale} title={t('title')} lead={t('subtitle')} />
        <InfoList
          rows={[
            [ts('phone'), <span key="p"><a href="tel:+385977097962" className="link">097 709 7962</a> · <a href="https://wa.me/385977097962" target="_blank" rel="noopener noreferrer" className="link">WhatsApp</a></span>],
            [t('emailTitle'), <a key="e" href="mailto:info@planetbio.hr" className="link">info@planetbio.hr</a>],
            [t('addressTitle'), <span key="a">Planet Bio, {LEGAL_ENTITY.adresa}, {LEGAL_ENTITY.postanskiBroj} {LEGAL_ENTITY.grad}<br /><a className="link" href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} target="_blank" rel="noopener noreferrer">Google Maps</a> · <a className="link" href={`https://www.openstreetmap.org/search?query=${MAP_QUERY}`} target="_blank" rel="noopener noreferrer">OpenStreetMap</a></span>],
            [t('hoursTitle'), hours.charAt(0).toUpperCase() + hours.slice(1)],
            ['Instagram', <a key="i" href="https://www.instagram.com/planet__bio/" target="_blank" rel="noopener noreferrer" className="link">@planet__bio</a>],
          ]}
        />
      </div>
      <section className="box lg:mt-29" aria-labelledby="poruka-title">
        <h2 id="poruka-title" className="h2 mb-5">{t('formTitle')}</h2>
        <ContactForm />
      </section>
    </div>
  )
}
