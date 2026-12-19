import type { Profile, Service, Stat } from '../types'

/**
 * Resolves a file in `public/` against the deployed base path.
 *
 * Vite rewrites root-absolute URLs it can see — in index.html and in CSS
 * `url()` — but it cannot rewrite a string literal in a module. Left as plain
 * "/portrait.png" these 404 the moment the site is served from anywhere but a
 * domain root, which is exactly what a GitHub project page does (/portfolio/).
 * BASE_URL already carries its trailing slash.
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

/** Every field here traces to a real account or a shipped site. Nothing invented. */
export const profile: Profile = {
  name: 'P V R K Chakravarthi',
  shortName: 'Chakravarthi',
  /** The poster word. Long enough to span the fold, and it is his own. */
  posterWord: 'Chakravarthi',
  /** Typed one after another in the hero. */
  roles: ['Co-founder, PV Colab', 'SaaS Product Builder', 'Full Stack Developer'],
  title: 'Co-founder of PV Colab & Full Stack Developer',
  location: 'Hyderabad, India',
  email: 'perumalla.chakravarthi83@gmail.com',
  phone: '+91 96182 27556',
  phoneHref: '+919618227556',
  github: 'https://github.com/chakravarthiperumalla',
  githubUser: 'chakravarthiperumalla',
  instagram: 'https://www.instagram.com/chakravarthiperumalla/',
  instagramHandle: 'chakravarthiperumalla',
  linkedin:
    'https://www.linkedin.com/in/perumalla-v-rama-kulasekhara-chakravarthi-1abb8a251',
  linkedinLabel: 'perumalla-v-rama-kulasekhara-chakravarthi',
  photoPath: asset('portrait-cutout.png'),
  photoWebp: asset('portrait-cutout.webp'),
  contactPhoto: asset('portrait-contact.jpg'),
  contactPhotoWebp: asset('portrait-contact.webp'),
}

export const hero = {
  headline: 'I build products that businesses run on — and some I run myself.',
  lede: 'Full stack developer and co-founder of PV Colab, Hyderabad. I think like an owner, not a contractor: I take an idea from a domain name to a live product — the site customers see, the dashboard behind it, the database, payments and the deployment that keeps it up. Then I hand it over in a state you can actually run.',
}

/**
 * The figures under the portrait. Every one is countable on this page:
 * four client case studies, two products of my own. Update when that changes.
 */
export const heroStats: Stat[] = [
  { value: '4', label: 'Client projects' },
  { value: '2', label: 'Own products' },
  { value: '6', label: 'Products built' },
]

/** The one-line stack strip under the fold. */
export const stack = [
  'React',
  'TypeScript',
  'Node',
  'Hono',
  'FastAPI',
  'Prisma',
  'PostgreSQL',
  'Cloudflare',
  'Docker',
] as const

/**
 * What a client can actually hire me for. Each one is backed by something
 * shipped further down the page — a longer list would be a menu, not a commitment.
 */
export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Development',
    summary:
      'A complete website, not a template with your logo on it. The public pages, the admin side that your team logs into, the database underneath, and the deployment that keeps it online.',
    includes: [
      'Public marketing site, server-rendered so it loads fast and ranks',
      'Staff dashboard and client portal with real roles and permissions',
      'REST API, relational schema and migrations you can keep running',
      'Content you can edit yourself — no developer needed for a price change',
      'Domain, SSL, deployment pipeline and a staging environment',
    ],
  },
  {
    id: 'app',
    title: 'App Development',
    summary:
      'Product applications people sign into and use every day — accounts, uploads, messaging, payments and the privacy rules around them, built to survive real users rather than a demo.',
    includes: [
      'Accounts, OTP and password sign-in, sessions and recovery',
      'File and photo uploads to private storage, never a public folder',
      'In-app messaging, notifications and membership tiers',
      'Payments and billing, with invoices that reconcile',
      'Privacy controls enforced on the server, not just hidden in the UI',
    ],
  },
  {
    id: 'saas',
    title: 'SaaS & Product Builds',
    summary:
      'Your idea, built the way I build my own products — with the business model in the code. Plans, renewals, invoices and an admin panel that runs the operation, not just a pretty front page.',
    includes: [
      'Product scoping that starts from how the business makes money',
      'Subscription plans, renewals, payment gateway and numbered invoices',
      'Admin panel for orders, customers, fulfilment and revenue',
      'Multi-tenant accounts — companies, teams, roles',
      'Launch support: hosting quote, running costs and handover docs',
    ],
  },
]
