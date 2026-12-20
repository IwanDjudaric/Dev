import Link from 'next/link'

/* Static 404 for GitHub Pages. No locale context here, so it says the
   minimum in both languages. */
export default function NotFound() {
  return (
    <main className="page">
      <section className="section grid" style={{ minHeight: '100svh', alignContent: 'center' }}>
        <div className="tabrule" aria-hidden="true">
          <span className="tabrule-bar" />
          <span className="tabrule-line" />
        </div>
        <div className="kicker-row">
          <p className="kicker label">404</p>
        </div>
        <h1
          style={{
            gridColumn: 'content-start / content-end',
            marginTop: '3rem',
            fontSize: 'var(--t-section)',
            fontWeight: 300,
            lineHeight: 0.92,
            letterSpacing: '-0.025em',
          }}
        >
          <span lang="en">Page not found.</span>{' '}
          <span lang="nl">Pagina niet gevonden.</span>
        </h1>
        <p style={{ gridColumn: 'content-start / content-end', marginTop: '3rem' }}>
          <Link
            href="/"
            style={{ textDecoration: 'underline', textUnderlineOffset: '0.14em' }}
          >
            Iwan Djudaric — Index
          </Link>
        </p>
      </section>
    </main>
  )
}
