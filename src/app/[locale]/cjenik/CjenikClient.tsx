'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Crumbs } from '@/components/shop/Crumbs'
import { webImage } from '@/lib/images'
import { LEGAL_ENTITY, CJENIK_ITEMS, getLatestUpdateTimestamp, get30DayArchiveList } from '@/lib/cjenik-data'

/**
 * Službeni digitalni cjenik (zakonska obveza): pretraga, kategorije, arhiva
 * od 30 dana, strojno čitljivi XML i CSV te ispis. Novi izgled, iste funkcije.
 */
export function CjenikClient() {
  const t = useTranslations('cjenik')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedArchiveDate, setSelectedArchiveDate] = useState<string>('')

  const timestampInfo = useMemo(() => getLatestUpdateTimestamp(), [])
  const archiveList = useMemo(() => get30DayArchiveList(), [])

  const categories = useMemo(() => Array.from(new Set(CJENIK_ITEMS.map((i) => i.vrsta))), [])

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    return CJENIK_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.vrsta === selectedCategory
      if (!query) return matchesCategory
      return (
        matchesCategory &&
        (item.naziv.toLowerCase().includes(query) ||
          item.barkod.includes(query) ||
          item.okus.toLowerCase().includes(query) ||
          item.vrsta.toLowerCase().includes(query))
      )
    })
  }, [searchQuery, selectedCategory])

  const tp = useTranslations('productPage')
  const locale = useLocale()
  const eur = (v: number) => `${v.toFixed(2).replace('.', ',')}\u00a0€`

  return (
    <div className="frame page">
      <Crumbs label={tp('breadcrumb')} items={[{ label: tp('home'), href: locale === 'hr' ? '/' : `/${locale}` }, { label: t('title') }]} />
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="h1">{t('title')}</h1>
          <p className="page-lead">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 print:hidden">
          <a href="/api/cjenik/xml?download=1" download="cjenik-planetbio-aktualan.xml" className="btn btn-sm">{t('downloadXml')}</a>
          <a href="/api/cjenik/csv?download=1" download="cjenik-planetbio-aktualan.csv" className="btn btn-sm">{t('downloadCsv')}</a>
          <button type="button" onClick={() => window.print()} className="btn btn-line btn-sm">{t('printPdf')}</button>
        </div>
      </div>

      <section className="box mt-8" aria-label={t('entityHeader')}>
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><dt className="font-semibold">{t('entityHeader')}</dt><dd>{LEGAL_ENTITY.nazivTvrtke}</dd></div>
          <div><dt className="font-semibold">{t('addressHeader')}</dt><dd>{LEGAL_ENTITY.adresa}, {LEGAL_ENTITY.postanskiBroj} {LEGAL_ENTITY.grad}</dd></div>
          <div><dt className="font-semibold">OIB · MB</dt><dd className="tabular">{LEGAL_ENTITY.oib} · {LEGAL_ENTITY.maticniBroj}</dd></div>
          <div><dt className="font-semibold">{t('anchorDateHeader')}</dt><dd>{LEGAL_ENTITY.referentniDatumSidrenja}</dd></div>
        </dl>
        <p className="mt-5">
          <strong>{t('updatedBanner', { time: timestampInfo.lastUpdatedFormatted })}</strong>{' '}
          <span className="text-muted">{t('nextUpdateNotice', { time: timestampInfo.nextUpdateFormatted })}</span>
        </p>
        <p className="mt-2 flex flex-wrap gap-x-5 print:hidden">
          <Link href="/cjenik.xml" target="_blank" className="link">{t('directXmlUrl')}</Link>
          <Link href="/cjenik.csv" target="_blank" className="link">{t('directCsvUrl')}</Link>
        </p>
      </section>

      <section className="mt-9" aria-label={t('title')}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 print:hidden">
          <div className="w-full md:w-88">
            <label htmlFor="cjenik-search" className="field-label">{t('searchPlaceholder')}</label>
            <input id="cjenik-search" type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="field-input" />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('colCategory')}>
            <button type="button" aria-pressed={selectedCategory === 'all'} onClick={() => setSelectedCategory('all')} className="opt px-4!">
              {t('allProductsTab', { count: CJENIK_ITEMS.length })}
            </button>
            {categories.map((cat) => (
              <button key={cat} type="button" aria-pressed={selectedCategory === cat} onClick={() => setSelectedCategory(cat)} className="opt px-4!">
                {cat} ({CJENIK_ITEMS.filter((i) => i.vrsta === cat).length})
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 && <p className="py-10">{t('noResults', { query: searchQuery })}</p>}

        {/* Mobitel: popis umjesto široke tablice (ispis i veći zasloni koriste tablicu) */}
        <ul className="rows mt-5 md:hidden print:hidden">
          {filteredItems.map((item) => (
            <li key={item.rb} className="flex gap-3.5">
              {item.slika ? <Image src={webImage(item.slika)} alt="" width={52} height={52} className="h-13 w-13 shrink-0 object-contain" /> : <span className="h-13 w-13 shrink-0" aria-hidden="true" />}
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">{item.naziv}</p>
                <p className="t-small text-muted">{item.rb}. · {item.vrsta} · {item.okus !== '-' ? `${item.okus} · ` : ''}{item.pakiranje}</p>
                <p className="t-small tabular text-muted">{t('colBarcode')}: {item.barkod || '–'}</p>
                <p className="tabular mt-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
                  <b>{eur(item.aktualnaCijena)}</b>
                  <span className="t-small text-muted">{t('colAnchorPrice')}: {eur(item.sidrenaCijena)}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 hidden overflow-x-auto md:block print:block">
          <table className="table min-w-[56rem] print:min-w-full">
            <thead>
              <tr>
                <th scope="col">{t('colRb')}</th>
                <th scope="col">{t('colName')}</th>
                <th scope="col" className="print:hidden"><span className="sr-only">{t('colImage')}</span></th>
                <th scope="col">{t('colCategory')}</th>
                <th scope="col">{t('colFlavor')}</th>
                <th scope="col">{t('colPackaging')}</th>
                <th scope="col">{t('colBarcode')}</th>
                <th scope="col" className="num whitespace-normal!">{t('colCurrentPrice')}</th>
                <th scope="col" className="num whitespace-normal!">{t('colAnchorPrice')} ({LEGAL_ENTITY.referentniDatumSidrenja})</th>
              </tr>
            </thead>
            <tbody className="[&_td]:align-middle [&_td]:text-base">
              {filteredItems.map((item) => (
                <tr key={item.rb}>
                  <td>{item.rb}</td>
                  <td className="font-semibold">{item.naziv}</td>
                  <td className="print:hidden">
                    {item.slika ? <Image src={webImage(item.slika)} alt="" width={44} height={44} className="h-11 w-11 min-w-11 object-contain" /> : <span className="block h-11 w-11" aria-hidden="true" />}
                  </td>
                  <td>{item.vrsta}</td>
                  <td>{item.okus}</td>
                  <td className="whitespace-nowrap">{item.pakiranje}</td>
                  <td>{item.barkod || '–'}</td>
                  <td className="num font-semibold">{eur(item.aktualnaCijena)}</td>
                  <td className="num">{eur(item.sidrenaCijena)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="block-gap grid items-start gap-x-15 gap-y-9 md:grid-cols-2 print:hidden">
        <section aria-labelledby="arhiva-title">
          <h2 id="arhiva-title" className="h3">{t('archiveTitle')}</h2>
          <p className="mb-4 mt-2">{t('archiveText')}</p>
          <label htmlFor="archive-select" className="field-label">{t('archiveLabel')}</label>
          <select id="archive-select" value={selectedArchiveDate} onChange={(e) => setSelectedArchiveDate(e.target.value)} className="field-input">
            <option value="">{t('archiveCurrent', { time: timestampInfo.lastUpdatedFormatted })}</option>
            {archiveList.map((entry) => (
              <option key={entry.dateIso} value={entry.dateIso}>{entry.dateFormatted}</option>
            ))}
          </select>
        </section>
        <section aria-labelledby="napomene-title">
          <h2 id="napomene-title" className="h3">{t('legalTitle')}</h2>
          <p className="mt-2">{t('legalText')}</p>
        </section>
      </div>
    </div>
  )
}
