import { AlsoBuilt } from './components/AlsoBuilt'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Masthead } from './components/Masthead'
import { Practice } from './components/Practice'
import { Projects } from './components/Projects'
import { Record } from './components/Record'
import { Skills } from './components/Skills'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to the work
      </a>
      <Masthead />
      <main id="main">
        <Hero />
        <Practice />
        <Projects />
        <AlsoBuilt />
        <Skills />
        <Record />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
