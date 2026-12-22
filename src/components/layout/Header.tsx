'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Menu, Search, ShoppingCart, X } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import type { Locale } from '@/types'
import { useCartStore } from '@/features/cart'
import { SearchOverlay } from '@/features/search/SearchOverlay'

const NAV = [
  { key: 'products', href: '/proizvodi' },
  { key: 'bundles', href: '/paketi' },
  { key: 'guides', href: '/vodici' },
  { key: 'clubs', href: '/b2b' },
] as const

const MORE = [
  { key: 'recovery', href: '/oporavak-nakon-treninga' },
  { key: 'priceList', href: '/cjenik' },
  { key: 'about', href: '/o-nama' },
  { key: 'whereToBuy', href: '/gdje-kupiti' },
  { key: 'events', href: '/dogadaji' },
  { key: 'gallery', href: '/galerija' },
  { key: 'faq', href: '/faq' },
  { key: 'contact', href: '/kontakt' },
] as const

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale() as Locale
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const pathname = usePathname()
  const count = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0))

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  // Košarica se čuva u localStorage; učitaj je nakon hidracije.
  useEffect(() => {
    void useCartStore.persist.rehydrate()
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const button = menuButton.current
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
      if (e.key !== 'Tab' || !panel.current) return
      // fokus ostaje u otvorenom izborniku
      const items = panel.current.querySelectorAll<HTMLElement>('a[href], button')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      button?.focus()
    }
  }, [menuOpen])

  const current = (href: string) => {
    const full = `${prefix}${href}`
    return pathname === full || pathname.startsWith(`${full}/`) ? ('page' as const) : undefined
  }

  const logo = (
    <Link href={prefix || '/'} className="shrink-0" aria-label="Honey Bee Power">
      <Image src="/images/logo-white.png" alt="" width={180} height={44} priority className="h-7 w-auto sm:h-8 lg:h-9" />
    </Link>
  )

  return (
    <>
      <header className="site-header">
        <div className="frame flex h-[var(--header-h)] items-center gap-4 lg:gap-8">
          {logo}
          <nav aria-label={t('main')} className="site-nav mx-auto hidden lg:block">
            <ul className="flex gap-8">
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link href={`${prefix}${item.href}`} aria-current={current(item.href)} className="inline-flex min-h-11 items-center">
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-0.5 lg:ml-0 lg:gap-1.5">
            <LanguageSwitcher variant="menu" className="hidden sm:block" />
            <button type="button" onClick={() => setSearchOpen(true)} aria-label={t('search')} className="icon-btn">
              <Search className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <Link href={`${prefix}/kosarica`} aria-label={t('inquiryWithCount', { count })} className="icon-btn relative">
              <ShoppingCart className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              <span aria-hidden="true" className="tabular absolute right-0 top-0 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-honey px-1 text-xs font-semibold leading-none text-honey-ink">
                {count}
              </span>
            </Link>
            <button ref={menuButton} type="button" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} aria-controls="site-menu" aria-label={t('menu')} className="icon-btn lg:hidden">
              <Menu className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div ref={panel} id="site-menu" role="dialog" aria-modal="true" aria-label={t('menu')} className="mobile-menu on-dark lg:hidden">
          <div className="frame flex h-[var(--header-h)] items-center justify-between">
            {logo}
            <button ref={closeButton} type="button" onClick={() => setMenuOpen(false)} aria-label={t('close')} className="icon-btn">
              <X className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={t('main')} className="frame pb-10 pt-3">
            <ul>
              {NAV.map((item) => (
                <li key={item.key} className="border-b border-cream/25">
                  <Link href={`${prefix}${item.href}`} onClick={() => setMenuOpen(false)} aria-current={current(item.href)} className="block py-3.5 font-[family-name:var(--font-display)] text-[2rem] font-bold leading-none">
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-5 grid grid-cols-2 gap-x-5">
              {MORE.map((item) => (
                <li key={item.key}>
                  <Link href={`${prefix}${item.href}`} onClick={() => setMenuOpen(false)} aria-current={current(item.href)} className="flex min-h-11 items-center">
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
            <LanguageSwitcher className="mt-6" />
            <p className="mt-6">
              <a href="tel:+385977097962" className="link">097 709 7962</a>
              {' · '}
              <a href="mailto:info@planetbio.hr" className="link">info@planetbio.hr</a>
            </p>
          </nav>
        </div>
      )}

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
