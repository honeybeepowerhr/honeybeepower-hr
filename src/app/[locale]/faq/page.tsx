import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { FaqList } from '@/components/site/FaqList'
import { PageHead } from '@/components/shop/PageHead'
import { nb } from '@/lib/shop'
import { PRODUCT_FAQ, l } from '@/lib/product-content'
import { formatEur, officialPriceFor } from '@/lib/prices'

export const revalidate = 3600

const C = {
  title: { hr: 'Česta pitanja', en: 'Questions', de: 'Häufige Fragen', sl: 'Pogosta vprašanja', pl: 'Częste pytania' },
  meta: {
    hr: 'Odgovori o Honey Bee Power gelovima, kofeinu, izotoniku i wheyju, narudžbi na upit, dostavi iz Našica i suradnji s klubovima. Samo podaci s deklaracija.',
    en: 'Answers about Honey Bee Power gels, caffeine, isotonic drinks and whey, ordering by enquiry, shipping from Našice and club partnerships.',
    de: 'Antworten zu Honey Bee Power Gels, Koffein, Isotonic und Whey, Bestellung per Anfrage, Versand aus Našice und Vereinen.',
    sl: 'Odgovori o gelih Honey Bee Power, kofeinu, izotoniku in whey proteinu, naročilu s povpraševanjem, dostavi iz Našic in klubih.',
    pl: 'Odpowiedzi o żelach Honey Bee Power, kofeinie, izotoniku i whey, zamawianiu, dostawie z Našic i współpracy z klubami.',
  },
  general: { hr: 'Narudžba i dostava', en: 'Ordering and shipping', de: 'Bestellung und Versand', sl: 'Naročilo in dostava', pl: 'Zamówienie i dostawa' },
  gel: { hr: 'Energetski gel', en: 'Energy gel', de: 'Energiegel', sl: 'Energijski gel', pl: 'Żel energetyczny' },
  iso: { hr: 'Izotonični napitak', en: 'Isotonic drink', de: 'Isotonisches Getränk', sl: 'Izotonični napitek', pl: 'Napój izotoniczny' },
  whey: { hr: 'Whey protein', en: 'Whey protein', de: 'Whey Protein', sl: 'Whey protein', pl: 'Białko serwatkowe' },
} satisfies Record<string, Record<Locale, string>>

function todo(text: string) {
  return text.replace(/\s*\[UPIŠI:[^\]]*\]/g, '')
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  return pageMetadata({ locale, path: '/faq', title: `${C.title[locale]} · Honey Bee Power`, description: C.meta[locale] })
}

export default async function FaqPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home.faq' })
  const isoPrice = officialPriceFor('Instant izotonik', 'LIMUN', '15 g')

  const general = [4, 5, 6].map((i) => ({ q: t(`q${i}`), a: t.markup(`a${i}`, { todo: (c) => c }) }))
  const groups = [
    { id: 'faq-narudzba', title: C.general[locale], items: general.map((f) => ({ q: f.q, a: <>{nb(todo(f.a))}</>, plain: f.a })) },
    ...(['gel', 'isotonic', 'whey'] as const).map((k) => ({
      id: `faq-${k}`,
      title: C[k === 'isotonic' ? 'iso' : k][locale],
      items: PRODUCT_FAQ[k].map((f) => {
        const a = l(f.a, locale).replace('{price}', formatEur((k === 'isotonic' ? isoPrice : null) ?? 0, locale))
        return { q: l(f.q, locale), a: <>{nb(todo(a))}</>, plain: a }
      }),
    })),
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((g) => g.items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.plain } }))),
  }

  return (
    <>
      <JsonLd schema={schema} />
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: C.title[locale], url: localeUrl(locale, '/faq') },
      ])} />
      <div className="frame page">
        <PageHead locale={locale} title={C.title[locale]} />
        <div className="max-w-[52rem]">
          {groups.map((g) => (
            <section key={g.id} className="mt-10" aria-labelledby={g.id}>
              <h2 id={g.id} className="h3 mb-4">{g.title}</h2>
              <FaqList items={g.items.map((i) => ({ q: i.q, a: i.a }))} />
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
