import type { Locale } from '@/types'
import { getDeclaration, type L10n } from '@/lib/declarations'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { officialPriceFor } from '@/lib/prices'

/**
 * Prodajni paketi 1–6 (izvor: vlasnikova poruka od 15. 12. 2026., „PAKET 1.” … „PAKET 6.”).
 * Svaka stavka u paketu ima akcijsku cijenu (PACK_UNIT_EUR); cijena paketa je njihov zbroj,
 * a usporedba „kupljeno pojedinačno” računa se iz službenog cjenika (CJENIK_ITEMS).
 * Okus se bira po stavki: „sort” znači da kupac bira okuse (više okusa u istom paketu).
 * Prijevodi čekaju provjeru izvornih govornika.
 */

export type FlavourKind = 'gel' | 'iso' | 'whey' | 'whey2'
export type BundleKind = FlavourKind | 'shaker'

export interface Flavour {
  /** kratka oznaka u odabiru i u šifri varijante */
  id: string
  /** slug proizvoda iz kojeg se uzimaju naziv okusa i boja (deklaracija) */
  slug: string
  /** naziv okusa kad se razlikuje od deklaracije (whey 2 kg: nazivi iz vlasnikova cjenika) */
  name?: L10n
  /** fotografija; whey 2 kg još nema fotografiju pa se prikazuje samo natpis */
  image: string | null
  /** omjer širine i visine fotografije */
  ratio: number
  /** vrsta fotografije: izrezan proizvod strši iz ćelije */
  photo: 'cutout'
}

const img = (file: string) => `/images/products-web/${file}.webp`
const ratio = (file: string) => IMAGE_RATIOS[img(file)] ?? 1

export const FLAVOURS: Record<FlavourKind, Flavour[]> = {
  gel: [
    { id: 'limun', slug: 'honey-bee-power-energy-gel-limun', image: img('gellimun-prednja'), ratio: ratio('gellimun-prednja'), photo: 'cutout' },
    { id: 'naranca', slug: 'honey-bee-power-energy-gel-naranca', image: img('gelnaranca-prednja'), ratio: ratio('gelnaranca-prednja'), photo: 'cutout' },
    { id: 'malina', slug: 'honey-bee-power-energy-gel-malina', image: img('gelmalina-prednja'), ratio: ratio('gelmalina-prednja'), photo: 'cutout' },
  ],
  iso: [
    { id: 'limun', slug: 'honey-bee-power-izotonicki-napitak-limun', image: img('isolimun-prednja-v3'), ratio: ratio('isolimun-prednja-v3'), photo: 'cutout' },
    { id: 'naranca', slug: 'honey-bee-power-izotonicki-napitak-naranca', image: img('isonaranca-prednja-v3'), ratio: ratio('isonaranca-prednja-v3'), photo: 'cutout' },
  ],
  whey: [
    { id: 'cokolada', slug: 'honey-bee-power-whey-protein-ljesnjak-cokolada-700g', image: img('proteincokolada700g-v3'), ratio: ratio('proteincokolada700g-v3'), photo: 'cutout' },
    { id: 'banana', slug: 'honey-bee-power-whey-protein-banana-vanilija-700g', image: img('proteinbanana700g-v3'), ratio: ratio('proteinbanana700g-v3'), photo: 'cutout' },
    { id: 'jagoda', slug: 'honey-bee-power-whey-protein-jagoda-slag-700g', image: img('proteinjagodaslag700g-v3'), ratio: ratio('proteinjagodaslag700g-v3'), photo: 'cutout' },
  ],
  // Whey 2 kg: nazivi okusa iz vlasnikova cjenika (Čokolada, Banana, Jagoda); boja iz deklaracije 700 g istog okusa.
  whey2: [
    { id: 'cokolada', slug: 'honey-bee-power-whey-protein-ljesnjak-cokolada-700g', name: { hr: 'Čokolada', en: 'Chocolate', de: 'Schokolade', sl: 'Čokolada', pl: 'Czekolada' }, image: null, ratio: 1, photo: 'cutout' },
    { id: 'banana', slug: 'honey-bee-power-whey-protein-banana-vanilija-700g', name: { hr: 'Banana', en: 'Banana', de: 'Banane', sl: 'Banana', pl: 'Banan' }, image: null, ratio: 1, photo: 'cutout' },
    { id: 'jagoda', slug: 'honey-bee-power-whey-protein-jagoda-slag-700g', name: { hr: 'Jagoda', en: 'Strawberry', de: 'Erdbeere', sl: 'Jagoda', pl: 'Truskawka' }, image: null, ratio: 1, photo: 'cutout' },
  ],
}

