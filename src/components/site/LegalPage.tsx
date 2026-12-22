import type { Locale } from '@/types'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/seo/schemas'
import { localeUrl } from '@/lib/seo/site'
import { getLegalDoc, type LegalSlug } from '@/lib/legal-data'
import { PageHead } from '@/components/shop/PageHead'
import { nb } from '@/lib/shop'

const NOTE: Record<Locale, string> = {
  hr: '',
  en: 'This is a translation; the Croatian version is binding.',
  de: 'Diese Seite ist auf Englisch verfügbar; verbindlich ist die kroatische Fassung.',
  sl: 'Ta stran je na voljo v angleščini; zavezujoča je hrvaška različica.',
  pl: 'Ta strona jest dostępna po angielsku; wiążąca jest wersja chorwacka.',
}

const UPDATED: Record<Locale, string> = { hr: 'Ažurirano', en: 'Updated', de: 'Aktualisiert', sl: 'Posodobljeno', pl: 'Zaktualizowano' }

function todo(text: string) {
  return text.replace(/\s*\[UPIŠI:[^\]]*\]/g, '')
}

/** Zajednički predložak pravnih stranica: putanja, naslov i tekst u jednom stupcu. */
export function LegalPage({ slug, locale }: { slug: LegalSlug; locale: Locale }) {
  const { doc } = getLegalDoc(slug, locale)
  return (
    <article lang={locale === 'hr' ? 'hr' : 'en'}>
      <JsonLd schema={buildBreadcrumbSchema([
        { name: 'Honey Bee Power', url: localeUrl(locale, '/') },
        { name: doc.title, url: localeUrl(locale, `/${slug}`) },
      ])} />
      <div className="frame page">
        <PageHead locale={locale} title={doc.title} lead={doc.intro} />
        <p className="t-small mt-3 text-muted">
          {UPDATED[locale]}: <time dateTime={doc.updated}>{doc.updated.split('-').reverse().join('. ')}.</time>
          {NOTE[locale] && <> · {NOTE[locale]}</>}
        </p>
        <div className="prose mt-2">
          {doc.sections.map((s) => (
            <section key={s.title} className="mt-9! space-y-3">
              <h2 className="mt-0!">{s.title}</h2>
              {s.paragraphs.map((p, j) => <p key={j}>{nb(todo(p))}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => <li key={li}>{nb(li)}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
