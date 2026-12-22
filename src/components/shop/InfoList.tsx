/** Popis podataka s crtama: podebljan naziv, ispod vrijednost. */
export function InfoList({ rows }: { rows: Array<[string, React.ReactNode]> }) {
  return (
    <dl className="rows mt-6">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="font-semibold">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
