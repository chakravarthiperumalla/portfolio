import { profile } from '../data/profile'
import { supportingRepos } from '../data/record'
import { formatUpdated, useGithubRepos } from '../hooks/useGithubRepos'
import { SectionHead } from './ui/SectionHead'

/**
 * The engineering half of the résumé, pulled from real repositories. Star,
 * language and last-push figures come from GitHub's public API at page load;
 * when that call is rate-limited the rows simply render without them rather
 * than showing a number nobody can verify.
 */
export function AlsoBuilt() {
  const { stats, status } = useGithubRepos()

  return (
    <section className="section" id="repos">
      <div className="page">
        <SectionHead lead="Full-Stack" trail="Applications">
          Complete applications, front to back — REST services, relational schemas, auth, and the
          interfaces on top of them. Figures below are read live from GitHub.
        </SectionHead>

        <ul className="repos">
          {supportingRepos.map((repo) => {
            const live = stats[repo.name]
            return (
              <li className="repo" key={repo.name}>
                <div className="repo__head">
                  <h3 className="repo__title">
                    <a
                      className="repo__link"
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {repo.title}
                    </a>
                  </h3>
                  <p className="tag repo__slug">{repo.name}</p>
                </div>

                <p className="prose repo__blurb">{repo.blurb}</p>

                <ul className="tag-list repo__tech">
                  {repo.tech.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

                {live ? (
                  <p className="tag repo__stats tnum">
                    {live.language ? <span>{live.language}</span> : null}
                    {live.stars > 0 ? (
                      <span>
                        {live.stars} {live.stars === 1 ? 'star' : 'stars'}
                      </span>
                    ) : null}
                    {live.forks > 0 ? (
                      <span>
                        {live.forks} {live.forks === 1 ? 'fork' : 'forks'}
                      </span>
                    ) : null}
                    <span>Updated {formatUpdated(live.updated)}</span>
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>

        <p className="repos__foot">
          <a className="link" href={profile.github} target="_blank" rel="noreferrer noopener">
            All repositories on GitHub
          </a>
          {status === 'unavailable' ? (
            <span className="tag repos__note">
              Live GitHub figures unavailable right now — the public API is rate-limited.
            </span>
          ) : null}
        </p>
      </div>
    </section>
  )
}
