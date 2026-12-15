import { describe, it, expect } from 'vitest'
import fs from 'fs'
import path from 'path'
import { locales } from '@/features/i18n/config'
import { officialPriceFor, sellingPriceEur } from '@/lib/prices'
import {
  BUNDLES,
  FLAVOURS,
  cardLines,
  cjenikSumEur,
  defaultSelection,
  detailLines,
  evenSplit,
  getBundle,
  getOption,
  giftLine,
  isSelectionComplete,
  KIND_UNIT,
  PACK_UNIT_EUR,
  packUnitSumEur,
  selectedCount,
  variantId,
} from '@/lib/bundles-data'
import { getDeclaration } from '@/lib/declarations'

describe('Paketi 1–6: vlasnikov popis od 15. 12. 2026.', () => {
  it('cijene paketa odgovaraju popisu', () => {
    const price = (slug: string) => getOption(getBundle(slug)!).priceEur
    expect(BUNDLES.map((b) => b.slug)).toEqual(['paket-1', 'paket-2', 'paket-3', 'paket-4', 'paket-5', 'paket-6'])
    expect(price('paket-1')).toBe(82)
    expect(price('paket-2')).toBe(52)
    expect(price('paket-3')).toBe(30)
    expect(price('paket-4')).toBe(104)
    expect(price('paket-5')).toBe(176)
    expect(price('paket-6')).toBe(260)
  })

  it('sadržaj paketa: broj komada po stavki', () => {
    const counts = (slug: string) => Object.fromEntries(getOption(getBundle(slug)!).slots.map((s) => [s.kind, s.count]))
    expect(counts('paket-1')).toEqual({ gel: 20, iso: 1, whey: 1, shaker: 1 })
    expect(counts('paket-2')).toEqual({ iso: 1, whey: 1, shaker: 1 })
    expect(counts('paket-3')).toEqual({ iso: 2, shaker: 2 })
    expect(counts('paket-4')).toEqual({ gel: 30, iso: 2, whey: 1, shaker: 1 })
    expect(counts('paket-5')).toEqual({ whey2: 2, shaker: 1 })
    expect(counts('paket-6')).toEqual({ whey2: 3, shaker: 1 })
  })

  it('cijena paketa je zbroj akcijskih cijena stavki (gel 1,50, izotonik 7, whey 37, whey 2 kg 84, šejker 8)', () => {
    expect(PACK_UNIT_EUR).toEqual({ gel: 1.5, iso: 7, whey: 37, whey2: 84, shaker: 8 })
    for (const b of BUNDLES) for (const o of b.options) expect(packUnitSumEur(o), b.slug).toBe(o.priceEur)
  })

  it('pokloni: majica ili vrećica-ruksak (1, 4), majica + ruksak ili 2 ruksaka (5), šejker + ruksak (6)', () => {
    const g = (slug: string) => giftLine(getOption(getBundle(slug)!), 'hr')
    expect(g('paket-1')).toBe('majica ili vrećica-ruksak')
    expect(g('paket-4')).toBe('majica ili vrećica-ruksak')
    expect(g('paket-5')).toBe('majica i vrećica-ruksak ili 2 × vrećica-ruksak')
    expect(g('paket-6')).toBe('šejker i vrećica-ruksak')
    expect(g('paket-2')).toBeNull()
    expect(g('paket-3')).toBeNull()
  })

  it('paket 5 nudi samo bananu ili čokoladu', () => {
    const o = getOption(getBundle('paket-5')!)
    expect(isSelectionComplete(o, { whey2: { banana: 1, cokolada: 1, jagoda: 0 } })).toBe(true)
    expect(isSelectionComplete(o, { whey2: { banana: 0, cokolada: 1, jagoda: 1 } })).toBe(false)
  })

  it('svaki paket ima jedinstven slug, naslovnu sliku i naziv na svim jezicima', () => {
    expect(new Set(BUNDLES.map((b) => b.slug)).size).toBe(BUNDLES.length)
    for (const b of BUNDLES) {
      expect(fs.existsSync(path.join(process.cwd(), 'public', b.cover)), b.slug).toBe(true)
      for (const l of locales) expect(b.name[l].length, `${b.slug} ${l}`).toBeGreaterThan(2)
    }
  })

  it('okusi se uzimaju iz deklaracija i imaju fotografije (whey 2 kg još nema fotografiju)', () => {
    for (const kind of ['gel', 'iso', 'whey', 'whey2'] as const) {
      for (const f of FLAVOURS[kind]) {
        expect(getDeclaration(f.slug), f.slug).toBeDefined()
        if (kind === 'whey2') expect(f.image).toBeNull()
        else expect(fs.existsSync(path.join(process.cwd(), 'public', f.image!)), String(f.image)).toBe(true)
      }
    }
  })
})

