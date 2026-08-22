import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { ProjectRow } from './ProjectRow'
import { SectionHead } from './ui/SectionHead'

export function Projects() {
  return (
    <section className="section projects-section" id="work">
      <div className="page">
        <SectionHead
          lead="Selected"
          trail="Work"
          aside={
            <a className="link" href={profile.github} target="_blank" rel="noreferrer noopener">
              All repositories
            </a>
          }
        >
          The AI systems, each with the architecture beside it. Open a case study for the problem
          it answers, what is actually implemented, and where it currently stands.
        </SectionHead>
      </div>

      {/* Progress through the three case studies. Driven by a CSS view timeline,
          so there is no scroll listener; it hides itself where that is unsupported. */}
      <div className="page projects__progress" aria-hidden="true">
        <div className="projects__track">
          <span className="projects__bar" />
        </div>
      </div>

      <div className="page projects">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
