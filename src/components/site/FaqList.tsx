export interface FaqEntry {
  q: string
  a: React.ReactNode
}

/** Pitanja i odgovori: <details>, radi bez JavaScripta. */
export function FaqList({ items }: { items: FaqEntry[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary>
            <span>{item.q}</span>
            <svg className="faq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <div className="measure pb-5">{item.a}</div>
        </details>
      ))}
    </div>
  )
}