describe('Paketi: odabir okusa', () => {
  it('početni odabir je ispunjen za svaki paket i izvedbu', () => {
    for (const b of BUNDLES) {
      for (const o of b.options) expect(isSelectionComplete(o, defaultSelection(o)), `${b.slug}/${o.id}`).toBe(true)
    }
  })

  it('gelovi se biraju isključivo u kutijama od 10 komada istog okusa', () => {
    expect(KIND_UNIT.gel).toBe(10)
    expect(evenSplit('gel', 10)).toEqual({ limun: 10, naranca: 0, malina: 0 })
    expect(evenSplit('gel', 20)).toEqual({ limun: 10, naranca: 10, malina: 0 })
    expect(evenSplit('gel', 30)).toEqual({ limun: 10, naranca: 10, malina: 10 })
    for (const count of [10, 20, 30]) {
      for (const n of Object.values(evenSplit('gel', count))) expect(n % 10).toBe(0)
    }
  })

  it('15 gelova jednog okusa ni 4 + 3 + 3 nisu valjani odabir', () => {
    const o = { id: 't', priceEur: 0, slots: [{ kind: 'gel' as const, count: 30 }] }
    const valid = (gel: Record<string, number>) => isSelectionComplete(o, { gel })
    expect(valid({ limun: 10, naranca: 10, malina: 10 })).toBe(true)
    expect(valid({ limun: 30, naranca: 0, malina: 0 })).toBe(true)
    expect(valid({ limun: 20, naranca: 0, malina: 10 })).toBe(true)
    expect(valid({ limun: 15, naranca: 15, malina: 0 })).toBe(false)
    expect(valid({ limun: 12, naranca: 9, malina: 9 })).toBe(false)
    const v10 = getOption(getBundle('paket-1')!)
    expect(isSelectionComplete(v10, { ...defaultSelection(v10), gel: { limun: 8, naranca: 6, malina: 6 } })).toBe(false)
    expect(isSelectionComplete(v10, { ...defaultSelection(v10), gel: { limun: 0, naranca: 20, malina: 0 } })).toBe(true)
  })

  it('izotonik i whey ostaju pojedinačni komadi', () => {
    expect(KIND_UNIT.iso).toBe(1)
    expect(KIND_UNIT.whey).toBe(1)
    expect(evenSplit('iso', 2)).toEqual({ limun: 1, naranca: 1 })
    expect(evenSplit('whey', 1)).toEqual({ cokolada: 1, banana: 0, jagoda: 0 })
  })

  it('nepotpun odabir se prepoznaje', () => {
    const o = getOption(getBundle('paket-1')!)
    const sel = defaultSelection(o)
    sel.gel = { limun: 0, naranca: 0, malina: 0 }
    expect(selectedCount(sel, 'gel')).toBe(0)
    expect(isSelectionComplete(o, sel)).toBe(false)
  })

  it('šifra varijante razlikuje okuse i izvedbe, a isti odabir daje istu šifru', () => {
    const o = getOption(getBundle('paket-1')!)
    const a = defaultSelection(o)
    const b = defaultSelection(o)
    expect(variantId(o, a)).toBe(variantId(o, b))
    b.iso = { limun: 0, naranca: 1 }
    expect(variantId(o, a)).not.toBe(variantId(o, b))
    const p5 = getOption(getBundle('paket-5')!)
    expect(variantId(p5, defaultSelection(p5), 0)).not.toBe(variantId(p5, defaultSelection(p5), 1))
  })

  it('opis za upit navodi okuse i količine na svim jezicima', () => {
    const o = getOption(getBundle('paket-1')!)
    const lines = detailLines(o, defaultSelection(o), 'hr')
    expect(lines[0]).toBe('Energetski gel 40 g × 20: Limun × 10, Naranča × 10')
    expect(lines).toContain('Šejker 700 ml')
    expect(detailLines(o, defaultSelection(o), 'hr', 1)).toContain('Poklon: vrećica-ruksak')
    for (const l of locales) expect(detailLines(o, defaultSelection(o), l).length).toBe(o.slots.length + 1)
    const p3 = getOption(getBundle('paket-3')!)
    expect(detailLines(p3, defaultSelection(p3), 'hr')).toContain('Šejker 700 ml × 2')
  })

  it('kartica paketa navodi stavke', () => {
    expect(cardLines(getBundle('paket-5')!, 'hr')).toEqual(['Whey protein 2 kg × 2', 'Šejker 700 ml'])
  })
})

describe('Paketi: poštenje cijena', () => {
  it('„kupljeno pojedinačno” računa se iz službenog cjenika i paket je stvarno jeftiniji', () => {
    const sep = (slug: string) => cjenikSumEur(getOption(getBundle(slug)!))
    // gel 2, izotonik 8, whey 700 g 39, whey 2 kg 87, šejker 9 (cjenik)
    expect(sep('paket-1')).toBe(96)
    expect(sep('paket-2')).toBe(56)
    expect(sep('paket-3')).toBe(34)
    expect(sep('paket-4')).toBe(124)
    expect(sep('paket-5')).toBe(183)
    expect(sep('paket-6')).toBe(270)
    for (const b of BUNDLES) for (const o of b.options) expect(cjenikSumEur(o)).toBeGreaterThan(o.priceEur)
  })

  it('nijedan tekst paketa ne spominje postotak popusta ni ograničeno vrijeme', () => {
    const dir = path.join(process.cwd(), 'src/messages')
    for (const l of locales) {
      const text = JSON.stringify(JSON.parse(fs.readFileSync(path.join(dir, `${l}.json`), 'utf8')).bundles)
      expect(text, l).not.toMatch(/%|samo danas|only today|nur heute|zadnj|last chance|ograničen/i)
    }
  })

  it('paket od 10 gelova košta deset puta cijena gela iz cjenika', () => {
    expect(sellingPriceEur('honey-bee-power-energy-gel-naranca-paket-10')).toBe(10 * officialPriceFor('Energetski gel', 'NARANČA', '40 g')!)
  })
})
