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
    <section aria-label={t('label')} className="consent-bar">
      <p className="t-small">
        {t('text')}{' '}
        <Link href={`${prefix}/politika-privatnosti`} className="link">
          {t('more')}
        </Link>
      </p>
      <div className="mt-3 flex gap-2.5">
        <button type="button" onClick={() => decide('denied')} className="btn btn-line btn-sm flex-1">{t('necessary')}</button>
        <button type="button" onClick={() => decide('granted')} className="btn btn-sm flex-1">{t('acceptAll')}</button>
      </div>
    </section>
  )
}