export const SHAKER_IMAGE = img('shaker')

/**
 * Najmanja jedinica koja se bira po okusu. Gelovi dolaze isključivo u kutijama od 10 komada istog okusa
 * (pa je moguće 10, 20 ili 30 jednog okusa, ali ne 15 ni 4 + 3 + 3); izotonik i whey su pojedinačni komadi.
 */
export const KIND_UNIT: Record<FlavourKind, number> = { gel: 10, iso: 1, whey: 1, whey2: 1 }

/** Akcijska cijena jednog komada u paketu (vlasnikov popis paketa, 15. 12. 2026.). */
export const PACK_UNIT_EUR: Record<BundleKind, number> = { gel: 1.5, iso: 7, whey: 37, whey2: 84, shaker: 8 }

/** Stavka službenog cjenika po kojoj se računa cijena „kupljeno pojedinačno”. */
export const CJENIK_KEY: Record<BundleKind, { vrsta: string; okus: string; pakiranje: string }> = {
  gel: { vrsta: 'Energetski gel', okus: 'LIMUN', pakiranje: '40 g' },
  iso: { vrsta: 'Instant izotonik', okus: 'LIMUN', pakiranje: '500 g' },
  whey: { vrsta: 'Proteinski prah', okus: 'LJEŠNJAK-ČOKOLADA', pakiranje: '700 g' },
  whey2: { vrsta: 'Proteinski prah', okus: 'ČOKOLADA', pakiranje: '2 kg' },
  shaker: { vrsta: 'Shaker', okus: '-', pakiranje: '700 ml' },
}

/** Naziv stavke u paketu (kratko, s veličinom pakiranja s deklaracije i cjenika). */
export const KIND_LABEL: Record<BundleKind, L10n> = {
  gel: { hr: 'Energetski gel 40 g', en: 'Energy gel 40 g', de: 'Energiegel 40 g', sl: 'Energijski gel 40 g', pl: 'Żel energetyczny 40 g' },
  iso: { hr: 'Izotonik 500 g', en: 'Isotonic drink 500 g', de: 'Isotonisches Getränk 500 g', sl: 'Izotonik 500 g', pl: 'Izotonik 500 g' },
  whey: { hr: 'Whey protein 700 g', en: 'Whey protein 700 g', de: 'Whey Protein 700 g', sl: 'Whey protein 700 g', pl: 'Białko whey 700 g' },
  whey2: { hr: 'Whey protein 2 kg', en: 'Whey protein 2 kg', de: 'Whey Protein 2 kg', sl: 'Whey protein 2 kg', pl: 'Białko whey 2 kg' },
  shaker: { hr: 'Šejker 700 ml', en: 'Shaker 700 ml', de: 'Shaker 700 ml', sl: 'Šejker 700 ml', pl: 'Shaker 700 ml' },
}

/** Pokloni u paketima (vlasnikov popis): majica, vrećica-ruksak, šejker. */
const GIFT = {
  shirt: { hr: 'majica', en: 'T-shirt', de: 'T-Shirt', sl: 'majica', pl: 'koszulka' },
  bag: { hr: 'vrećica-ruksak', en: 'drawstring backpack', de: 'Turnbeutel', sl: 'vrečka-nahrbtnik', pl: 'worek-plecak' },
  shaker: { hr: 'šejker', en: 'shaker', de: 'Shaker', sl: 'šejker', pl: 'shaker' },
} satisfies Record<string, L10n>

const both = (a: L10n, b: L10n): L10n => ({
  hr: `${a.hr} i ${b.hr}`, en: `${a.en} and ${b.en}`, de: `${a.de} und ${b.de}`, sl: `${a.sl} in ${b.sl}`, pl: `${a.pl} i ${b.pl}`,
})
const two = (a: L10n): L10n => ({ hr: `2 × ${a.hr}`, en: `2 × ${a.en}`, de: `2 × ${a.de}`, sl: `2 × ${a.sl}`, pl: `2 × ${a.pl}` })

export interface BundleSlot {
  kind: BundleKind
  /** broj komada; komadi s okusom dijele se po okusima */
  count: number
  /** ako je zadano, kupac bira samo među ovim okusima (npr. whey 2 kg: banana ili čokolada) */
  flavours?: string[]
}

export interface BundleOption {
  id: string
  /** cijena paketa u eurima (vlasnikov popis paketa) */
  priceEur: number
  slots: BundleSlot[]
  label?: L10n
  /** poklon uz paket; više izbora znači da kupac bira jedan */
  gifts?: L10n[]
}

