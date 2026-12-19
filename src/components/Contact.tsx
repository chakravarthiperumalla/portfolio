import { profile } from '../data/profile'

const channels = [
  {
    key: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    key: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    external: false,
  },
  {
    key: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    key: 'GitHub',
    value: profile.githubUser,
    href: profile.github,
    external: true,
  },
  {
    key: 'Instagram',
    value: profile.instagramHandle,
    href: profile.instagram,
    external: true,
  },
]

/** Final call. Every line is a live link — no form, nothing to submit. */
export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="page diptych contact__grid">
        <div className="contact__text">
          <h2 className="contact__title">
            Let’s build <em>something that holds up.</em>
          </h2>
          <p className="lede contact__lede">
            Taking on new web, app and SaaS projects. Tell me what the business needs to do and I
            will tell you what it takes — and I will build it like it is my own product. The
            fastest route is a call; everything below works too.
          </p>

          <dl className="channels">
            {channels.map((channel) => (
              <div className="channels__row" key={channel.key}>
                <dt className="label channels__key">{channel.key}</dt>
                <dd className="channels__value">
                  <a
                    className="link channels__link"
                    href={channel.href}
                    {...(channel.external
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                  >
                    {channel.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <p className="contact__cta">
            <a className="chip chip--primary" href={`mailto:${profile.email}`}>
              Email me about a project
            </a>
          </p>
        </div>

        <figure className="contact__figure parallax">
          <picture>
            <source srcSet={profile.contactPhotoWebp} type="image/webp" />
            <img
              className="contact__photo"
              src={profile.contactPhoto}
              alt={`${profile.name} in the studio`}
              width={900}
              height={1352}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </figure>
      </div>
    </section>
  )
}
