import { Fragment } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import type { Locale } from '@/types'
import { SPORT_PAGES, SOURCES, getSportPage } from '@/lib/sports-data'
import { KIND_CATEGORY, SPORTS, l } from '@/lib/product-content'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqList } from '@/components/site/FaqList'
import { PageHead } from '@/components/shop/PageHead'
import { ProductCard, cardData } from '@/components/shop/ProductCard'
import { REAL_PRODUCTS } from '@/lib/products-data'
import { isGelPack } from '@/lib/declarations'
import { nb } from '@/lib/shop'

export const revalidate = 3600

const L = {
  sport: { hr: 'Sport', en: 'Sport', de: 'Sport', sl: 'Šport', pl: 'Sport' },
  products: { hr: 'Proizvodi za ovaj sport', en: 'Products for this sport', de: 'Produkte für diesen Sport', sl: 'Izdelki za ta šport', pl: 'Produkty do tego sportu' },
  calcTitle: { hr: 'Ugljikohidrati za oporavak', en: 'Carbohydrate for recovery', de: 'Kohlenhydrate zur Erholung', sl: 'Ogljikovi hidrati za obnovo', pl: 'Węglowodany na regenerację' },
  calcText: { hr: 'Upiši tjelesnu težinu i vidi koliko ugljikohidrata trebaš u prva 4 sata nakon napora, prema uvjetu iz odobrene tvrdnje.', en: 'Enter your body weight and see how much carbohydrate you need in the first 4 hours after exercise, following the condition of the authorised claim.', de: 'Körpergewicht eingeben und sehen, wie viele Kohlenhydrate du in den ersten 4 Stunden nach der Belastung brauchst, gemäß der zugelassenen Angabe.', sl: 'Vpiši telesno maso in poglej, koliko ogljikovih hidratov potrebuješ v prvih 4 urah po naporu, po pogoju odobrene trditve.', pl: 'Wpisz masę ciała i zobacz, ile węglowodanów potrzebujesz w ciągu 4 godzin po wysiłku, zgodnie z warunkiem dopuszczonego oświadczenia.' },
  calcCta: { hr: 'Izračunaj oporavak', en: 'Calculate recovery', de: 'Erholung berechnen', sl: 'Izračunaj obnovo', pl: 'Oblicz regenerację' },
  faq: { hr: 'Česta pitanja', en: 'Questions', de: 'Häufige Fragen', sl: 'Pogosta vprašanja', pl: 'Częste pytania' },
  sources: { hr: 'Izvori', en: 'Sources', de: 'Quellen', sl: 'Viri', pl: 'Źródła' },
  other: { hr: 'Drugi sportovi', en: 'Other sports', de: 'Andere Sportarten', sl: 'Drugi športi', pl: 'Inne sporty' },
  note: { hr: 'Ovo je opća smjernica, a ne medicinski ni prehrambeni savjet. Novu prehranu prvo isprobaj na treningu.', en: 'This is general guidance, not medical or nutritional advice. Try new food in training first.', de: 'Dies ist eine allgemeine Orientierung, keine medizinische oder Ernährungsberatung. Neues zuerst im Training testen.', sl: 'To je splošna smernica in ne zdravniški ali prehranski nasvet. Novo prehrano najprej preizkusi na treningu.', pl: 'To ogólna wskazówka, a nie porada medyczna ani żywieniowa. Nowe jedzenie najpierw sprawdź na treningu.' },
} satisfies Record<string, Record<Locale, string>>

export function generateStaticParams() {
  return SPORT_PAGES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const page = getSportPage(slug)
  if (!page) return {}
  return pageMetadata({
    locale,
    path: `/sport/${slug}`,
    title: l(page.metaTitle, locale),
    description: l(page.metaDescription, locale),
    image: '/images/og/sport.jpg',
  })
}

export default async function SportPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const page = getSportPage(slug)
  if (!page) notFound()
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const title = l(page.title, locale)
  // po vrsti jedan proizvod, pa dopuna do četiri drugim okusima istih vrsta
  const byKind = page.products.map((k) => REAL_PRODUCTS.filter((p) => p.category === KIND_CATEGORY[k] && !isGelPack(p.slug)))
  const products = [0, 1, 2, 3].flatMap((i) => byKind.flatMap((list) => list[i] ?? [])).slice(0, 4)

  return (
    <article>
      <JsonLd
        schema={buildBreadcrumbSchema([
          { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
          { name: L.sport[locale], url: localeUrl(locale, `/sport/${slug}`) },
          { name: title, url: localeUrl(locale, `/sport/${slug}`) },
        ])}
      />
      <JsonLd schema={buildFAQPageSchema(page.faq.map((f, i) => ({ _key: String(i), question: f.q, answer: f.a })), locale)} />
      <div className="frame page">
        <PageHead locale={locale} title={title} lead={nb(l(page.lead, locale))} />

        <div className="mt-8 grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,44rem)_1fr]">
          <div className="prose [&>h2:first-child]:mt-0">
            {page.sections.map((x, i) => (
              <Fragment key={i}>
                <h2>{l(x.title, locale)}</h2>
                <p>{nb(l(x.body, locale))}</p>
              </Fragment>
            ))}
          </div>
          <aside className="box" aria-labelledby="kalkulator-title">
            <h2 id="kalkulator-title" className="h3">{L.calcTitle[locale]}</h2>
            <p className="mt-2.5">{L.calcText[locale]}</p>
            <Link href={`${prefix}/oporavak-nakon-treninga`} className="btn mt-5 w-full">{L.calcCta[locale]}</Link>
          </aside>
        </div>

        <section className="block-gap" aria-labelledby="proizvodi-title">
          <h2 id="proizvodi-title" className="h2 mb-5">{L.products[locale]}</h2>
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 lg:grid-cols-4 lg:gap-x-6">
            {products.map((p, i) => (
              <li key={p.slug}><ProductCard card={cardData(p, locale)} green={i % 2 === 1} /></li>
            ))}
          </ul>
        </section>

        <div className="block-gap grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,44rem)_1fr]">
          <div>
            <section aria-labelledby="faq-sport">
              <h2 id="faq-sport" className="h3 mb-4">{L.faq[locale]}</h2>
              <FaqList items={page.faq.map((f) => ({ q: l(f.q, locale), a: nb(l(f.a, locale)) }))} />
            </section>
            <section className="mt-10" aria-labelledby="izvori-sport">
              <h2 id="izvori-sport" className="h3 mb-3">{L.sources[locale]}</h2>
              <ol className="t-small list-decimal space-y-1 pl-5 text-muted">
                {SOURCES.map((s) => (
                  <li key={s.url}><a href={s.url} className="link" rel="noopener" target="_blank">{s.label}</a></li>
                ))}
              </ol>
              <p className="t-small mt-4 text-muted">{L.note[locale]}</p>
            </section>
          </div>
          <nav aria-labelledby="drugi-sportovi">
            <h2 id="drugi-sportovi" className="h3 mb-4">{L.other[locale]}</h2>
            <ul className="flex flex-wrap gap-2.5">
              {SPORTS.filter((s) => s.slug !== slug).map((s) => (
                <li key={s.slug}><Link href={`${prefix}/sport/${s.slug}`} className="opt">{s.name[locale]}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </article>
  )
}
