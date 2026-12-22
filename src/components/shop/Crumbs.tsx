import Link from 'next/link'

export interface Crumb {
  label: string
  href?: string
}

/** Putanja: „Naslovnica / Proizvodi / Energetski gelovi”. */
export function Crumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label} className="crumbs">
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            {i < items.length - 1 && <span aria-hidden="true"> /</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
