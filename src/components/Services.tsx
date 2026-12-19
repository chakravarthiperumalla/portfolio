import { services } from '../data/profile'
import { SectionHead } from './ui/SectionHead'

/**
 * What I can be hired to do. Two services, each listing what the client
 * actually receives rather than adjectives about how it will feel — a
 * hairline-ruled list, not a three-icon card grid.
 */
export function Services() {
  return (
    <section className="section" id="services">
      <div className="page">
        <SectionHead
          lead="What I"
          trail="Build"
          aside={
            <a className="link" href="#contact">
              Start a project
            </a>
          }
        >
          Taken end to end — design through database through deployment, by one person who
          answers for all of it. Every project below was delivered this way.
        </SectionHead>

        <div className="services">
          {services.map((service, index) => (
            <article className="service" key={service.id}>
              <p className="service__num tnum" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </p>
              <div className="service__body">
                <h3 className="service__title">{service.title}</h3>
                <p className="prose service__summary">{service.summary}</p>
                <ul className="service__list">
                  {service.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
