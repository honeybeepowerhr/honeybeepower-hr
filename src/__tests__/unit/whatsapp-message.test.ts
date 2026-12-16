import { describe, it, expect } from 'vitest'
import { buildWhatsAppMessage, buildWhatsAppUrl, inquiryTotalCents } from '@/features/inquiry/whatsapp'

describe('Poruka narudžbe za WhatsApp (samo kontakt, bez plaćanja na stranici)', () => {
  const items = [
    { name: 'Paket 5', variantLabel: '', quantity: 1, unitPrice: 17600, details: ['Whey protein 2 kg × 2: Čokolada × 1, Banana × 1', 'Šejker 700 ml', 'Poklon: 2 × vrećica-ruksak'] },
    { name: 'Energy gel limun', variantLabel: 'Limun · 40 g', quantity: 3, unitPrice: 200 },
  ]
  const msg = buildWhatsAppMessage({ fullName: 'Test Kupac', phone: '091 000 0000', items })

  it('navodi proizvode, okuse, količine, pojedinačne cijene i iznose', () => {
    expect(msg).toContain('• Paket 5: 1 × 176,00 € = 176,00 €')
    expect(msg).toContain('   - Whey protein 2 kg × 2: Čokolada × 1, Banana × 1')
    expect(msg).toContain('   - Poklon: 2 × vrećica-ruksak')
    expect(msg).toContain('• Energy gel limun (Limun · 40 g): 3 × 2,00 € = 6,00 €')
  })

  it('navodi ukupan iznos i traži potvrdu dostave i plaćanja', () => {
    expect(inquiryTotalCents(items)).toBe(18200)
    expect(msg).toContain('Ukupno proizvodi: 182,00 €')
    expect(msg).toContain('Molim potvrdu narudžbe, dostave i načina plaćanja.')
  })

  it('stavka bez cijene piše „cijena na upit” i ne ulazi u zbroj', () => {
    const m = buildWhatsAppMessage({ fullName: 'A', phone: '1', items: [{ name: 'X', variantLabel: '', quantity: 2, unitPrice: 0 }] })
    expect(m).toContain('• X: 2 kom, cijena na upit')
    expect(m).toContain('Ukupno proizvodi: 0,00 € (bez stavki s cijenom na upit)')
  })

  it('vodi na wa.me s kodiranom porukom', () => {
    expect(buildWhatsAppUrl(msg)).toMatch(/^https:\/\/wa\.me\/385977097962\?text=Pozdrav%2C/)
  })
})
