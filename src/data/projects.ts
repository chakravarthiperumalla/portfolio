import type { Project } from '../types'

/**
 * Client work. Both entries are drawn from the project's own README and
 * architecture notes — no invented metrics, and both domains are live.
 */
export const projects: Project[] = [
  {
    id: 'pvcolab',
    name: 'PV Colab',
    domain: 'pvcolab.com',
    tagline: 'One agency, three surfaces, one deployment.',
    blurb:
      'A creative agency running its whole business on one application — the public website that wins the work, the staff dashboard that delivers it, and the client portal where the client watches it happen. All three are served by a single Cloudflare Worker.',
    problem:
      'An agency needs three different things from its web presence: a marketing site that sells, an internal tool that tracks every project and invoice, and somewhere clients can log in to see progress without emailing for an update. Buying those as three products means three logins, three bills, and data that never quite agrees with itself.',
    solution:
      'One Worker host-routes all three. The public host gets server-rendered pages, the dashboard host gets the staff application, the portal host gets the client one — same origin, same database, same deploy. Content is CMS-managed, so the agency edits its own services, pricing, testimonials and case studies without opening a ticket. Project chat is realtime through Durable Objects, and client files sit in private R2 rather than a public bucket.',
    features: [
      'Server-rendered public site — home, services, work, about, contact, legal and sitemap',
      'CMS-managed services, statistics, testimonials, FAQs and process phases',
      'Staff dashboard with owner / admin / member permissions',
      'Drag-and-drop project pipeline, timelines, assets, billing and invoice printing',
      'Client portal with per-client access grants issued from the dashboard',
      'Realtime project chat on Durable Objects; private file storage on R2',
      'CI with a protected production deployment workflow',
    ],
    tech: [
      'TypeScript',
      'Hono',
      'Preact',
      'Cloudflare Workers',
      'Durable Objects',
      'Neon PostgreSQL',
      'Drizzle',
      'Cloudflare R2',
    ],
    architecture: {
      summary:
        'A single Worker routes by hostname to three surfaces, all backed by the same Neon database, private R2 bucket and Durable Object chat rooms.',
      lanes: [
        {
          caption: 'Visitors',
          nodes: [
            { id: 'pub', label: 'Public visitor', kind: 'edge' },
            { id: 'staff', label: 'Agency staff', kind: 'edge' },
            { id: 'client', label: 'Client user', kind: 'edge' },
          ],
        },
        {
          caption: 'Edge',
          nodes: [
            { id: 'worker', label: 'Cloudflare Worker', note: 'Hono · host routing' },
            { id: 'ssr', label: 'Server-rendered pages', note: 'public host' },
            { id: 'spa', label: 'Dashboard + portal', note: 'same-origin bundles' },
          ],
        },
        {
          caption: 'Backing services',
          nodes: [
            { id: 'db', label: 'Neon PostgreSQL', kind: 'store', note: 'Drizzle schema' },
            { id: 'r2', label: 'Private R2', kind: 'store', note: 'client files' },
            { id: 'do', label: 'Durable Objects', note: 'realtime project rooms' },
            { id: 'mail', label: 'Resend + Turnstile', kind: 'edge' },
          ],
        },
      ],
    },
    contribution:
      'Sole developer — the host-routing architecture, the database schema and migrations, all three front ends, the permission model, the realtime chat layer and the deployment pipeline.',
    site: 'https://pvcolab.com',
  },
  {
    id: 'kesarikalyanam',
    name: 'Kesari Kalyanam',
    domain: 'kesarikalyanam.com',
    tagline: 'A matrimony platform where privacy is enforced, not implied.',
    blurb:
      'A working matrimony application — accounts, bio-data, photographs, matching, messaging, membership and payments. Built for families who share a phone rather than an email address, so the phone number is the account.',
    problem:
      'Matrimony is the hardest possible case for a privacy model. Members upload photographs and family detail they will not show to the whole internet, and the people searching are strangers by definition. Hiding a field in the interface is not privacy — the moment someone opens the network tab, it is back.',
    solution:
      'Every visibility rule is enforced on the server at the query, so a restricted photograph or a hidden contact number is never in the response to begin with. Identity is the mobile number — a code, then a password — because the intended members do not reliably have an email address. Photographs are written to server-side storage rather than a public folder, and membership tiers gate what a member can see and send.',
    features: [
      'Phone-number identity with OTP verification and a password step',
      'Bio-data, horoscope detail and photograph galleries per member',
      'Search and matching across member criteria',
      'Member-to-member messaging with membership gating',
      'Per-field privacy controls applied server-side at query time',
      'Membership tiers and payments',
      'Google account sign-in and linking for members who do have email',
    ],
    tech: ['React', 'Vite', 'TypeScript', 'Express', 'Prisma', 'Neon PostgreSQL', 'Cloudflare'],
    architecture: {
      summary:
        'The React client talks to one origin; the Express API applies every privacy rule in the query before the row ever reaches the response.',
      lanes: [
        {
          caption: 'Client',
          nodes: [
            { id: 'member', label: 'Member', kind: 'edge', note: 'phone + password' },
            { id: 'web', label: 'React · Vite', note: 'served from Cloudflare' },
          ],
        },
        {
          caption: 'API',
          nodes: [
            { id: 'api', label: 'Express API' },
            { id: 'auth', label: 'OTP + session' },
            { id: 'gate', label: 'Visibility rules', note: 'applied in the query' },
            { id: 'media', label: 'Photograph storage', kind: 'store' },
          ],
        },
        {
          caption: 'Data',
          nodes: [
            { id: 'prisma', label: 'Prisma' },
            { id: 'neon', label: 'Neon PostgreSQL', kind: 'store', note: 'pooled + direct' },
            { id: 'out', label: 'Only permitted fields', kind: 'edge' },
          ],
        },
      ],
    },
    contribution:
      'Sole developer — the data model and migrations, the authentication and privacy layers, the matching and messaging features, the React client, and the Cloudflare and Render deployment.',
    site: 'https://kesarikalyanam.com',
  },
]
