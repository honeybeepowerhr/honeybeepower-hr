import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { HoneyParticlesLoader } from '@/components/home/HoneyParticlesLoader'
import { HolidayBaubles } from '@/components/home/HolidayBaubles'

/**
 * Filmski uvod: tamna pozadina sa sjajem meda, zlatne čestice, vrećica gela u središtu
 * (izotonik i whey u pozadini) i golemi naslov preko proizvoda. Bez učitavača.
 */
export async function HomeHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'home.hero' })
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <section aria-labelledby="hero-title" className="hero-cine" id="uvod">
      <div className="hero-cine-glow" aria-hidden="true" />
      <HoneyParticlesLoader />
      <HolidayBaubles greeting={t('holiday')} />

      <div className="hero-cine-stage" aria-hidden="true">
        <Link href={`${prefix}/proizvodi/honey-bee-power-whey-protein-ljesnjak-cokolada-700g`} tabIndex={-1} className="hero-cine-item hero-cine-left">
          <span className="hero-cine-depth"><Image src="/images/products-web/proteincokolada700g-v3.webp" alt="" width={692} height={1256} sizes="22vw" quality={90} priority /></span>
        </Link>
        <Link href={`${prefix}/proizvodi/honey-bee-power-izotonicki-napitak-limun`} tabIndex={-1} className="hero-cine-item hero-cine-right">
          <span className="hero-cine-depth"><Image src="/images/products-web/isolimun-prednja-v3.webp" alt="" width={928} height={1354} sizes="22vw" quality={90} priority /></span>
        </Link>
        <Link href={`${prefix}/proizvodi/honey-bee-power-energy-gel-naranca`} tabIndex={-1} className="hero-cine-item hero-cine-main">
          <span className="hero-cine-depth"><Image src="/images/products-web/gelnaranca-prednja.webp" alt="" width={795} height={1600} sizes="(min-width: 1024px) 26vw, 50vw" quality={90} priority /></span>
        </Link>
      </div>

      <h1 id="hero-title" className="hero-cine-title" data-hero-title>
        <span className="rise block">{t('before')}</span>{' '}
        <span className="rise hero-cine-accent block" style={{ ['--d' as string]: '120ms' }}>
          {t('after')}
        </span>
      </h1>

      <div className="hero-cine-foot frame">
        <p className="rise hero-cine-lead" style={{ ['--d' as string]: '260ms' }}>
          {t('lead')}
        </p>
        <dl className="rise hero-cine-facts" style={{ ['--d' as string]: '320ms' }}>
          {(['Honey', 'Carbs', 'Ingredients'] as const).map((k) => (
            <div key={k}>
              <dt className="sr-only">{t(`stat${k}`)}</dt>
              <dd>
                <span className="hero-cine-fact-value">{t(`stat${k}Value`)}</span>
                <span className="hero-cine-fact-label">{t(`stat${k}`)}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="rise flex flex-wrap items-center justify-center gap-3" style={{ ['--d' as string]: '380ms' }}>
          <Link href={`${prefix}/proizvodi`} className="btn btn-honey btn-lg">
            {t('cta')}
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="#sport" className="btn btn-ghost btn-lg">
            {t('secondary')}
          </Link>
        </div>
        <p className="rise hero-cine-note" style={{ ['--d' as string]: '440ms' }}>
          {t('note')}
        </p>
      </div>
    </section>
  )
}
