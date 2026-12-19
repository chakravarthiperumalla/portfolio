import { projects } from '../data/projects'
import { ProjectRow } from './ProjectRow'
import { SectionHead } from './ui/SectionHead'

export function Projects() {
  return (
    <section className="section projects-section" id="work">
      <div className="page">
        <SectionHead lead="Client" trail="Work">
          Four businesses, each built end to end by me — PV Colab, the agency I co-founded, a
          matrimony platform, a building-materials shop and an NFC business-card company. Open a
          case study for the problem, what is actually built, and how it is put together.
        </SectionHead>
      </div>

      {/* Progress through the case studies. Driven by a CSS view timeline,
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
