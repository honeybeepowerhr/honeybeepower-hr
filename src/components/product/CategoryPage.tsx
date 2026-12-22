import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import type { L10n } from '@/lib/declarations'
import { REAL_PRODUCTS } from '@/lib/products-data'
import { formatNumber, getDeclaration, isGelPack, WHEY_PROTEIN_PER_33G } from '@/lib/declarations'
import { formatEur, officialPriceEur, officialPriceFor } from '@/lib/prices'
import { nb } from '@/lib/shop'
import { PageHead } from '@/components/shop/PageHead'
import { ProductCard, cardData } from '@/components/shop/ProductCard'
import { PRODUCT_FAQ, SPORTS, SPORTS_BY_KIND, kindForCategory, l } from '@/lib/product-content'
import { FaqList } from '@/components/site/FaqList'

const T = (hr: string, en: string, de: string, sl: string, pl: string): L10n => ({ hr, en, de, sl, pl })

export const CATEGORY_COPY: Record<string, { title: L10n; lead: L10n; meta: L10n; column: L10n }> = {
  'energetski-gelovi': {
    title: T('Energetski gelovi', 'Energy gels', 'Energiegels', 'Energijski geli', 'Żele energetyczne'),
    lead: T(
      'Tri okusa, gel od 40 g. Višecvjetni med (91–95,5 %), liofilizirano voće, ekstrakt sjemenki guarane i, kod limuna i naranče, morska sol. Prema deklaraciji uzima se 1 obrok nakon vježbanja ili napora.',
      'Three flavours, a 40 g gel. Multifloral honey (91–95.5%), freeze-dried fruit, guarana seed extract and, in lemon and orange, sea salt. According to the label, take 1 serving after exercise or exertion.',
      'Drei Sorten, ein 40-g-Gel. Mehrblütenhonig (91–95,5 %), gefriergetrocknete Früchte, Guaranasamenextrakt und bei Zitrone und Orange Meersalz. Laut Etikett 1 Portion nach dem Training oder der Belastung.',
      'Trije okusi, gel 40 g. Večcvetni med (91–95,5 %), liofilizirano sadje, izvleček semen guarane in pri limoni in pomaranči morska sol. Po deklaraciji se uživa 1 obrok po vadbi ali naporu.',
      'Trzy smaki, żel 40 g. Miód wielokwiatowy (91–95,5%), liofilizowane owoce, ekstrakt z nasion guarany i, w cytrynowym i pomarańczowym, sól morska. Według etykiety 1 porcja po ćwiczeniach lub wysiłku.',
    ),
    meta: T(
      'Energetski gelovi od 40 g od višecvjetnog meda i liofiliziranog voća: limun, naranča, malina. 29–32,8 g ugljikohidrata, 2,00 € po vrećici.',
      '40 g energy gels made from multifloral honey and freeze-dried fruit: lemon, orange, raspberry. 29–32.8 g carbohydrate, €2.00 per sachet.',
      'Energiegels à 40 g aus Mehrblütenhonig und gefriergetrockneten Früchten: Zitrone, Orange, Himbeere. 29–32,8 g Kohlenhydrate, 2,00 € pro Beutel.',
      'Energijski geli 40 g iz večcvetnega medu in liofiliziranega sadja: limona, pomaranča, malina. 29–32,8 g ogljikovih hidratov, 2,00 € na vrečko.',
      'Żele energetyczne 40 g z miodu wielokwiatowego i liofilizowanych owoców: cytryna, pomarańcza, malina. 29–32,8 g węglowodanów, 2,00 € za saszetkę.',
    ),
    column: T('Ugljikohidrata u 40 g', 'Carbohydrate in 40 g', 'Kohlenhydrate in 40 g', 'Ogljikovi hidrati v 40 g', 'Węglowodany w 40 g'),
  },
  'izotonicki-napitci': {
    title: T('Izotonični napitci', 'Isotonic drinks', 'Isotonische Getränke', 'Izotonični napitki', 'Napoje izotoniczne'),
    lead: T(
      'Prah za napitak u posudi od 500 g ili vrećici od 15 g, okusi limun i naranča. Na 100 g praha 90 g ugljikohidrata, od toga 5,5 g šećera.',
      'Drink powder in a 500 g tub or a 15 g sachet, lemon and orange. Per 100 g of powder, 90 g carbohydrate, of which 5.5 g sugars.',
      'Getränkepulver in der 500-g-Dose oder im 15-g-Beutel, Zitrone und Orange. Pro 100 g Pulver 90 g Kohlenhydrate, davon 5,5 g Zucker.',
      'Prašek za napitek v embalaži 500 g ali vrečki 15 g, okusa limona in pomaranča. Na 100 g praška 90 g ogljikovih hidratov, od tega 5,5 g sladkorjev.',
      'Proszek do napoju w opakowaniu 500 g lub saszetce 15 g, cytryna i pomarańcza. Na 100 g proszku 90 g węglowodanów, w tym 5,5 g cukrów.',
    ),
    meta: T(
      'Izotonični napitak u prahu Honey Bee Power, limun i naranča: 500 g za 8,00 €, vrećica od 15 g za 1,40 €. 13,5 g ugljikohidrata u porciji.',
      'Honey Bee Power isotonic drink powder, lemon and orange: 500 g for €8.00, 15 g sachet for €1.40. 13.5 g carbohydrate per serving.',
      'Honey Bee Power isotonisches Getränkepulver, Zitrone und Orange: 500 g für 8,00 €, 15-g-Beutel für 1,40 €. 13,5 g Kohlenhydrate pro Portion.',
      'Izotonični napitek v prahu Honey Bee Power, limona in pomaranča: 500 g za 8,00 €, vrečka 15 g za 1,40 €. 13,5 g ogljikovih hidratov v obroku.',
      'Napój izotoniczny w proszku Honey Bee Power, cytryna i pomarańcza: 500 g za 8,00 €, saszetka 15 g za 1,40 €. 13,5 g węglowodanów w porcji.',
    ),
    column: T('Ugljikohidrata u 15 g', 'Carbohydrate in 15 g', 'Kohlenhydrate in 15 g', 'Ogljikovi hidrati v 15 g', 'Węglowodany w 15 g'),
  },
  'whey-proteini': {
    title: T('Whey proteini', 'Whey protein', 'Whey Protein', 'Whey beljakovine', 'Białko serwatkowe'),
    lead: T(
      'Whey protein sa sušenim medom (6 %) i stevijom, tri okusa, posuda od 700 g. Oko 22 g proteina u porciji. Sadrži mlijeko.',
      'Whey protein with dried honey (6%) and stevia, three flavours, 700 g tub. About 22 g of protein per serving. Contains milk.',
      'Whey Protein mit getrocknetem Honig (6 %) und Stevia, drei Sorten, 700-g-Dose. Etwa 22 g Protein pro Portion. Enthält Milch.',
      'Whey protein s sušenim medom (6 %) in stevio, trije okusi, embalaža 700 g. Približno 22 g beljakovin v obroku. Vsebuje mleko.',
      'Białko serwatkowe z suszonym miodem (6%) i stewią, trzy smaki, opakowanie 700 g. Około 22 g białka w porcji. Zawiera mleko.',
    ),
    meta: T(
      'Whey protein Honey Bee Power sa sušenim medom i stevijom: lješnjak-čokolada, banana-vanilija, jagoda-šlag. 700 g za 39,00 €. Sadrži mlijeko.',
      'Honey Bee Power whey protein with dried honey and stevia: hazelnut-chocolate, banana-vanilla, strawberry-cream. 700 g for €39.00. Contains milk.',
      'Honey Bee Power Whey Protein mit getrocknetem Honig und Stevia: Haselnuss-Schokolade, Banane-Vanille, Erdbeere-Sahne. 700 g für 39,00 €.',
      'Whey protein Honey Bee Power s sušenim medom in stevio: lešnik-čokolada, banana-vanilija, jagoda-smetana. 700 g za 39,00 €. Vsebuje mleko.',
      'Białko Honey Bee Power z suszonym miodem i stewią: orzech z czekoladą, banan z wanilią, truskawka ze śmietaną. 700 g za 39,00 €.',
    ),
    column: T('Proteina u 33 g', 'Protein in 33 g', 'Protein in 33 g', 'Beljakovine v 33 g', 'Białko w 33 g'),
  },
}

