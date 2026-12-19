import { useCallback, useEffect, useState } from 'react'
import { Contact } from './components/Contact'
import { Marquee } from './components/Marquee'
import { initMotion } from './motion'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Masthead } from './components/Masthead'
import { Preloader } from './components/Preloader'
import { Products } from './components/Products'
import { Projects } from './components/Projects'
import { Services } from './components/Services'

export default function App() {
  const [ready, setReady] = useState(false)
  const handleDone = useCallback(() => setReady(true), [])

  /* The poster letters and the first fold key off this, so the page performs
     to someone who is actually looking at it rather than behind the curtain. */
  useEffect(() => {
    document.documentElement.dataset.ready = String(ready)
  }, [ready])

  /* Scroll and pointer motion starts once the curtain has lifted. */
  useEffect(() => (ready ? initMotion() : undefined), [ready])

  return (
    <>
      {ready ? null : <Preloader onDone={handleDone} />}

      <a className="skip-link" href="#work">
        Skip to the work
      </a>
      <Masthead />

      {/* Cursor follower and scroll meter, driven by motion.ts. */}
      <div className="cursor" data-state="hidden" aria-hidden="true">
        <span className="cursor__label" />
      </div>
      <div className="meter" aria-hidden="true">
        <span className="meter__value tnum">000</span>
        <span className="meter__unit">%</span>
      </div>
      <div className="scrollbar" aria-hidden="true" />
      <main id="main">
        <Hero />
        <Marquee items={['Websites', 'Web apps', 'SaaS products', 'Dashboards', 'Payments', 'Deployment']} />
        <Services />
        <Projects />
        <Products />
        <Marquee reverse items={['Co-founder · PV Colab', 'Hyderabad', 'Taking new projects', 'Let’s build']} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
