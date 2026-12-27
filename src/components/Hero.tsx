import { useState } from 'react'
import { hero, heroStats, profile, stack } from '../data/profile'
import { PosterName } from './ui/PosterName'
import { RoleTyper } from './ui/RoleTyper'
import { useReveal } from '../hooks/useReveal'

/**
 * The poster fold: one enormous condensed name running edge to edge, the
 * subject cut out in front of it on an accent disc, and the two figures that
 * matter directly under the photograph.
 */
export function Hero() {
  const ref = useReveal<HTMLElement>()
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section className="hero reveal" id="top" ref={ref}>
      <div className="hero__name">
        <p className="hero__poster parallax" aria-hidden="true">
          <PosterName word={profile.posterWord} />
        </p>

        {/* Shares the name's box, so it stays under its last letters at any width. */}
        <p className="cofounder">
          <span className="label">Co-founder</span>
          <span className="cofounder__name">PV Colab</span>
        </p>
      </div>

      <div className="page hero__body">
        <div className="hero__grid">
          <div className="hero__text" style={{ ['--i' as string]: 0 }}>
            <p className="label hero__greeting">Hello, I’m</p>
            <RoleTyper roles={profile.roles} />

            <h1 className="hero__statement">{hero.headline}</h1>
            <p className="prose hero__lede">{hero.lede}</p>

            <div className="hero__actions">
              <a className="chip chip--primary" href={`tel:${profile.phoneHref}`}>
                Call me
              </a>
              <a className="chip" href="#work">
                See the work
              </a>
              <a className="chip" href="#contact">
                Start a project
              </a>
            </div>

            {/* The number itself is not set here — it lives in the contact
                section. Up here it is an action, not a string to read off. */}
            <ul className="hero__links">
              <li>
                <a className="link" href={`mailto:${profile.email}`}>
                  Email
                </a>
              </li>
              <li>
                <a className="link" href={profile.github} target="_blank" rel="noreferrer noopener">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="hero__aside" style={{ ['--i' as string]: 1 }}>
            <figure className="portrait parallax">
              <span className="portrait__disc" aria-hidden="true" />
              {photoFailed ? (
                <div className="portrait__fallback" role="img" aria-label={profile.name}>
                  <span aria-hidden="true">PC</span>
                </div>
              ) : (
                <picture>
                  <source srcSet={profile.photoWebp} type="image/webp" />
                  <img
                    className="portrait__img"
                    src={profile.photoPath}
                    alt={`${profile.name}, founder and full stack developer, Hyderabad`}
                    width={593}
                    height={1090}
                    /* LCP element — never lazy-loaded. */
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setPhotoFailed(true)}
                  />
                </picture>
              )}
              <span className="portrait__badge" aria-hidden="true">
                <span className="portrait__badge-text">Taking new projects</span>
              </span>
            </figure>

            {/* The only thing under the photograph: countable figures.
                dt precedes dd as the spec requires; the cell reverses them
                visually so the number reads first. */}
            <dl className="scorecard">
              {heroStats.map((stat) => (
                <div className="scorecard__cell" key={stat.label}>
                  <dt className="label scorecard__label">{stat.label}</dt>
                  <dd className="scorecard__value tnum">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ul className="stackstrip" aria-label="Core stack">
          {stack.map((item) => (
            <li className="stackstrip__item" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
