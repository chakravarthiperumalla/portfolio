type Props = {
  text: string
  className?: string
}

/**
 * Renders a heading word by word, letter by letter, so motion.ts can raise
 * each letter out of its own mask on scroll. Screen readers get the plain
 * string once; the letters are decoration. Without JS (or under reduced
 * motion) the letters simply sit in place.
 */
export function SplitText({ text, className = '' }: Props) {
  return (
    <span className={`split ${className}`} aria-label={text} role="text">
      {text.split(' ').map((word, w) => (
        <span className="split__word" aria-hidden="true" key={`${word}-${w}`}>
          {[...word].map((char, c) => (
            <span className="split__char" key={c}>
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}
