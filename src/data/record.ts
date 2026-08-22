import type { Credential, Repo, Role, SkillGroup } from '../types'

/** Skills as claimed on the résumé, grouped for scanning. No proficiency bars. */
export const skillGroups: SkillGroup[] = [
  {
    heading: 'Generative AI & LLMs',
    items: [
      'LLM API integration',
      'Prompt engineering',
      'RAG',
      'Agentic AI',
      'Multi-agent systems',
      'Chatbots',
    ],
  },
  {
    heading: 'AI tooling & automation',
    items: [
      'n8n workflow automation',
      'LLM orchestration',
      'API-driven pipelines',
      'Structured JSON output',
      'Content & document automation',
    ],
  },
  {
    heading: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    heading: 'Frameworks & APIs',
    items: ['FastAPI', 'REST API design', 'Spring Boot', 'React.js'],
  },
  {
    heading: 'Data & databases',
    items: ['MySQL', 'PostgreSQL', 'NeonDB', 'ChromaDB', 'Data preprocessing'],
  },
  {
    heading: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Git & GitHub', 'CI/CD', 'Linux'],
  },
  {
    heading: 'Fundamentals',
    items: ['Data structures', 'Algorithms', 'OOP', 'Software design', 'Problem solving'],
  },
]

export const roles: Role[] = [
  {
    title: 'Java Full Stack Trainee',
    org: 'Codegnan Destination',
    period: 'June 2025 — February 2026',
    points: [
      'Completed an intensive full-stack programme covering software design, REST API development, databases and the end-to-end SDLC, applying Python and OOP throughout.',
      'Designed, coded and deployed full-stack applications and integrated REST services — the engineering foundation for shipping AI features into real applications.',
      'Worked in an agile, collaborative setting with Git-based version control, code reviews and documentation.',
    ],
  },
]

export const education = {
  degree: 'B.Tech, Computer Science and Engineering',
  org: 'KL University',
  period: '2021 — 2025',
  result: 'CGPA 8.9 / 10',
}

export const credentials: Credential[] = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
  { title: 'MySQL', issuer: 'HackerRank' },
]

/**
 * The supporting tier — real repositories that back the non-AI half of the
 * résumé. Live star / language data is layered on at runtime from the GitHub
 * API; if that call fails these render exactly as written here.
 */
export const supportingRepos: Repo[] = [
  {
    name: 'E-book_system_skills',
    title: 'E-Book Hub',
    blurb:
      'A digital-book storefront with JWT auth, role-based admin CRUD, a checkout flow and expiring signed download links so purchased files stream rather than sit on a public path.',
    tech: ['FastAPI', 'React', 'PostgreSQL (Neon)', 'SQLAlchemy'],
    url: 'https://github.com/chakravarthiperumalla/E-book_system_skills',
  },
  {
    name: 'TT_System',
    title: 'TourEase',
    blurb:
      'A travel and tourism platform split into Spring Boot microservices behind an API gateway — auth and role permissions in one service, destinations, bookings and mock payments in another.',
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'MySQL', 'React'],
    url: 'https://github.com/chakravarthiperumalla/TT_System',
  },
  {
    name: 'feedledger',
    title: 'FeedLedger',
    blurb:
      'A Telugu-first digital ledger book for a feed shop. Runs entirely on one machine with no internet and no cloud account; the server refuses to start against a stale client build rather than serving a blank page.',
    tech: ['TypeScript', 'Prisma', 'SQLite', 'React'],
    url: 'https://github.com/chakravarthiperumalla/feedledger',
  },
  {
    name: 'khataledger',
    title: 'KhataLedger Pro',
    blurb:
      'A self-hosted party ledger — customers and suppliers with running balances, per-party credit and debit entries, and a receivable / payable summary.',
    tech: ['FastAPI', 'SQLAlchemy', 'SQLite', 'React'],
    url: 'https://github.com/chakravarthiperumalla/khataledger',
  },
]
