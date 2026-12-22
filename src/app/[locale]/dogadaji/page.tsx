import Link from 'next/link'
import Image from 'next/image'
import type { Locale } from '@/types'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { PageHead } from '@/components/shop/PageHead'
import { EVENT_KINDS, EVENT_PHOTOS } from '@/lib/gallery-data'

export const revalidate = 3600

/** Fotografije na ovoj stranici; ostale su u galeriji. */
const PHOTOS = [11, 12, 21, 13]

type T5 = Record<Locale, string>

const C = {
  title: { hr: 'Događaji', en: 'Events', de: 'Veranstaltungen', sl: 'Dogodki', pl: 'Wydarzenia' },
  metaTitle: { hr: 'Događaji: Honey Bee Power na utrkama', en: 'Events: Honey Bee Power at races', de: 'Veranstaltungen: Honey Bee Power bei Rennen', sl: 'Dogodki: Honey Bee Power na tekmah', pl: 'Wydarzenia: Honey Bee Power na zawodach' },
  meta: { hr: 'Honey Bee Power na utrkama, treninzima i utakmicama: promo pult na Vukovarskom maratonu i fotografije s događaja. Popis događaja s datumima uskoro.', en: 'Honey Bee Power at races, training sessions and matches: a promo stand at the Vukovar marathon and photos from events. Dated event list coming soon.', de: 'Honey Bee Power bei Rennen, Trainings und Spielen: Promostand beim Vukovar-Marathon und Fotos. Terminliste folgt.', sl: 'Honey Bee Power na tekmah, treningih in srečanjih: stojnica na vukovarskem maratonu in fotografije. Seznam z datumi kmalu.', pl: 'Honey Bee Power na zawodach, treningach i meczach: stoisko na maratonie w Vukovarze i zdjęcia. Lista z datami wkrótce.' },
  lead: { hr: 'Promo pult na Vukovarskom maratonu, treninzi i utakmice. Fotografije su s naših događaja.', en: 'A promo stand at the Vukovar marathon, training sessions and matches. The photos are from our events.', de: 'Ein Promostand beim Vukovar-Marathon, Trainings und Spiele. Die Fotos stammen von unseren Veranstaltungen.', sl: 'Stojnica na vukovarskem maratonu, treningi in tekme. Fotografije so z naših dogodkov.', pl: 'Stoisko na maratonie w Vukovarze, treningi i mecze. Zdjęcia pochodzą z naszych wydarzeń.' },
  upcoming: { hr: 'Sljedeći događaji', en: 'Upcoming events', de: 'Nächste Termine', sl: 'Prihodnji dogodki', pl: 'Najbliższe wydarzenia' },
  empty: { hr: 'Popis događaja s datumima i mjestima objavit ćemo čim bude potvrđen. Organiziraš utrku ili turnir? Javi nam se.', en: 'We will publish a list of events with dates and places as soon as it is confirmed. Organising a race or tournament? Get in touch.', de: 'Eine Liste mit Daten und Orten veröffentlichen wir, sobald sie bestätigt ist. Du organisierst ein Rennen oder Turnier? Melde dich.', sl: 'Seznam dogodkov z datumi in kraji objavimo, ko bo potrjen. Organiziraš tekmo ali turnir? Oglasi se.', pl: 'Listę wydarzeń z datami i miejscami opublikujemy, gdy zostanie potwierdzona. Organizujesz bieg lub turniej? Odezwij się.' },
  contact: { hr: 'Kontakt', en: 'Contact', de: 'Kontakt', sl: 'Kontakt', pl: 'Kontakt' },
  gallery: { hr: 'Fotografije', en: 'Photos', de: 'Fotos', sl: 'Fotografije', pl: 'Zdjęcia' },
  galleryText: { hr: 'Fotografije s utrka, treninga i promo pultova skupljene su u galeriji.', en: 'Photos from races, training sessions and promo stands are collected in the gallery.', de: 'Fotos von Rennen, Trainings und Promoständen findest du in der Galerie.', sl: 'Fotografije s tekmovanj, treningov in promocijskih stojnic so zbrane v galeriji.', pl: 'Zdjęcia z zawodów, treningów i stoisk promocyjnych są zebrane w galerii.' },
  galleryCta: { hr: 'Otvori galeriju', en: 'Open the gallery', de: 'Galerie öffnen', sl: 'Odpri galerijo', pl: 'Otwórz galerię' },
} satisfies Record<string, T5>

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  return pageMetadata({ locale, path: '/dogadaji', title: C.metaTitle[locale], description: C.meta[locale], image: '/images/og/dogadaji.jpg' })
}

export default async function EventsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const prefix = locale === 'hr' ? '' : `/${locale}`

  return (
    <>
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: C.title[locale], url: localeUrl(locale, '/dogadaji') },
      ])} />
      <div className="frame page">
        <PageHead locale={locale} title={C.title[locale]} lead={C.lead[locale]} />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label={C.gallery[locale]}>
          {PHOTOS.map((n) => {
            const p = EVENT_PHOTOS.find((x) => x.n === n)!
            return (
              <li key={n}>
                <Image src={`/images/events-web/event-${n}.jpg`} alt={EVENT_KINDS[p.kind][locale]} width={p.w} height={p.h} sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
              </li>
            )
          })}
        </ul>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-3 text-muted">
          {C.galleryText[locale]} <Link href={`${prefix}/galerija`} className="more">{C.galleryCta[locale]}</Link>
        </p>
        <section className="box block-gap items-center justify-between gap-10 md:flex" aria-labelledby="sljedeci-title">
          <div>
            <h2 id="sljedeci-title" className="h2">{C.upcoming[locale]}</h2>
            <p className="measure mt-2">{C.empty[locale]}</p>
          </div>
          <Link href={`${prefix}/kontakt`} className="btn mt-5 w-full shrink-0 md:mt-0 md:w-auto">{C.contact[locale]}</Link>
        </section>
      </div>
    </>
  )
}
