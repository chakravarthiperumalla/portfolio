import type { Profile } from '../types'

/** Every field here traces to the résumé or a public profile. Nothing invented. */
export const profile: Profile = {
  name: 'P V R K Chakravarthi',
  shortName: 'Chakravarthi',
  /** The poster word. Long enough to span the fold, and it is his own. */
  posterWord: 'Chakravarthi',
  /** Typed one after another in the hero. Order is deliberate: strongest first. */
  roles: ['Full Stack Developer', 'AI Engineer', 'DevOps Engineer'],
  title: 'Full Stack Developer · AI Engineer · DevOps Engineer',
  location: 'Hyderabad, India',
  email: 'perumalla.chakravarthi83@gmail.com',
  phone: '+91 62817 96794',
  phoneHref: '+916281796794',
  github: 'https://github.com/chakravarthiperumalla',
  githubUser: 'chakravarthiperumalla',
  instagram: 'https://www.instagram.com/chakravarthiperumalla/',
  instagramHandle: 'chakravarthiperumalla',
  linkedin:
    'https://www.linkedin.com/in/perumalla-v-rama-kulasekhara-chakravarthi-1abb8a251',
  linkedinLabel: 'perumalla-v-rama-kulasekhara-chakravarthi',
  resumePath: '/P-V-R-K-Chakravarthi-AI-Engineer.pdf',
  photoPath: '/portrait-cutout.png',
  photoWebp: '/portrait-cutout.webp',
  contactPhoto: '/portrait-contact.jpg',
  contactPhotoWebp: '/portrait-contact.webp',
}

export const hero = {
  headline: 'I build systems that have to be right.',
  lede: 'Full-stack applications with the REST services and schemas underneath them, LLM features you can trace back to a source, and the containers and pipelines that put both in front of a user.',
  support:
    'Computer Science graduate, trained as a Java full-stack engineer, now building end to end across all three — React and Spring Boot or FastAPI on the front, Generative AI in the middle, Docker and AWS underneath.',
}

/**
 * The reference posters carry a meta stack beside the portrait. Theirs holds
 * invented tenure figures; this one holds only what the résumé states.
 */
export const heroMeta = [
  { key: 'Builds', value: 'React · Spring Boot · FastAPI · LLM pipelines' },
  { key: 'Ships on', value: 'Docker · CI/CD · AWS · Linux' },
  { key: 'Foundation', value: 'B.Tech Computer Science · CGPA 8.9 / 10' },
  { key: 'Certified', value: 'AWS Cloud Practitioner' },
  { key: 'Based in', value: 'Hyderabad, India' },
] as const

/** The one-line stack strip under the fold. */
export const stack = [
  'React',
  'Java',
  'Spring Boot',
  'Python',
  'FastAPI',
  'LangGraph',
  'PostgreSQL',
  'Docker',
  'AWS',
] as const

/**
 * One row per role, each naming the work that backs it. The evidence line is
 * the point: a role is only claimed here if a repository below demonstrates it.
 */
export const practice = [
  {
    claim: 'Full Stack Developer',
    detail:
      'REST services, relational schemas, auth, and the React front ends on top of them. Spring Boot microservices behind an API gateway; FastAPI services with JWT and role-based access; an offline-first ledger that runs on one machine with no internet at all.',
    evidence: 'TourEase · E-Book Hub · FeedLedger · KhataLedger Pro',
  },
  {
    claim: 'AI Engineer',
    detail:
      'Retrieval you can trace to a source, agents that finish the task, and pipelines that deliver an artefact instead of a chat log. Section-aware chunking, hybrid dense + BM25 search, and a similarity floor that stops the model being called when the documents do not support an answer.',
    evidence: 'Grounded Résumé & JD Assistant · Multi-Agent Assistant · Roadmap Generator',
  },
  {
    claim: 'DevOps Engineer',
    detail:
      'The part that decides whether any of it reaches a user: containerised services, database migrations applied on start, a build that refuses to serve a stale client rather than showing a blank page, and a server bound to loopback until there is auth to justify opening it.',
    evidence: 'AWS Certified Cloud Practitioner · Docker, CI/CD and Linux across the repositories',
  },
] as const
