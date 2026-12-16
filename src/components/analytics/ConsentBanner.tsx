'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'

import { CONSENT_KEY } from '@/lib/consent'

export { CONSENT_KEY }
export const OPEN_COOKIE_SETTINGS_EVENT = 'open_cookie_settings'

/**
 * Privola za kolačiće. Traka je plutajuća kartica pri dnu zaslona
 * (fiksni položaj, pa ne pomiče sadržaj). Analitika se učitava tek
 * nakon „Prihvati sve”.
 */
export function ConsentBanner() {
  const t = useTranslations('consent')
  const locale = useLocale()
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const reopen = () => {
      document.documentElement.classList.remove('consent-done')
      setHidden(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  const decide = useCallback((value: 'granted' | 'denied') => {
    try {
      localStorage.setItem(CONSENT_KEY, value)
    } catch {
      /* privatni način: odluka vrijedi do zatvaranja kartice */
    }
    document.documentElement.classList.add('consent-done')
    setHidden(true)
    window.dispatchEvent(new Event('consent_updated'))
  }, [])

  if (hidden) return null

  return (
    <section aria-label={t('label')} className="consent-bar on-ink">
      <div className="flex flex-col gap-3 px-4 py-3.5">
        <p className="t-small measure">
          {t('text')}{' '}
          <Link href={`${prefix}/politika-privatnosti`} className="link">
            {t('more')}
          </Link>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => decide('denied')} className="btn btn-ghost min-h-11 flex-1 px-3 t-small">
            {t('necessary')}
          </button>
          <button type="button" onClick={() => decide('granted')} className="btn btn-honey min-h-11 flex-1 px-3 t-small">
            {t('acceptAll')}
          </button>
        </div>
      </div>
    </section>
  )
}