export interface Bundle {
  slug: string
  name: L10n
  /** kratki opis namjene, bez tvrdnji */
  tagline: L10n
  /** naslovna slika (public/images/bundles, redizajn/og/make_bundle_covers.mjs) */
  cover: string
  options: BundleOption[]
}

const paket = (n: number): L10n => ({ hr: `Paket ${n}`, en: `Pack ${n}`, de: `Paket ${n}`, sl: `Paket ${n}`, pl: `Zestaw ${n}` })

export const BUNDLES: Bundle[] = [
  {
    slug: 'paket-1',
    name: paket(1),
    tagline: { hr: '20 gelova, izotonik, whey i šejker', en: '20 gels, isotonic, whey and shaker', de: '20 Gels, Isotonik, Whey und Shaker', sl: '20 gelov, izotonik, whey in šejker', pl: '20 żeli, izotonik, whey i shaker' },
    cover: '/images/bundles/paket-1.webp',
    options: [{ id: 'standard', priceEur: 82, slots: [{ kind: 'gel', count: 20 }, { kind: 'iso', count: 1 }, { kind: 'whey', count: 1 }, { kind: 'shaker', count: 1 }], gifts: [GIFT.shirt, GIFT.bag] }],
  },
  {
    slug: 'paket-2',
    name: paket(2),
    tagline: { hr: 'Izotonik, whey i šejker', en: 'Isotonic, whey and shaker', de: 'Isotonik, Whey und Shaker', sl: 'Izotonik, whey in šejker', pl: 'Izotonik, whey i shaker' },
    cover: '/images/bundles/paket-2.webp',
    options: [{ id: 'standard', priceEur: 52, slots: [{ kind: 'iso', count: 1 }, { kind: 'whey', count: 1 }, { kind: 'shaker', count: 1 }] }],
  },
  {
    slug: 'paket-3',
    name: paket(3),
    tagline: { hr: 'Dva izotonika i dva šejkera', en: 'Two isotonics and two shakers', de: 'Zwei Isotonik und zwei Shaker', sl: 'Dva izotonika in dva šejkerja', pl: 'Dwa izotoniki i dwa shakery' },
    cover: '/images/bundles/paket-3.webp',
    options: [{ id: 'standard', priceEur: 30, slots: [{ kind: 'iso', count: 2 }, { kind: 'shaker', count: 2 }] }],
  },
  {
    slug: 'paket-4',
    name: paket(4),
    tagline: { hr: '30 gelova, dva izotonika, whey i šejker', en: '30 gels, two isotonics, whey and shaker', de: '30 Gels, zwei Isotonik, Whey und Shaker', sl: '30 gelov, dva izotonika, whey in šejker', pl: '30 żeli, dwa izotoniki, whey i shaker' },
    cover: '/images/bundles/paket-4.webp',
    options: [{ id: 'standard', priceEur: 104, slots: [{ kind: 'gel', count: 30 }, { kind: 'iso', count: 2 }, { kind: 'whey', count: 1 }, { kind: 'shaker', count: 1 }], gifts: [GIFT.shirt, GIFT.bag] }],
  },
  {
    slug: 'paket-5',
    name: paket(5),
    tagline: { hr: 'Dva wheyja od 2 kg i šejker', en: 'Two 2 kg whey tubs and a shaker', de: 'Zwei 2-kg-Whey und Shaker', sl: 'Dva wheya po 2 kg in šejker', pl: 'Dwa whey po 2 kg i shaker' },
    cover: '/images/bundles/paket-5.webp',
    options: [{ id: 'standard', priceEur: 176, slots: [{ kind: 'whey2', count: 2, flavours: ['banana', 'cokolada'] }, { kind: 'shaker', count: 1 }], gifts: [both(GIFT.shirt, GIFT.bag), two(GIFT.bag)] }],
  },
  {
    slug: 'paket-6',
    name: paket(6),
    tagline: { hr: 'Tri wheyja od 2 kg i šejker', en: 'Three 2 kg whey tubs and a shaker', de: 'Drei 2-kg-Whey und Shaker', sl: 'Trije wheyi po 2 kg in šejker', pl: 'Trzy whey po 2 kg i shaker' },
    cover: '/images/bundles/paket-6.webp',
    options: [{ id: 'standard', priceEur: 260, slots: [{ kind: 'whey2', count: 3 }, { kind: 'shaker', count: 1 }], gifts: [both(GIFT.shaker, GIFT.bag)] }],
  },
]

