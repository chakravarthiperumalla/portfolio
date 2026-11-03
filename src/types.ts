export type Profile = {
  name: string
  shortName: string
  /** The oversized word that runs edge-to-edge across the hero. */
  posterWord: string
  roles: readonly string[]
  title: string
  location: string
  email: string
  phone: string
  phoneHref: string
  github: string
  githubUser: string
  instagram: string
  instagramHandle: string
  linkedin: string
  linkedinLabel: string
  photoPath: string
  photoWebp: string
  contactPhoto: string
  contactPhotoWebp: string
}

export type DiagramNode = {
  id: string
  label: string
  /** `edge` renders as an input/output terminal, `store` as a datastore. */
  kind?: 'step' | 'edge' | 'store' | 'model'
  note?: string
}

export type DiagramLane = {
  /** Optional grouping caption drawn above the lane. */
  caption?: string
  nodes: DiagramNode[]
}

export type Architecture = {
  /** One sentence describing what the diagram shows. Never decorative. */
  summary: string
  lanes: DiagramLane[]
}

export type Project = {
  id: string
  name: string
  /** The live domain, shown as the project's identity. */
  domain: string
  tagline: string
  /** Short card-level description. */
  blurb: string
  problem: string
  solution: string
  /** Bullet list of what is actually built. */
  features: string[]
  tech: string[]
  architecture: Architecture
  contribution: string
  /** Honest build state. Rendered verbatim. */
  status?: string
  /** The live site. Every project here has one — that is the point. */
  site: string
}

export type Service = {
  id: string
  title: string
  /** What the client actually receives. */
  summary: string
  /** Concrete deliverables, not adjectives. */
  includes: string[]
}

export type Stat = {
  value: string
  label: string
}
