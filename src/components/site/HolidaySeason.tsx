'use client'

import { useEffect } from 'react'
import { isHolidaySeason } from '@/lib/season'

/** Dodaje klasu `holiday` na <html> dok traje blagdansko razdoblje; ukrasi se uključuju preko CSS-a. */
export function HolidaySeason() {
  useEffect(() => {
    if (!isHolidaySeason()) return
    document.documentElement.classList.add('holiday')
    return () => document.documentElement.classList.remove('holiday')
  }, [])
  return null
}
