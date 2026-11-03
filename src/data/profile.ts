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
  roles: ['Freelance Web Developer', 'Full Stack Developer', 'App Developer'],
  title: 'Freelance Web Developer',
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
  headline: 'I build the website your business actually runs on.',
  lede: 'Freelance web and app developer in Hyderabad. I take a business from a domain name to a live, working product — the public site, the dashboard behind it, the database, and the deployment that keeps it up.',
}

/**
 * The two figures under the portrait. Both are countable and both are on this
 * page: two clients, two live sites. They go up when that stops being true.
 */
export const heroStats: Stat[] = [
  { value: '2', label: 'Satisfied clients' },
  { value: '2', label: 'Projects delivered' },
]

/** The one-line stack strip under the fold. */
export const stack = [
  'React',
  'TypeScript',
  'Node',
  'Hono',
  'Prisma',
  'PostgreSQL',
  'Cloudflare',
  'Docker',
] as const

/**
 * What a client can actually hire me for. Two services, because two is what I
 * deliver end to end — a longer list would be a menu, not a commitment.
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
]
