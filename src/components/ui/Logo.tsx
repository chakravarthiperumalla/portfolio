/**
 * The C monogram. Drawn as a CSS mask rather than an <img> so it inherits the
 * ink colour — one asset that recolours itself in light mode, dark mode and on
 * hover, instead of three exported files that drift apart.
 */
export function Logo({ className = '' }: { className?: string }) {
  return <span className={`logo ${className}`.trim()} aria-hidden="true" />
}
