import { credentials, education, roles } from '../data/record'
import { SectionHead } from './ui/SectionHead'

/**
 * Experience, education and certifications. The stack lives in its own section
 * above; no proficiency percentages anywhere, because they measure nothing.
 */
export function Record() {
  return (
    <section className="section" id="record">
      <div className="page">
        <SectionHead lead="The" trail="Record">
          Where I trained, what I have shipped in a team, and what has been verified by someone
          other than me.
        </SectionHead>

        <div className="diptych diptych--even record__grid">
          <div>
            <h3 className="record__heading">Experience</h3>
            {roles.map((role) => (
              <div className="entry" key={role.title}>
                <div className="entry__head">
                  <p className="entry__title">{role.title}</p>
                  <p className="tag entry__period tnum">{role.period}</p>
                </div>
                <p className="entry__org">{role.org}</p>
                <ul className="entry__points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="record__heading">Education</h3>
            <div className="entry">
              <div className="entry__head">
                <p className="entry__title">{education.degree}</p>
                <p className="tag entry__period tnum">{education.period}</p>
              </div>
              <p className="entry__org">{education.org}</p>
              <p className="tag entry__result tnum">{education.result}</p>
            </div>

            <h3 className="record__heading record__heading--spaced">Certifications</h3>
            <ul className="creds">
              {credentials.map((credential) => (
                <li className="creds__item" key={credential.title}>
                  <span className="creds__title">{credential.title}</span>
                  <span className="tag creds__issuer">{credential.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
