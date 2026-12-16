// ============================================================
// Builds the pre-filled WhatsApp message for a cart inquiry.
// Pure functions. The message lists every item with flavours,
// quantity, unit price and line total, then the total of the
// products. Payment and delivery are agreed in the conversation
// (no online payment, by the owner's decision of 15. 12. 2026.).
// ============================================================

import type { InquiryItem } from '@/types'

/** Company WhatsApp number, digits only (no +, no spaces) — matches Footer.tsx. */
export const WHATSAPP_NUMBER = '385977097962'

interface WhatsAppMessageInput {
  fullName: string
  phone: string
  items: Pick<InquiryItem, 'name' | 'variantLabel' | 'quantity' | 'details' | 'unitPrice'>[]
}

/** Iznos u centima kao „12,50 €”. */
export function eur(cents: number): string {
  return `${(cents / 100).toFixed(2).replace('.', ',')} €`
}

/** Ukupan iznos proizvoda s poznatom cijenom (u centima). */
export function inquiryTotalCents(items: Pick<InquiryItem, 'quantity' | 'unitPrice'>[]): number {
  return items.reduce((s, i) => s + i.unitPrice * i.quantity, 0)
}

/** Redak stavke: naziv, količina, pojedinačna cijena i iznos; cijena 0 znači „cijena na upit”. */
export function priceText(item: Pick<InquiryItem, 'quantity' | 'unitPrice'>): string {
  return item.unitPrice > 0
    ? `${item.quantity} × ${eur(item.unitPrice)} = ${eur(item.unitPrice * item.quantity)}`
    : `${item.quantity} kom, cijena na upit`
}

export function buildWhatsAppMessage({ fullName, phone, items }: WhatsAppMessageInput): string {
  const itemLines = items
    .map((item) => {
      const head = `• ${item.name}${item.variantLabel ? ` (${item.variantLabel})` : ''}: ${priceText(item)}`
      const details = (item.details ?? []).map((d) => `   - ${d}`)
      return [head, ...details].join('\n')
    })
    .join('\n')

  const hasUnpriced = items.some((i) => i.unitPrice === 0)

  return [
    'Pozdrav, želim naručiti:',
    itemLines,
    '',
    `Ukupno proizvodi: ${eur(inquiryTotalCents(items))}${hasUnpriced ? ' (bez stavki s cijenom na upit)' : ''}`,
    'Molim potvrdu narudžbe, dostave i načina plaćanja.',
    '',
    `Ime i prezime: ${fullName}`,
    `Telefon: ${phone}`,
  ].join('\n')
}

export function buildWhatsAppUrl(message: string, number: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