const LABELS = {
  flavour: T('Okus', 'Flavour', 'Sorte', 'Okus', 'Smak'),
  price: T('Cijena', 'Price', 'Preis', 'Cena', 'Cena'),
  compare: T('Usporedba okusa', 'Flavours compared', 'Sorten im Vergleich', 'Primerjava okusov', 'Porównanie smaków'),
  guides: T('Vodiči', 'Guides', 'Ratgeber', 'Vodniki', 'Poradniki'),
  guidesLead: T('Savjeti o prehrani za trening i oporavak, s izvorima.', 'Nutrition advice for training and recovery, with sources.', 'Ernährungstipps für Training und Erholung, mit Quellen.', 'Nasveti o prehrani za trening in obnovo, z viri.', 'Porady żywieniowe na trening i regenerację, ze źródłami.'),
  sports: T('Za koji sport', 'For which sport', 'Für welchen Sport', 'Za kateri šport', 'Dla jakiego sportu'),
  faq: T('Česta pitanja', 'Questions', 'Häufige Fragen', 'Pogosta vprašanja', 'Częste pytania'),
}

export async function CategoryPage({ category, locale }: { category: string; locale: Locale }) {
  const tp = await getTranslations({ locale, namespace: 'productPage' })
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const copy = CATEGORY_COPY[category]
  const kind = kindForCategory(category)
  const products = REAL_PRODUCTS.filter((p) => p.category === category)
  const singles = products.filter((p) => !isGelPack(p.slug) && !p.slug.includes('shaker'))

  const figureFor = (slug: string) => {
    const d = getDeclaration(slug)
    if (kind === 'gel' && d?.perServing) return `${formatNumber(d.perServing.carbohydrates, locale)} g`
    if (kind === 'isotonic') return `${formatNumber(13.5, locale)} g`
    if (kind === 'whey') return `${formatNumber(Math.round((WHEY_PROTEIN_PER_33G[slug] ?? 22) * 10) / 10, locale)} g`
    return '—'
  }

  return (
    <div className="frame page">
      <PageHead locale={locale} title={l(copy.title, locale)} lead={l(copy.lead, locale)} trail={[{ label: tp('products'), href: `${prefix}/proizvodi` }]} />

      <ul className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 lg:gap-x-6 lg:gap-y-10" aria-label={l(copy.title, locale)}>
        {[...singles, ...products.filter((p) => isGelPack(p.slug))].map((p, i) => (
          <li key={p.slug}><ProductCard card={cardData(p, locale)} green={i % 2 === 1} /></li>
        ))}
      </ul>

      <section className="block-gap" aria-labelledby="usporedba-title">
        <h2 id="usporedba-title" className="h2 mb-5">{l(LABELS.compare, locale)}</h2>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">{l(LABELS.flavour, locale)}</th>
              <th scope="col" className="num whitespace-normal!">{l(copy.column, locale)}</th>
              <th scope="col" className="num">{l(LABELS.price, locale)}</th>
            </tr>
          </thead>
          <tbody>
            {singles.map((p) => {
              const d = getDeclaration(p.slug)
              const price = officialPriceEur(p.slug)
              return (
                <tr key={p.slug}>
                  <th scope="row">
                    <Link href={`${prefix}/proizvodi/${p.slug}`} className="link font-semibold">{d ? d.flavour[locale] : p.variants[0].flavour}</Link>
                    {d?.ingredients && kind === 'gel' && <span className="t-small block text-muted">{nb(d.ingredients[locale])}</span>}
                  </th>
                  <td className="num">{nb(figureFor(p.slug))}</td>
                  <td className="num">{price !== null ? formatEur(price, locale) : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>

      <div className="block-gap grid gap-x-16 gap-y-12 lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="cat-faq-title">
          <h2 id="cat-faq-title" className="h2 mb-5">{l(LABELS.faq, locale)}</h2>
          <FaqList
            items={PRODUCT_FAQ[kind].slice(0, 4).map((f) => ({
              q: l(f.q, locale),
              a: nb(l(f.a, locale)).replace('{price}', formatEur(officialPriceFor('Instant izotonik', 'LIMUN', '15 g') ?? 0, locale)),
            }))}
          />
        </section>
        <section aria-labelledby="cat-sport-title">
          <h2 id="cat-sport-title" className="h2 mb-5">{l(LABELS.sports, locale)}</h2>
          <ul className="flex flex-wrap gap-2.5">
            {SPORTS.filter((s) => SPORTS_BY_KIND[kind].includes(s.slug)).map((s) => (
              <li key={s.slug}>
                <Link href={`${prefix}/sport/${s.slug}`} className="opt">{s.name[locale]}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-muted">
            {l(LABELS.guidesLead, locale)}{' '}
            <Link href={`${prefix}/vodici`} className="more">{l(LABELS.guides, locale)}</Link>
          </p>
        </section>
      </div>
    </div>
  )
}
