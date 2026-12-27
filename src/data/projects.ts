import type { Product, Project } from '../types'

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

/**
 * Client work. Every entry is drawn from the project's own README and
 * architecture notes — no invented metrics. A project links out only where a live site exists.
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
    contribution:
      'Co-founder of PV Colab and its sole developer — the host-routing architecture, the database schema and migrations, all three front ends, the permission model, the realtime chat layer and the deployment pipeline.',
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
    contribution:
      'Sole developer — the data model and migrations, the authentication and privacy layers, the matching and messaging features, the React client, and the Cloudflare and Render deployment.',
    site: 'https://kesarikalyanam.com',
  },
  {
    id: 'cementkottu',
    name: 'Pullayya Gari Cement Kottu',
    domain: 'pullayyagaricementkottu.com',
    tagline: 'A small-town building-materials shop, online in its own language.',
    blurb:
      'The website of Sri Rama Mohana Agencies, a cement and building-materials shop in Bhimavaram. Telugu first, English with one tap, every brand the shop stocks — and an enquiry list that lands straight in the owner’s WhatsApp.',
    problem:
      'A local shop’s customers are masons, contractors and families building a house. They search in Telugu, they ask on WhatsApp, and rates change every day — so a price list goes stale by lunchtime and an English-only catalogue talks past the people who actually buy.',
    solution:
      'A bilingual catalogue with no prices: customers pick products into an enquiry list and send it on WhatsApp in one tap, so the owner quotes today’s rate in the chat he already lives in. The owner runs everything — products, brands, services, videos, shop details — from a private admin panel, with zero code and zero monthly bill.',
    features: [
      'Telugu by default, English with one tap, across the whole site',
      'Catalogue of cement, white cement, waterproofing, adhesives, paints and more by brand',
      'Enquiry list sent to the shop on WhatsApp — no prices to go stale',
      'Private admin panel: products, stock, brands, services, videos, About posts',
      'One-click JSON backup of the whole catalogue',
      'Security headers, sitemap, 404 page and Search Console set up for local SEO',
      'Runs entirely on free tiers — the only bill is the domain',
    ],
    tech: ['HTML', 'JavaScript', 'Supabase', 'Cloudflare Workers', 'WhatsApp deep links'],
    contribution:
      'Sole developer — the bilingual front end, the WhatsApp enquiry flow, the Supabase schema and admin panel, the Cloudflare deployment, domain and SEO setup, and the owner’s handover guide.',
    site: 'https://pullayyagaricementkottu.com',
  },
  {
    id: 'tapcard',
    name: 'TapCard',
    domain: 'NFC business-card SaaS',
    tagline: 'Tap a card, open a profile. The whole business behind it, built in.',
    blurb:
      'A complete platform for a company that sells NFC business cards: customers pick a design and a plan, pay, and get their own link that the card taps straight to. Behind it, an admin panel runs the real operation — making cards, shipping, renewals and revenue.',
    problem:
      'Selling a smart business card is not one product, it is four: a storefront that sells, a profile page that has to look good on every phone, a subscription that renews every year, and a fulfilment line that turns an order into a written NFC chip in a courier envelope. Stitched together from separate tools, every order becomes manual work.',
    solution:
      'One platform covers the whole journey. A 3D scroll-story landing page and a carousel of ten designs sell the card; checkout claims a unique link and takes payment through Razorpay; the backend creates the account, the live profile and the subscription in one step. The admin panel walks each order from “make cards” to writing the chip, courier tracking and a WhatsApp message to the customer — and corporate accounts give every employee a page under the company’s link.',
    features: [
      '3D scroll-story landing page and a circular carousel of ten card designs',
      'Shop with Free / Pro / Premium plans and a live username check',
      'Razorpay checkout, numbered PDF invoices and yearly renewals',
      'Corporate accounts — one company link, a page for every employee',
      'Admin pipeline: make cards → write NFC chips → courier tracking → WhatsApp the customer',
      'Template builder with live preview, plus revenue and renewal dashboards',
      'Password, email-code and Google sign-in; photo and PDF uploads to Cloudflare R2',
    ],
    tech: ['React', 'TypeScript', 'Three.js', 'FastAPI', 'PostgreSQL', 'Razorpay', 'Cloudflare R2'],
    contribution:
      'Sole developer — the 3D marketing site, the shop and checkout, the FastAPI backend and data model, the admin and fulfilment pipeline, corporate accounts, invoicing, and the hosting quote and handover documents for the client.',
  },
]

/**
 * Products I founded and build myself. Drawn from each repository's README;
 * the status line says exactly how far along each one is.
 */
export const products: Product[] = [
  {
    id: 'smilecare',
    name: 'SmileCare',
    category: 'Clinic booking platform · PV Colab demo',
    tagline: 'A dental clinic site where patients book a real slot in under a minute.',
    blurb:
      'Small clinics still take most bookings by phone — calls go unanswered mid-treatment and the same slot gets promised twice. SmileCare is the product we built at PV Colab to fix that for clinics and local service businesses: live slots, a staff panel and an AI receptionist.',
    highlights: [
      'Live 30-minute slot booking — taken slots grey out for the next visitor',
      'Double-bookings and out-of-hours requests refused by the database itself',
      'Patient data behind row-level security: the public can book, never read',
      'Private staff panel with status tracking and one-tap WhatsApp replies',
      'AI receptionist chat that checks slots and books after a read-back',
    ],
    tech: ['JavaScript', 'Supabase', 'Postgres RLS', 'Cloudflare Pages', 'Workers AI'],
    status: 'Live demo · concept product by PV Colab',
    image: {
      webp: asset('smilecare-mobile.webp'),
      jpg: asset('smilecare-mobile.jpg'),
      alt: 'SmileCare on a phone: “Gentle dentistry, on your schedule” with Book an appointment',
    },
    site: 'https://smilecare.pvcolab.com',
    siteLabel: 'smilecare.pvcolab.com',
  },
  {
    id: 'followup',
    name: 'FollowUp',
    category: 'WhatsApp CRM for micro businesses',
    tagline: 'The customer notebook for people who sell on WhatsApp.',
    blurb:
      'Most small sellers in India run their business out of WhatsApp and memory. FollowUp gives them a pocket CRM: who to follow up today, who owes money, and a one-tap WhatsApp message in the customer’s own language. Speak a note in Telugu or Hindi and it fills itself in.',
    highlights: [
      '“Today” list of every customer due for a follow-up',
      'Money owed, tracked per customer, with a running total',
      'One-tap WhatsApp messages in English, Telugu or Hindi',
      'Voice notes in any mix of languages, turned into customer records by an LLM',
      'Installable offline app — data stays on the seller’s phone',
    ],
    tech: ['JavaScript', 'PWA', 'Service Worker', 'Node', 'LLM voice parsing', 'WhatsApp'],
    status: 'Working app · installable on any phone',
    image: {
      webp: asset('followup-mobile.webp'),
      jpg: asset('followup-mobile.jpg'),
      alt: 'FollowUp “Today” screen: three customers to message, money owed and one-tap WhatsApp reminders',
    },
  },
]
