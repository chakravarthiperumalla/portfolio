type Props = {
  /** The word to set edge-to-edge. Rendered one letter per span. */
  word: string
}

/**
 * The poster name, animated letter by letter.
 *
 * The letters stay real Anton text in the DOM rather than becoming WebGL
 * geometry: the size of this word is tuned so that twelve capitals span the
 * viewport at every width from 320px up, and a text mesh would throw that
 * tuning away for a worse-kerned copy. So the animation is applied to the
 * type instead — each letter rises and settles on its own slight delay, driven
 * entirely by CSS so it composites on the GPU and costs nothing per frame.
 *
 * It waits for `:root[data-ready="true"]`, which the shell sets when the
 * preloader curtain lifts, so the word performs to someone who is watching.
 * Under reduced motion the letters are simply there.
 */
export function PosterName({ word }: Props) {
  const letters = [...word]

  return (
    <span className="poster" aria-hidden="true">
      {letters.map((letter, i) => (
        <span
          className="poster__letter"
          key={`${letter}-${i}`}
          style={{ ['--i' as string]: i }}
        >
          {letter}
        </span>
      ))}
    </span>
  )
}
