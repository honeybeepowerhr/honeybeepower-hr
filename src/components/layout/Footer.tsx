import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import type { Locale } from '@/types'
import { CookieSettingsLink } from '@/components/analytics/CookieSettingsLink'
import { LEGAL_ENTITY } from '@/lib/cjenik-data'
import { nb } from '@/lib/shop'
import { Hills } from '@/components/shop/Deco'

export default function Footer() {
  const t = useTranslations('footer')
  const tNav = useTranslations('nav')
  const ts = useTranslations('shop')
  const locale = useLocale() as Locale
  const prefix = locale === 'hr' ? '' : `/${locale}`

  const list = (links: Array<{ label: string; href: string }>) =>
    links.map((l) => (
      <li key={l.href}>
        <Link href={`${prefix}${l.href}`} className="inline-block py-0.5">{l.label}</Link>
      </li>
    ))

  return (
    <>
      <Hills />
      <footer className="site-footer on-dark">
        <div className="frame grid grid-cols-2 gap-x-6 gap-y-9 py-10 text-base lg:grid-cols-4">
          <div>
            <h2 className="mb-2 font-[family-name:var(--font-text)] text-base font-semibold">Planet Bio</h2>
            <address className="not-italic">
              {LEGAL_ENTITY.adresa}, {LEGAL_ENTITY.grad}
              <br />
              {nb(t('hours'))}
            </address>
            <p className="first-letter:uppercase">{t('distributor')}</p>
          </div>
          <div>
            <h2 className="mb-2 font-[family-name:var(--font-text)] text-base font-semibold">{t('contact')}</h2>
            <ul>
              <li><a href="tel:+385977097962" className="inline-block py-0.5">097 709 7962</a></li>
              <li><a href="mailto:info@planetbio.hr" className="inline-block py-0.5">info@planetbio.hr</a></li>
              <li><a href="https://wa.me/385977097962" target="_blank" rel="noopener noreferrer" className="inline-block py-0.5">WhatsApp</a></li>
              <li><a href="https://www.instagram.com/planet__bio/" target="_blank" rel="noopener noreferrer" className="inline-block py-0.5">Instagram</a></li>
            </ul>
          </div>
          <nav aria-label={ts('shopping')}>
            <h2 className="mb-2 font-[family-name:var(--font-text)] text-base font-semibold">{ts('shopping')}</h2>
            <ul>
              {list([
                { label: t('shippingPayment'), href: '/dostava-i-placanje' },
                { label: t('returns'), href: '/pravo-na-povrat' },
                { label: t('priceList'), href: '/cjenik' },
                { label: tNav('whereToBuy'), href: '/gdje-kupiti' },
                { label: tNav('recovery'), href: '/oporavak-nakon-treninga' },
                { label: tNav('sport'), href: '/sport/trcanje' },
              ])}
            </ul>
          </nav>
          <nav aria-label={ts('info')}>
            <h2 className="mb-2 font-[family-name:var(--font-text)] text-base font-semibold">{ts('info')}</h2>
            <ul>
              {list([
                { label: tNav('about'), href: '/o-nama' },
                { label: tNav('contact'), href: '/kontakt' },
                { label: tNav('faq'), href: '/faq' },
                { label: tNav('events'), href: '/dogadaji' },
                { label: tNav('gallery'), href: '/galerija' },
                { label: t('terms'), href: '/uvjeti-koristenja' },
                { label: t('privacy'), href: '/politika-privatnosti' },
                { label: t('impressum'), href: '/impressum' },
              ])}
              <li><CookieSettingsLink label={t('cookieSettings')} className="inline-block py-0.5 text-left" /></li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  )
}
