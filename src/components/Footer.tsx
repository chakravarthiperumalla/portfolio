import { profile } from '../data/profile'

/** Ft2 · Inline-rule single line. The contact section above does the work. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="foot">
      <div className="page">
        <hr className="rule" />
        <p className="foot__line">
          <span>
            © {year} {profile.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{profile.location}</span>
          <span aria-hidden="true">·</span>
          <span>Set in Newsreader and IBM Plex Sans</span>
        </p>
      </div>
    </footer>
  )
}
