import { practice } from '../data/profile'
import { SectionHead } from './ui/SectionHead'

/**
 * Three claims the page is willing to defend, each naming the project that
 * backs it. Deliberately a hairline-ruled list rather than a three-icon grid.
 */
export function Practice() {
  return (
    <section className="section" id="practice">
      <div className="page">
        <SectionHead lead="Three" trail="Roles">
          One row per role, and the work that backs it. If a role is not demonstrated by a
          repository below, it is not claimed on this page.
        </SectionHead>

        <dl className="practice">
          {practice.map((entry, index) => (
            <div className="practice__row" key={entry.claim}>
              <dt className="practice__claim">
                <span className="practice__num tnum" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {entry.claim}
              </dt>
              <dd className="practice__detail">
                <p className="prose">{entry.detail}</p>
                <p className="tag practice__evidence">{entry.evidence}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
