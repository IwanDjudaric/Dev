import type { ReactNode } from 'react'
import { folio, type SectionId } from '@/content/links'

/* Tab rule (bar + hairline), then the kicker and the folio. The kicker is
   either a plain label or the section's own h2, depending on the section. */
export function SectionOpener({
  id,
  kicker,
}: {
  id: SectionId
  kicker: ReactNode
}) {
  return (
    <>
      <div className="tabrule" aria-hidden="true" data-reveal>
        <span className="tabrule-bar" />
        <span className="tabrule-line" />
      </div>
      <div className="kicker-row" data-reveal>
        <div className="kicker">{kicker}</div>
        <span className="folio label" aria-hidden="true">
          {folio(id)}
        </span>
      </div>
    </>
  )
}
