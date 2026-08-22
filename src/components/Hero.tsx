import { useState } from 'react'
import { heroMeta, hero, profile, stack } from '../data/profile'
import { RoleTyper } from './ui/RoleTyper'
import { useReveal } from '../hooks/useReveal'

/**
 * The poster fold, taken from the references: one enormous condensed word
 * running edge to edge, the subject cut out in front of it on an accent disc,
 * and everything else set small underneath.
 */
export function Hero() {
  const ref = useReveal<HTMLElement>()
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section className="hero reveal" id="top" ref={ref}>
      <p className="hero__poster parallax" aria-hidden="true">
        {profile.posterWord}
      </p>

      <div className="page hero__body">
        <div className="hero__grid">
          <div className="hero__text" style={{ ['--i' as string]: 0 }}>
            <p className="label hero__greeting">Hello, I’m</p>
            <RoleTyper roles={profile.roles} />

            <h1 className="hero__statement">{hero.headline}</h1>
            <p className="prose hero__lede">{hero.lede}</p>

            <div className="hero__actions">
              <a className="chip chip--primary" href="#work">
                View the work
              </a>
              <a className="chip" href={profile.resumePath} download>
                Download résumé
              </a>
            </div>

            <ul className="hero__links">
              <li>
                <a className="link" href={profile.github} target="_blank" rel="noreferrer noopener">
                  GitHub
                </a>
              </li>
              <li>
                <a
                  className="link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="link" href={`mailto:${profile.email}`}>
                  Email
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
                    alt={`${profile.name}, AI Engineer, Hyderabad`}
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
                <span className="portrait__badge-text">Open to engineering roles</span>
              </span>
            </figure>

            <dl className="meta">
              {heroMeta.map((entry) => (
                <div className="meta__row" key={entry.key}>
                  <dt className="label meta__key">{entry.key}</dt>
                  <dd className="meta__value">{entry.value}</dd>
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
