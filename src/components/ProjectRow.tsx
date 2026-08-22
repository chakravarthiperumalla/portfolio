import { useId, useState } from 'react'
import type { Project } from '../types'
import { useReveal } from '../hooks/useReveal'
import { Diagram } from './ui/Diagram'

type Props = {
  project: Project
  index: number
}

/**
 * One diptych row per project: the narrative on one side, the architecture on
 * the other, with direction alternating down the page. The full case study
 * opens in place rather than on a separate route, so a recruiter never leaves
 * the document.
 */
export function ProjectRow({ project, index }: Props) {
  const ref = useReveal<HTMLElement>()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const flipped = index % 2 === 1

  return (
    <article className="project reveal" ref={ref} aria-labelledby={`${project.id}-name`}>
      <hr className="rule project__rule" />

      <div className={`diptych project__grid${flipped ? ' diptych--flip' : ''}`}>
        <div className="project__text" style={{ ['--i' as string]: 0 }}>
          <p className="project__num tnum" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="project__name" id={`${project.id}-name`}>
            {project.name}
          </h3>
          <p className="project__tagline">{project.tagline}</p>
          <p className="prose project__blurb">{project.blurb}</p>

          <ul className="tag-list project__tech">
            {project.tech.map((item) => (
              <li className="tag" key={item}>
                {item}
              </li>
            ))}
          </ul>

          <div className="project__actions">
            <button
              className="link project__toggle"
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? 'Close the case study' : 'Read the case study'}
            </button>
            <a
              className="link"
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              Source on GitHub
            </a>
          </div>
        </div>

        <div className="project__figure parallax" style={{ ['--i' as string]: 1 }}>
          <Diagram architecture={project.architecture} title={project.id} />
        </div>
      </div>

      <div className="disclosure" data-open={open} id={panelId}>
        <div>
          <div className="case" inert={!open}>
            <div className="case__grid">
              <section className="case__block">
                <h4 className="case__heading">The problem</h4>
                <p className="prose">{project.problem}</p>
              </section>
              <section className="case__block">
                <h4 className="case__heading">The approach</h4>
                <p className="prose">{project.solution}</p>
              </section>
            </div>

            <section className="case__block">
              <h4 className="case__heading">What is built</h4>
              <ul className="case__list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <div className="case__grid">
              <section className="case__block">
                <h4 className="case__heading">My contribution</h4>
                <p className="prose">{project.contribution}</p>
              </section>
              {project.status ? (
                <section className="case__block">
                  <h4 className="case__heading">Where it stands</h4>
                  <p className="prose">{project.status}</p>
                </section>
              ) : null}
            </div>

            <p className="case__links">
              <a className="link" href={project.repo} target="_blank" rel="noreferrer noopener">
                Repository
              </a>
              {project.relatedRepo ? (
                <a
                  className="link"
                  href={project.relatedRepo.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {project.relatedRepo.label}
                </a>
              ) : null}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}
