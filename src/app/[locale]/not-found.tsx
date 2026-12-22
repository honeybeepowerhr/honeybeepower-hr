import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="frame page min-h-[55svh] pt-24" aria-labelledby="nf-title">
      <h1 id="nf-title" className="h1">Stranica nije pronađena</h1>
      <p className="page-lead">Adresa ne postoji ili je premještena. Page not found.</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link href="/proizvodi" className="btn">Proizvodi</Link>
        <Link href="/" className="btn btn-line">Naslovnica</Link>
      </div>
    </section>
  )
}
