import { techIcons } from '../../data/techIcons'

/**
 * The technology strip that runs right to left above the skills.
 *
 * The track holds the icon list twice and translates by exactly half its width,
 * so the loop is seamless without measuring anything at runtime. The duplicate
 * is hidden from assistive technology, and the whole thing freezes under
 * `prefers-reduced-motion` — it becomes a plain, quietly scrollable row.
 */
export function TechMarquee() {
  return (
    <div className="marquee" role="group" aria-label="Technologies I work in">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul className="marquee__list" key={copy} aria-hidden={copy === 1 || undefined}>
            {techIcons.map((icon) => (
              <li className="marquee__item" key={`${copy}-${icon.name}`}>
                <svg
                  className="marquee__glyph"
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={copy === 0 ? icon.name : undefined}
                  aria-hidden={copy === 1 || undefined}
                  focusable="false"
                >
                  <path d={icon.path} />
                </svg>
                <span className="marquee__name">{icon.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
