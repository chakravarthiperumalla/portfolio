# chakravarthi-portfolio

The personal site for **P V R K Chakravarthi** — Full Stack Developer, AI Engineer and
DevOps Engineer, Hyderabad.

A single-page React application. No backend, no CMS, no database. Every claim on
the page traces to the résumé PDF in `public/` or to a public GitHub repository;
repository figures are read live from GitHub's public API at page load.

---

## Assets

| Path | What it is |
| --- | --- |
| `public/portrait-cutout.webp` · `.png` | The hero portrait with its background removed, cropped to the subject. WebP is served first; the PNG is the fallback, and a monogram tile is the fallback to that. |
| `public/logo-mask.png` | The C monogram as a pure alpha mask. It is never drawn as an image — CSS masks `currentColor` through it, so one file recolours itself in light mode, dark mode and on hover. |
| `public/favicon.svg` · `apple-touch-icon.png` | Generated from the same mask. The SVG carries a `prefers-color-scheme` rule so the mark stays visible against dark browser chrome. |
| `public/P-V-R-K-Chakravarthi-AI-Engineer.pdf` | The résumé served by every download link. Replace this file whenever the résumé changes; the filename is referenced in `src/data/profile.ts`. |

**Regenerating the cut-out** — if the source photo changes, run `rembg` over it and
re-crop to the alpha bounding box, then export both formats:

```python
from rembg import remove, new_session
from PIL import Image
img = Image.open("source.jpg").convert("RGBA")
out = remove(img, session=new_session("isnet-general-use"), post_process_mask=True)
out = out.crop(out.getbbox())          # no dead margin around the subject
out.thumbnail((900, 1400), Image.LANCZOS)
out.save("public/portrait-cutout.png", optimize=True)
out.save("public/portrait-cutout.webp", "WEBP", quality=88, method=6)
```

Do **not** pass `alpha_matting=True` on a full-resolution image — it allocates a dense
Laplacian and runs out of memory.

---

## Running it

Requires Node 20 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build        # type-check, then emit dist/
npm run preview      # serve dist/ locally to check the production bundle
npm run typecheck    # types only, no emit
```

**Environment variables: none.** The GitHub call is unauthenticated and public.

---

## Deploying

The build output in `dist/` is entirely static — any static host works.

**Vercel or Netlify** — connect the repository, build command `npm run build`,
publish directory `dist`. Nothing else to configure.

**GitHub Pages** — if you publish to `https://<user>.github.io/` (a user site,
served from the domain root) the default config is correct. If you publish to a
project path such as `/portfolio/`, set `base: '/portfolio/'` in
`vite.config.ts`, otherwise the asset URLs will 404.

After deploying, update `<link rel="canonical">` and `og:image` in `index.html`
to the live absolute URL — Open Graph previews need an absolute image URL to
render in LinkedIn and WhatsApp.

---

## Where the content lives

All copy is data, not markup. To change what the site says, edit these files —
you should never need to touch a component.

```
src/data/profile.ts     name, roles, contact, hero copy, the three role claims
src/data/projects.ts    the three featured projects, incl. architecture diagrams
src/data/record.ts      skills, experience, education, certifications, side repos
src/data/techIcons.ts   brand marks for the marquee (generated — see below)
src/types.ts            the shapes those three files must satisfy
```

Adding a fourth featured project means appending one object to `projects` — the
alternating layout, the diagram and the case-study disclosure all follow from
the data.

The architecture diagrams are described declaratively as `lanes` of `nodes`.
A node's `kind` picks its rail treatment:

| `kind` | Rail | Means |
| --- | --- | --- |
| `step` *(default)* | solid grey | an ordinary processing stage |
| `edge` | solid accent, tinted fill | an input or output boundary |
| `model` | double accent | a language-model call |
| `store` | dashed | a datastore |

---

## Structure

```
index.html                  metadata, fonts, JSON-LD Person schema
public/                     cut-out portrait, résumé PDF, favicon, robots.txt
src/
  main.tsx                  entry — imports index.css then components.css
  App.tsx                   section order
  types.ts                  content contracts
  data/                     all copy (see above)
  hooks/
    useReveal.ts            IntersectionObserver reveal, reveal-once
    useGithubRepos.ts       live repo figures, degrades silently
  components/
    Masthead.tsx            the sticky link rail + scroll-anchored wordmark
    Hero.tsx                the poster fold: oversized word + cut-out portrait
    Practice.tsx            one row per role, each naming its evidence
    Projects.tsx            section wrapper
    ProjectRow.tsx          one alternating diptych row + case-study disclosure
    ui/Diagram.tsx          renders an Architecture into a flow figure
    ui/SectionHead.tsx      the two-tone heading used by every section
    ui/RoleTyper.tsx        types the three roles one after another in the hero
    ui/Logo.tsx             the C monogram, drawn as a CSS mask
    ui/TechMarquee.tsx      the right-to-left technology strip
    Skills.tsx              the marquee + the horizontal skills track
    AlsoBuilt.tsx           supporting repos with live GitHub data
    Record.tsx              skills spec sheet, experience, education, certs
    Contact.tsx             linked contact details (no form)
    Footer.tsx
  styles/
    tokens.css              the whole design system: colour, type, space, motion
    index.css               base layer, layout helpers, shared affordances
    components.css          section styling
    effects.css             scroll-driven effects — loaded last so its rules win
```

