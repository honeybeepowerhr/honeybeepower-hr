import Link from 'next/link'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { pageMetadata, localeUrl } from '@/lib/seo/site'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { JsonLd } from '@/components/seo/JsonLd'
import { getGuides } from '@/lib/guides-data'
import { PageHead } from '@/components/shop/PageHead'
import { FirBranch } from '@/components/shop/Deco'

export const revalidate = 3600

const C = {
  title: { hr: 'Vodiči', en: 'Guides', de: 'Ratgeber', sl: 'Vodniki', pl: 'Poradniki' },
  metaTitle: { hr: 'Vodiči o sportskoj prehrani s izvorima', en: 'Sports nutrition guides with sources', de: 'Ratgeber Sporternährung mit Quellen', sl: 'Vodniki o športni prehrani z viri', pl: 'Poradniki o odżywianiu w sporcie' },
  lead: {
    hr: 'Osam kratkih tekstova o gelovima, tekućini, kofeinu i proteinu: što piše na deklaraciji, što kažu opće smjernice i odakle to znamo.',
    en: 'Eight short texts on gels, fluids, caffeine and protein: what the label says, what general guidance says and where that comes from.',
    de: 'Acht kurze Texte zu Gels, Flüssigkeit, Koffein und Protein: was auf dem Etikett steht, was allgemeine Empfehlungen sagen und woher wir das wissen.',
    sl: 'Osem kratkih besedil o gelih, tekočini, kofeinu in beljakovinah: kaj piše na deklaraciji, kaj pravijo splošne smernice in od kod to vemo.',
    pl: 'Osiem krótkich tekstów o żelach, płynach, kofeinie i białku: co mówi etykieta, co mówią ogólne wskazówki i skąd to wiemy.',
  },
  meta: {
    hr: 'Vodiči Honey Bee Power: kako pročitati deklaraciju gela, kofein, oporavak, izotonik, protein i tekućina na vožnji. S izvorima i datumom ažuriranja.',
    en: 'Honey Bee Power guides: how to read a gel label, caffeine, recovery, the isotonic, protein and fluids on a ride. With sources and update dates.',
    de: 'Honey Bee Power Ratgeber: Gel-Etikett lesen, Koffein, Erholung, Isotonic, Protein und Trinken unterwegs. Mit Quellen und Datum.',
    sl: 'Vodniki Honey Bee Power: kako prebrati deklaracijo gela, kofein, obnova, izotonik, beljakovine in tekočina na vožnji. Z viri in datumom.',
    pl: 'Poradniki Honey Bee Power: jak czytać etykietę żelu, kofeina, regeneracja, izotonik, białko i płyny w trasie. Ze źródłami i datą aktualizacji.',
  },
  read: { hr: 'min čitanja', en: 'min read', de: 'Min. Lesezeit', sl: 'min branja', pl: 'min czytania' },
} satisfies Record<string, Record<Locale, string>>

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  return pageMetadata({ locale, path: '/vodici', title: C.metaTitle[locale], description: C.meta[locale], image: '/images/og/vodici.jpg' })
}

export default async function GuidesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const t = await getTranslations({ locale, namespace: 'shop' })
  const [first, ...rest] = getGuides(locale)

  return (
    <>
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: C.title[locale], url: localeUrl(locale, '/vodici') },
      ])} />
      <div className="frame page">
        <PageHead locale={locale} title={C.title[locale]} lead={C.lead[locale]} />
        <Link href={`${prefix}/vodici/${first.slug}`} className="panel mt-8 grid overflow-hidden md:grid-cols-[20.5rem_1fr]">
          <span className="tile grid h-64 place-items-center rounded-none!" aria-hidden="true">
            <FirBranch />
            <Image src="/images/products-web/gelnaranca-prednja.webp" alt="" width={348} height={700} quality={90} priority sizes="140px" className="h-[84%] w-auto" />
          </span>
          <span className="block self-center p-6 md:p-9">
            <h2 className="h2">{first.title}</h2>
            <span className="mt-2 block text-muted">{first.excerpt}</span>
            <span className="t-small mt-2 block text-muted">{first.readMinutes} {C.read[locale]}</span>
            <span className="more mt-3.5 inline-block">{t('readGuide')}</span>
          </span>
        </Link>
        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {rest.map((g, i) => (
            <li key={g.slug} className={i === rest.length - 1 && rest.length % 2 ? 'md:col-span-2' : ''}>
              <Link href={`${prefix}/vodici/${g.slug}`} className="panel block h-full p-6 md:px-7">
                <h2 className="text-[1.95rem]">{g.title}</h2>
                <p className="mt-2 text-muted">{g.excerpt}</p>
                <p className="t-small mt-2 text-muted">{g.readMinutes} {C.read[locale]}</p>
                <span className="more mt-3 inline-block">{t('readGuide')}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