/** Stare adrese paketa (do 15. 12. 2026.) → nove; koristi se za trajna preusmjeravanja. */
export const OLD_BUNDLE_SLUGS: Record<string, string> = {
  'mali-paket': 'paket-3',
  'protein-paket': 'paket-2',
  'srednji-paket': 'paket-2',
  'gel-paket-30': 'paket-4',
  'veliki-paket': 'paket-1',
  'paket-iznenadenja': 'paket-1',
}

export function getBundle(slug: string): Bundle | undefined {
  return BUNDLES.find((b) => b.slug === slug)
}

export function getOption(bundle: Bundle, optionId?: string): BundleOption {
  return bundle.options.find((o) => o.id === optionId) ?? bundle.options[0]
}

export function lowestPriceEur(bundle: Bundle): number {
  return Math.min(...bundle.options.map((o) => o.priceEur))
}

export function hasKind(option: BundleOption, kind: BundleKind): boolean {
  return option.slots.some((s) => s.kind === kind)
}

// ---------------------------------------------------------------------------
// Odabir okusa
// ---------------------------------------------------------------------------

/** Po vrsti: id okusa → broj komada. Zbroj za svaku vrstu mora biti jednak broju komada u paketu. */
export type Selection = Partial<Record<FlavourKind, Record<string, number>>>

/** Okusi koje kupac smije birati za stavku (ograničenje paketa ili svi okusi). */
export function slotFlavours(option: BundleOption, kind: FlavourKind): Flavour[] {
  const only = option.slots.find((s) => s.kind === kind)?.flavours
  return only ? FLAVOURS[kind].filter((f) => only.includes(f.id)) : FLAVOURS[kind]
}

export function flavourKinds(option: BundleOption): FlavourKind[] {
  return option.slots.filter((s): s is BundleSlot & { kind: FlavourKind } => s.kind in FLAVOURS).map((s) => s.kind)
}

export function slotCount(option: BundleOption, kind: BundleKind): number {
  return option.slots.find((s) => s.kind === kind)?.count ?? 0
}

/** Početni odabir: više komada se dijeli ravnomjerno po okusima (asortiman), jedan komad je prvi okus. */
export function defaultSelection(option: BundleOption): Selection {
  const out: Selection = {}
  for (const kind of flavourKinds(option)) {
    const count = slotCount(option, kind)
    out[kind] = evenSplit(kind, count, slotFlavours(option, kind))
  }
  return out
}

/** Ravnomjerna raspodjela po okusima u jedinicama (kutije gelova, komadi izotonika); jedna jedinica ide prvom okusu. */
export function evenSplit(kind: FlavourKind, count: number, flavours: Flavour[] = FLAVOURS[kind]): Record<string, number> {
  const unit = KIND_UNIT[kind]
  const units = Math.round(count / unit)
  const out: Record<string, number> = {}
  flavours.forEach((f, i) => {
    out[f.id] = units === 1 ? (i === 0 ? unit : 0) : (Math.floor(units / flavours.length) + (i < units % flavours.length ? 1 : 0)) * unit
  })
  return out
}

export function selectedCount(selection: Selection, kind: FlavourKind): number {
  return Object.values(selection[kind] ?? {}).reduce((a, b) => a + b, 0)
}

/** Ispunjen je kad za svaku vrstu zbroj odabranih komada odgovara paketu, a svaki okus je u cijelim jedinicama (kutije gelova). */
export function isSelectionComplete(option: BundleOption, selection: Selection): boolean {
  return flavourKinds(option).every((kind) => {
    const allowed = slotFlavours(option, kind).map((f) => f.id)
    return (
      selectedCount(selection, kind) === slotCount(option, kind) &&
      Object.entries(selection[kind] ?? {}).every(
        ([id, n]) => Number.isInteger(n) && n >= 0 && n % KIND_UNIT[kind] === 0 && (n === 0 || allowed.includes(id)),
      )
    )
  })
}

/** Šifra varijante u košarici: isti paket s istim okusima spaja se u jedan redak. */
export function variantId(option: BundleOption, selection: Selection, gift = 0): string {
  const parts = flavourKinds(option).map((kind) => {
    const picked = FLAVOURS[kind]
      .filter((f) => (selection[kind]?.[f.id] ?? 0) > 0)
      .map((f) => `${f.id}:${selection[kind]![f.id]}`)
      .join(',')
    return `${kind}=${picked}`
  })
  return [option.id, ...parts, ...(option.gifts && option.gifts.length > 1 ? [`gift=${gift}`] : [])].join('|')
}