`components.css` is imported from `main.tsx` **after** `index.css` on purpose.
Importing it from the top of `index.css` instead puts it earlier in the cascade,
where the base `.link` and `.diptych` rules silently override it.

---

## Scroll-driven effects

Five effects live in `src/styles/effects.css`, and **all of them are built on CSS
scroll-driven animations** (`animation-timeline: view()` / a named `view-timeline`)
rather than scroll event listeners. Nothing runs on the main thread while the page
scrolls, and there is no layout thrash.

| Effect | How it works |
| --- | --- |
| **Parallax** | `.parallax` on the poster word, portrait, project diagrams and hero meta. Each sets `--parallax-shift`; travel is a few dozen pixels, so it reads as depth rather than the page sliding apart. |
| **Projects progress** | The section owns `view-timeline-name: --projects`; the bar scales X against it. |
| **Technology marquee** | The track holds the icon list twice and translates exactly `-50%`, so the loop is seamless with nothing measured at runtime. Pauses on hover and on focus-within. |
| **Horizontal skills** | Above 60 rem the section pins and the track slides against its own view timeline. Below that it is a plain swipeable row — the right behaviour on touch anyway. |
| **Logo recolour** | A CSS mask over `currentColor`, so the mark follows the theme. |

Two rules held throughout: where `animation-timeline` is unsupported the page renders
**static rather than half-broken** (the progress bar removes itself entirely, since an
empty rail reads as a bug), and every effect is cancelled under
`prefers-reduced-motion: reduce` — the marquee stops and becomes swipeable, the skills
section unpins, the parallax and progress bar disappear.

### Regenerating the technology icons

`src/data/techIcons.ts` is generated from `simple-icons` (CC0), a **dev** dependency —
the 3,453-icon package must never reach the bundle. To change the list, edit the `want`
array in the snippet below and re-run it from the project root:

```bash
node --input-type=module -e "
import * as si from 'simple-icons';
import { writeFileSync } from 'node:fs';
const want = [['siReact','React'], ['siPython','Python'] /* … */];
const rows = want.map(([k, label]) => \`  { name: '\${label}', path: '\${si[k].path}' },\`);
writeFileSync('src/data/techIcons.ts', 'export type TechIcon = { name: string; path: string }

export const techIcons: TechIcon[] = [
' + rows.join('
') + '
]
');
"
```

**AWS is deliberately absent from the marquee.** simple-icons no longer ships an Amazon
mark, and drawing one from memory would put a wrong logo on the page. AWS stays in the
skills track and in the certifications, where it is stated in words.

---

## Design system

Derived from two poster-style CV references supplied by the owner. What was taken:
one oversized condensed word running edge to edge, the subject cut out in front of it,
two-tone section headings, numbered entries, and a single hot accent on a committed
ground. What was deliberately **not** taken: skill percentage bars, testimonial cards,
and tenure badges — all three would have meant inventing content.

- **Paper** warm cream `oklch(96.5% 0.013 88)` · **accent** terracotta
  `oklch(56% 0.148 42)`, used at under 3 % of any viewport.
- **Display** Anton — the poster word, section heads, project titles, numerals. It is a
  display face and is only ever used oversized and uppercase.
- **Body** IBM Plex Sans — all prose, and every heading Anton is too heavy for.
- **Outlier** JetBrains Mono — one role only: the machine register (labels, technical
  tags, architecture-diagram nodes).

Three families is the ceiling and this uses exactly three. Colour is OKLCH throughout;
spacing is a 4 pt scale with role names. Every value is a token in `tokens.css`, and no
component inlines a raw colour or font.

The poster word is sized in `vw` (`--text-poster`) so twelve Anton capitals span 97.8 %
of the viewport at every width from 320 px up. If the word changes length, that
multiplier has to be re-tuned — measure the text run, not the block box.

Dark mode follows `prefers-color-scheme` — same anchor hue, only lightness and chroma
move, which lands it close to the darker of the two references. There is no theme
toggle by design.

Beyond the scroll effects above, motion is four primitives and nothing else: a staggered reveal on the hero and each
project row, a drawn underline on links, the case-study disclosure animating
`grid-template-rows`, and the hero role line typing itself. All of it collapses under
`prefers-reduced-motion: reduce` — the role line then renders as a plain
`Full Stack Developer · AI Engineer · DevOps Engineer`.

**The typed role line** (`ui/RoleTyper.tsx`) hides its animating string from assistive
technology, which would otherwise announce every keystroke, and exposes the full list once
as static text instead. `.roles` carries a `min-height` so the layout does not jump as the
string types and deletes.

---

## Verified

Checked in a headless browser at 320 / 375 / 768 / 1440 px:

- no horizontal page scroll at any width
- heading order `h1 → h2 → h3 → h4` with no skipped levels
- skip link is the first tab stop and becomes visible on focus
- the case-study disclosure toggles on `Enter`, reports `aria-expanded`, and is
  `inert` while collapsed, so its links stay out of the tab order
- every internal anchor resolves; every external link carries
  `rel="noreferrer noopener"`
- no touch target below 24 px tall
- 27 sampled text/background pairs meet WCAG AA in both light and dark
- the role line cycles all three roles, and its box height never changes
- the progress bar advances, the skills track slides while pinned, and the marquee
  loops seamlessly — each confirmed by reading computed transforms, not by eye
- under `prefers-reduced-motion` the marquee, parallax, progress bar and pinning are
  all confirmed off
- the poster word fills the viewport without the document scrolling horizontally
- no console errors or warnings
