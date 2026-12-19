import { useCallback, useEffect, useState } from 'react'
import { Contact } from './components/Contact'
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

  return (
    <>
      {ready ? null : <Preloader onDone={handleDone} />}

      <a className="skip-link" href="#work">
        Skip to the work
      </a>
      <Masthead />
      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
