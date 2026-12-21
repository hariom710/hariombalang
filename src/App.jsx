import { useEffect } from "react"
import { BrowserRouter } from "react-router-dom"
import { MotionConfig } from "framer-motion"
import { usePrefersReducedMotion } from "./utils/usePrefersReducedMotion"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import StarsCanvas from './components/canvas/Stars'
import Footer from './components/Footer'

const App = () => {
  const reduceMotion = usePrefersReducedMotion()
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return undefined
    const target = document.getElementById(hash.slice(1))
    if (!target) return undefined
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion={reduceMotion ? 'user' : 'never'}>
        <div className="relative z-0 bg-primary">
          <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
            <Navbar />
            <Hero />
          </div>
          <main>
            <About />
            <Experience />
            <TechStack />
            <Projects />
            <Certifications />
            <CodingProfiles />
            <div className="relative z-0">
              <StarsCanvas />
              <div className="relative z-[1]">
                <Contact />
                <Footer />
              </div>
            </div>
          </main>
        </div>
      </MotionConfig>
    </BrowserRouter>
  )
}

export default App