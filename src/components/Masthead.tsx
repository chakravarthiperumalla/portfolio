import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { Logo } from './ui/Logo'

const sections = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#products', label: 'Products' },
  /* Goes to the same place as the "Hire me" action at the end of the rail.
     On a narrow phone the rail cannot hold both, and the one that gets
     dropped is the plain link, not the call to action. */
  { href: '#contact', label: 'Contact', duplicatesCta: true },
]

/**
 * A single link rail carrying the monogram and the section links. The rail
 * gains a hairline once the poster word has scrolled past it.
 */
export function Masthead() {
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById('masthead-sentinel')
    if (!sentinel || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div id="masthead-sentinel" aria-hidden="true" />

      <nav className="railnav" data-pinned={pinned} aria-label="Primary">
        <div className="page railnav__inner">
          <a className="railnav__mark" href="#top" aria-label={`${profile.name} — back to top`}>
            <Logo />
          </a>
          <ul className="railnav__list">
            {sections.map((section) => (
              <li key={section.href} data-duplicates-cta={section.duplicatesCta || undefined}>
                <a className="railnav__link" href={section.href}>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="railnav__link railnav__link--accent" href="#contact">
            Hire me
          </a>
        </div>
      </nav>
    </>
  )
}
