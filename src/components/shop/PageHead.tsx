import { getTranslations } from 'next-intl/server'
import type { Locale } from '@/types'
import { Crumbs, type Crumb } from './Crumbs'

/** Početak svake stranice: putanja, naslov i uvodna rečenica. */
export async function PageHead({
  locale,
  title,
  lead,
  trail = [],
  id = 'page-title',
}: {
  locale: Locale
  title: string
  lead?: React.ReactNode
  /** stranice između naslovnice i ove */
  trail?: Crumb[]
  id?: string
}) {
  const t = await getTranslations({ locale, namespace: 'productPage' })
  return (
    <header>
      <Crumbs label={t('breadcrumb')} items={[{ label: t('home'), href: locale === 'hr' ? '/' : `/${locale}` }, ...trail, { label: title }]} />
      <h1 id={id} className="h1">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
    </header>
  )
}
