'use client'

import { useEffect } from 'react'
import { isHolidaySeason } from '@/lib/season'

/** Klasu `holiday` postavlja skripta u <head>; ovo je vraća nakon promjene jezika, kad se <html> iscrta iznova. */
export function HolidaySeason() {
  useEffect(() => {
    document.documentElement.classList.toggle('holiday', isHolidaySeason())
  }, [])
  return null
}
