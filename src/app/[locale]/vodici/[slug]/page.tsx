import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/lib/seo/schemas'
import { pageMetadata, localeUrl, SITE_URL, absoluteUrl } from '@/lib/seo/site'
import { GUIDES, getGuideBySlug, getGuides, type GuideBlock } from '@/lib/guides-data'
import { FaqList } from '@/components/site/FaqList'
import { PageHead } from '@/components/shop/PageHead'
import { nb } from '@/lib/shop'
import type { Locale } from '@/types'

export const revalidate = 3600

const L = {
  guides: { hr: 'Vodiči', en: 'Guides', de: 'Ratgeber', sl: 'Vodniki', pl: 'Poradniki' },
  author: { hr: 'Autor', en: 'Author', de: 'Autor', sl: 'Avtor', pl: 'Autor' },
  updated: { hr: 'Ažurirano', en: 'Updated', de: 'Aktualisiert', sl: 'Posodobljeno', pl: 'Zaktualizowano' },
  read: { hr: 'min čitanja', en: 'min read', de: 'Min. Lesezeit', sl: 'min branja', pl: 'min czytania' },
  faq: { hr: 'Česta pitanja', en: 'Questions', de: 'Häufige Fragen', sl: 'Pogosta vprašanja', pl: 'Częste pytania' },
  sources: { hr: 'Izvori', en: 'Sources', de: 'Quellen', sl: 'Viri', pl: 'Źródła' },
  more: { hr: 'Još vodiča', en: 'More guides', de: 'Weitere Ratgeber', sl: 'Več vodnikov', pl: 'Więcej poradników' },
  note: { hr: 'Ovo je opća informacija, a ne medicinski ni prehrambeni savjet.', en: 'This is general information, not medical or nutritional advice.', de: 'Dies ist eine allgemeine Information, keine medizinische oder Ernährungsberatung.', sl: 'To je splošna informacija in ne zdravniški ali prehranski nasvet.', pl: 'To ogólna informacja, a nie porada medyczna ani żywieniowa.' },
} satisfies Record<string, Record<Locale, string>>

const DATE_TAG: Record<Locale, string> = { hr: 'hr-HR', en: 'en-GB', de: 'de-DE', sl: 'sl-SI', pl: 'pl-PL' }

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params
  const guide = getGuideBySlug(slug, locale)
  if (!guide) return pageMetadata({ locale, path: `/vodici/${slug}`, title: 'Honey Bee Power', description: 'Honey Bee Power', noIndex: true })
  return pageMetadata({ locale, path: `/vodici/${slug}`, title: guide.title.slice(0, 60), description: guide.excerpt.slice(0, 155), image: '/images/og/vodici.jpg' })
}

function Block({ block, prefix }: { block: GuideBlock; prefix: string }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>
    case 'p':
      return <p>{nb(block.text)}</p>
    case 'list':
      return (
        <ul>
          {block.items.map((i) => <li key={i}>{nb(i)}</li>)}
        </ul>
      )
    case 'link':
      return <p><Link href={`${prefix}${block.href}`} className="more">{block.text}</Link></p>
  }
}

export default async function GuidePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params
  const guide = getGuideBySlug(slug, locale)
  if (!guide) notFound()
  const prefix = locale === 'hr' ? '' : `/${locale}`
  const date = new Intl.DateTimeFormat(DATE_TAG[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(guide.isoUpdated))
  const others = getGuides(locale).filter((g) => g.slug !== slug)

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.excerpt,
    image: absoluteUrl('/images/og/vodici.jpg'),
    dateModified: guide.isoUpdated,
    datePublished: guide.isoUpdated,
    inLanguage: locale,
    author: { '@type': 'Organization', name: guide.author },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: localeUrl(locale, `/vodici/${slug}`),
    citation: guide.sources.map((s) => s.url),
  }

  return (
    <article>
      <JsonLd schema={article} />
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: L.guides[locale], url: localeUrl(locale, '/vodici') },
        { name: guide.title, url: localeUrl(locale, `/vodici/${slug}`) },
      ])} />
      <JsonLd schema={buildFAQPageSchema(guide.faq.map((f, i) => ({ _key: String(i), question: { hr: f.q, en: f.q, de: f.q }, answer: { hr: f.a, en: f.a, de: f.a } })), 'hr')} />
      <div className="frame page">
        <PageHead locale={locale} title={guide.title} lead={nb(guide.lead)} trail={[{ label: L.guides[locale], href: `${prefix}/vodici` }]} />
        <p className="t-small mt-4 text-muted">
          {L.author[locale]}: {guide.author} · {L.updated[locale]}: <time dateTime={guide.isoUpdated}>{date}</time> · {guide.readMinutes} {L.read[locale]}
        </p>

        <div className="mt-8 grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,44rem)_1fr]">
          <div>
            <div className="prose [&>h2:first-child]:mt-0">
              {guide.body.map((b, i) => <Block key={i} block={b} prefix={prefix} />)}
              <p className="t-small text-muted">{L.note[locale]}</p>
            </div>
            <section className="mt-12" aria-labelledby="vodic-faq">
              <h2 id="vodic-faq" className="h3 mb-4">{L.faq[locale]}</h2>
              <FaqList items={guide.faq.map((f) => ({ q: f.q, a: nb(f.a) }))} />
            </section>
            <section className="mt-10" aria-labelledby="vodic-izvori">
              <h2 id="vodic-izvori" className="h3 mb-3">{L.sources[locale]}</h2>
              <ol className="t-small list-decimal space-y-1 pl-5 text-muted">
                {guide.sources.map((x) => (
                  <li key={x.url}><a href={x.url} className="link" rel="noopener" target="_blank">{x.label}</a></li>
                ))}
              </ol>
            </section>
          </div>
          <nav className="box lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]" aria-labelledby="jos-vodica">
            <h2 id="jos-vodica" className="h3 mb-2">{L.more[locale]}</h2>
            <ul className="rows [&>li:last-child]:border-0 [&>li:last-child]:pb-0">
              {others.map((g) => (
                <li key={g.slug} className="py-2.5!"><Link href={`${prefix}/vodici/${g.slug}`} className="hover:underline">{g.title}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </article>
  )
}
