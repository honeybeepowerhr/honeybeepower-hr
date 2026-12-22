import Link from 'next/link'
import Image from 'next/image'
import type { Locale } from '@/types'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHead } from '@/components/shop/PageHead'
import { FirBranch } from '@/components/shop/Deco'
import { IMAGE_RATIOS } from '@/lib/image-ratios'
import { LEGAL_ENTITY } from '@/lib/cjenik-data'
import { MANUFACTURER } from '@/lib/declarations'

export const revalidate = 3600

const SHELF = [
  { file: 'proteincokolada700g-v3', h: 70, left: 58, z: 0 },
  { file: 'isonaranca-prednja-v3', h: 55, left: 32, z: 1 },
  { file: 'gelmalina-prednja', h: 56, left: 13, z: 2 },
]

type T5 = Record<Locale, string>

const C = {
  title: { hr: 'Naša priča', en: 'Our story', de: 'Unsere Geschichte', sl: 'Naša zgodba', pl: 'Nasza historia' },
  metaTitle: { hr: 'Naša priča: od Baranówa do Našica', en: 'Our story: from Baranów to Našice', de: 'Unsere Geschichte: von Baranów nach Našice', sl: 'Naša zgodba: od Baranówa do Našic', pl: 'Nasza historia: z Baranowa do Našic' },
  meta: {
    hr: 'Honey Bee Power proizvodi P.P.H. APIMAR iz Baranówa u Poljskoj, od meda s poljskih pčelinjaka. Planet Bio iz Našica je distributer za Hrvatsku.',
    en: 'Honey Bee Power is made by P.P.H. APIMAR in Baranów, Poland, from honey from Polish apiaries. Planet Bio in Našice is the distributor for Croatia.',
    de: 'Honey Bee Power wird von P.P.H. APIMAR in Baranów (Polen) aus Honig polnischer Imkereien hergestellt. Planet Bio aus Našice vertreibt in Kroatien.',
    sl: 'Honey Bee Power izdeluje P.P.H. APIMAR iz Baranówa na Poljskem iz medu s poljskih čebelnjakov. Planet Bio iz Našic je distributer za Hrvaško.',
    pl: 'Honey Bee Power produkuje P.P.H. APIMAR z Baranowa z miodu z polskich pasiek. Planet Bio z Našic jest dystrybutorem w Chorwacji.',
  },
  lead: {
    hr: 'Honey Bee Power je brend poljskog proizvođača. Mi smo Planet Bio, mali obrt iz Našica, i te proizvode donosimo u Hrvatsku.',
    en: 'Honey Bee Power is a brand of a Polish producer. We are Planet Bio, a small business in Našice, and we bring those products to Croatia.',
    de: 'Honey Bee Power ist eine Marke eines polnischen Herstellers. Wir sind Planet Bio, ein kleiner Betrieb aus Našice, und bringen die Produkte nach Kroatien.',
    sl: 'Honey Bee Power je blagovna znamka poljskega proizvajalca. Mi smo Planet Bio, majhna obrt iz Našic, in te izdelke prinašamo na Hrvaško.',
    pl: 'Honey Bee Power to marka polskiego producenta. My jesteśmy Planet Bio, małą firmą z Našic, i sprowadzamy te produkty do Chorwacji.',
  },
  makerTitle: { hr: 'Proizvođač', en: 'Producer', de: 'Hersteller', sl: 'Proizvajalec', pl: 'Producent' },
  makerText: {
    hr: 'Gelove, izotonike i whey proizvodi P.P.H. APIMAR iz Baranówa u Poljskoj. Gelovi su od višecvjetnog meda s poljskih pčelinjaka, uz liofilizirano voće, ekstrakt guarane i morsku sol; na pakiranju izotonika piše „Poljski proizvod”. Više o proizvođaču na honeybeepower.pl.',
    en: 'The gels, isotonic drinks and whey are made by P.P.H. APIMAR in Baranów, Poland. The gels are made from multifloral honey from Polish apiaries, with freeze-dried fruit, guarana extract and sea salt; the isotonic pack says “Polish product”. More about the producer at honeybeepower.pl.',
    de: 'Gels, isotonische Getränke und Whey stellt P.P.H. APIMAR in Baranów (Polen) her. Die Gels bestehen aus Mehrblütenhonig polnischer Imkereien, gefriergetrockneten Früchten, Guaranaextrakt und Meersalz; auf der Isotonic-Packung steht „Polnisches Produkt“. Mehr unter honeybeepower.pl.',
    sl: 'Gele, izotonike in whey izdeluje P.P.H. APIMAR iz Baranówa na Poljskem. Geli so iz večcvetnega medu s poljskih čebelnjakov, z liofiliziranim sadjem, izvlečkom guarane in morsko soljo; na embalaži izotonika piše „Poljski izdelek”. Več o proizvajalcu na honeybeepower.pl.',
    pl: 'Żele, izotoniki i whey produkuje P.P.H. APIMAR z Baranowa. Żele powstają z miodu wielokwiatowego z polskich pasiek, z liofilizowanymi owocami, ekstraktem z guarany i solą morską; na opakowaniu izotoniku widnieje „Produkt polski”. Więcej na honeybeepower.pl.',
  },
  usTitle: { hr: 'Distributer za Hrvatsku', en: 'Distributor for Croatia', de: 'Vertrieb in Kroatien', sl: 'Distributer za Hrvaško', pl: 'Dystrybutor w Chorwacji' },
  usText: {
    hr: 'Planet Bio je obrt iz Našica. Proizvode držimo u skladištu u Krndijskoj 4 i šaljemo ih po Hrvatskoj, obično za 1–3 radna dana nakon potvrde narudžbe. Na promo pultu bili smo i na Vukovarskom maratonu.',
    en: 'Planet Bio is a small business in Našice. We keep the products in our warehouse at Krndijska 4 and ship them across Croatia, usually within 1–3 working days of order confirmation. We also had a promo stand at the Vukovar marathon.',
    de: 'Planet Bio ist ein Gewerbebetrieb aus Našice. Wir lagern die Produkte in der Krndijska 4 und versenden sie in ganz Kroatien, meist innerhalb von 1–3 Werktagen nach Bestätigung. Beim Vukovar-Marathon waren wir mit einem Promostand dabei.',
    sl: 'Planet Bio je obrt iz Našic. Izdelke hranimo v skladišču na Krndijski 4 in jih pošiljamo po Hrvaški, običajno v 1–3 delovnih dneh po potrditvi naročila. S stojnico smo bili tudi na vukovarskem maratonu.',
    pl: 'Planet Bio to firma z Našic. Produkty trzymamy w magazynie przy Krndijska 4 i wysyłamy je po Chorwacji, zwykle w ciągu 1–3 dni roboczych od potwierdzenia zamówienia. Mieliśmy też stoisko na maratonie w Vukovarze.',
  },
  orderTitle: { hr: 'Kako se naručuje', en: 'How ordering works', de: 'So wird bestellt', sl: 'Kako naročiš', pl: 'Jak zamawiać' },
  orderText: {
    hr: 'Na stranici nema plaćanja. Složiš košaricu, pošalješ je WhatsAppom ili e-mailom, a mi se javimo s potvrdom, cijenom dostave i načinom plaćanja (pouzeće ili virman). Klubovi i trgovine šalju B2B upit.',
    en: 'There is no payment on the website. You fill the basket, send it by WhatsApp or e-mail, and we reply with a confirmation, the shipping cost and payment options (cash on delivery or bank transfer). Clubs and shops send a B2B enquiry.',
    de: 'Auf der Website wird nichts bezahlt. Du stellst den Warenkorb zusammen und sendest ihn per WhatsApp oder E-Mail; wir melden uns mit Bestätigung, Versandkosten und Zahlungsart (Nachnahme oder Überweisung). Vereine und Geschäfte senden eine B2B-Anfrage.',
    sl: 'Na strani ni plačila. Sestaviš košarico, jo pošlješ prek WhatsAppa ali e-pošte, mi pa se oglasimo s potrditvijo, ceno dostave in načinom plačila (po povzetju ali z nakazilom). Klubi in trgovine pošljejo B2B povpraševanje.',
    pl: 'Na stronie nie ma płatności. Kompletujesz koszyk, wysyłasz go przez WhatsApp lub e-mail, a my odpowiadamy z potwierdzeniem, kosztem dostawy i formą płatności (za pobraniem lub przelewem). Kluby i sklepy wysyłają zapytanie B2B.',
  },
  products: { hr: 'Pogledaj proizvode', en: 'See the products', de: 'Produkte ansehen', sl: 'Oglej si izdelke', pl: 'Zobacz produkty' },
  b2b: { hr: 'Za klubove i trgovine', en: 'For clubs and shops', de: 'Für Vereine und Geschäfte', sl: 'Za klube in trgovine', pl: 'Dla klubów i sklepów' },
} satisfies Record<string, T5>

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  return pageMetadata({ locale, path: '/o-nama', title: C.metaTitle[locale], description: C.meta[locale], image: '/images/og/prica.jpg' })
}

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <>
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: C.title[locale], url: localeUrl(locale, '/o-nama') },
      ])} />
      <div className="frame page grid items-start gap-x-17 gap-y-9 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <PageHead locale={locale} title={C.title[locale]} lead={C.lead[locale]} />
          {[
            { title: C.makerTitle[locale], text: C.makerText[locale], note: `${MANUFACTURER.name}, ${MANUFACTURER.address}` },
            { title: C.usTitle[locale], text: C.usText[locale], note: `${LEGAL_ENTITY.nazivTvrtke}, ${LEGAL_ENTITY.adresa}, ${LEGAL_ENTITY.postanskiBroj} ${LEGAL_ENTITY.grad}` },
            { title: C.orderTitle[locale], text: C.orderText[locale] },
          ].map((x) => (
            <section key={x.title} className="mt-9">
              <h2 className="h2">{x.title}</h2>
              <p className="mt-2.5">{x.text}</p>
              {x.note && <p className="t-small mt-2 text-muted">{x.note}</p>}
            </section>
          ))}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`${prefix}/proizvodi`} className="btn">{C.products[locale]}</Link>
            <Link href={`${prefix}/b2b`} className="btn btn-line">{C.b2b[locale]}</Link>
          </div>
        </div>
        <div className="plane-g relative h-80 overflow-hidden rounded-xl lg:mt-29 lg:h-[27rem]" aria-hidden="true">
          <FirBranch />
          {SHELF.map((x) => {
            const src = `/images/products-web/${x.file}.webp`
            const ratio = IMAGE_RATIOS[src]
            return (
              <Image
                key={x.file}
                src={src}
                alt=""
                width={Math.round(700 * ratio)}
                height={700}
                quality={90}
                priority
                sizes="(min-width: 1024px) 220px, 40vw"
                className="absolute bottom-[11%] w-auto max-w-none drop-shadow-[0_12px_12px_rgb(0_0_0/0.45)]"
                style={{ height: `${x.h}%`, left: `${x.left}%`, zIndex: x.z, aspectRatio: String(ratio) }}
              />
            )
          })}
        </div>
      </div>
    </>
  )
}