export function flavourName(kind: FlavourKind, flavourId: string, locale: Locale): string {
  const f = FLAVOURS[kind].find((x) => x.id === flavourId)
  if (f?.name) return f.name[locale]
  const d = f ? getDeclaration(f.slug) : undefined
  return d?.flavour[locale] ?? flavourId
}

export function flavourColor(kind: FlavourKind, flavourId: string): string {
  const f = FLAVOURS[kind].find((x) => x.id === flavourId)
  const d = f ? getDeclaration(f.slug) : undefined
  return d?.flavourColor ?? '#ffb800'
}

/** Retci opisa paketa za košaricu i upit, npr. „Energetski gel 40 g × 10: Limun × 4, Naranča × 3, Malina × 3”. */
export function detailLines(option: BundleOption, selection: Selection, locale: Locale, gift = 0): string[] {
  const lines = option.slots.map((slot) => {
    const label = KIND_LABEL[slot.kind][locale]
    if (slot.kind === 'shaker') return slot.count > 1 ? `${label} × ${slot.count}` : label
    const kind = slot.kind
    const picked = FLAVOURS[kind].filter((f) => (selection[kind]?.[f.id] ?? 0) > 0)
    const flavours = picked
      .map((f) => (slot.count === 1 ? flavourName(kind, f.id, locale) : `${flavourName(kind, f.id, locale)} × ${selection[kind]![f.id]}`))
      .join(', ')
    return slot.count === 1 ? `${label}: ${flavours}` : `${label} × ${slot.count}: ${flavours}`
  })
  const g = option.gifts?.[gift] ?? option.gifts?.[0]
  if (g) lines.push(`${GIFT_WORD[locale]}: ${g[locale]}`)
  return lines
}

const GIFT_WORD: Record<Locale, string> = { hr: 'Poklon', en: 'Gift', de: 'Geschenk', sl: 'Darilo', pl: 'Prezent' }

/** Tekst poklona za karticu: „majica ili vrećica-ruksak”. */
export function giftLine(option: BundleOption, locale: Locale): string | null {
  if (!option.gifts?.length) return null
  return option.gifts.map((g) => g[locale]).join(` ${OR[locale]} `)
}

/** Cijena paketa kad bi se iste stavke kupile pojedinačno po službenom cjeniku. */
export function cjenikSumEur(option: BundleOption): number {
  return Math.round(
    option.slots.reduce((sum, s) => {
      const k = CJENIK_KEY[s.kind]
      return sum + (officialPriceFor(k.vrsta, k.okus, k.pakiranje) ?? 0) * s.count
    }, 0) * 100,
  ) / 100
}

/** Zbroj akcijskih cijena stavki; mora biti jednak cijeni paketa. */
export function packUnitSumEur(option: BundleOption): number {
  return Math.round(option.slots.reduce((sum, s) => sum + PACK_UNIT_EUR[s.kind] * s.count, 0) * 100) / 100
}

/** Sadržaj paketa bez okusa, za popis i opis stranice. */
export function contentsLine(option: BundleOption, locale: Locale): string {
  return option.slots.map((s) => (s.count > 1 ? `${KIND_LABEL[s.kind][locale]} × ${s.count}` : KIND_LABEL[s.kind][locale])).join(' · ')
}

const OR: Record<Locale, string> = { hr: 'ili', en: 'or', de: 'oder', sl: 'ali', pl: 'lub' }

const slotLine = (s: BundleSlot, locale: Locale) => (s.count > 1 ? `${KIND_LABEL[s.kind][locale]} × ${s.count}` : KIND_LABEL[s.kind][locale])

/**
 * Redci sadržaja za karticu: što je zajedničko svim izvedbama, a ono što se razlikuje spojeno s „ili”
 * (npr. „Energetski gel 40 g × 20 ili Izotonik 500 g × 2”).
 */
export function cardLines(bundle: Bundle, locale: Locale): string[] {
  if (bundle.options.length === 1) return bundle.options[0].slots.map((s) => slotLine(s, locale))
  const key = (s: BundleSlot) => `${s.kind}:${s.count}`
  const common = bundle.options[0].slots.filter((s) => bundle.options.every((o) => o.slots.some((x) => key(x) === key(s))))
  const variable = bundle.options.map((o) => o.slots.filter((s) => !common.some((c) => key(c) === key(s))).map((s) => slotLine(s, locale)).join(', '))
  return [variable.join(` ${OR[locale]} `), ...common.map((s) => slotLine(s, locale))]
}
