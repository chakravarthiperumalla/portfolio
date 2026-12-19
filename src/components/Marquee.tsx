type Props = {
  items: readonly string[]
  /** Runs right-to-left by default; `reverse` flips it. */
  reverse?: boolean
}

/**
 * A full-bleed band of oversized words that loops forever. motion.ts drives
 * it and ties its speed and direction to how fast the visitor is scrolling.
 * The track holds the list twice so the loop has no seam.
 */
export function Marquee({ items, reverse = false }: Props) {
  const run = items.flatMap((item) => [item, '✦'])

  return (
    <div className="marquee" data-reverse={reverse || undefined} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <span className="marquee__run" key={copy}>
            {run.map((word, i) => (
              <span
                className={word === '✦' ? 'marquee__star' : i % 4 === 2 ? 'marquee__word marquee__word--outline' : 'marquee__word'}
                key={i}
              >
                {word}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
