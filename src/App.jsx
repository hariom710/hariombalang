import { lazy, Suspense } from "react"
import { MotionConfig } from "framer-motion"
import useHashNavigation from './hooks/useHashNavigation'
import useInViewport from './hooks/useInViewport'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Tech from './components/Tech'
import Works from './components/Works'
import Certificates from './components/Certificates'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GraphicsErrorBoundary from './components/errors/GraphicsErrorBoundary'
import { StarsFallback } from './components/errors/GraphicsFallbacks'

const StarsCanvas = lazy(() => import('./components/canvas/Stars'))

const App = () => {
  useHashNavigation()
  const [starsRef, shouldLoadStars] = useInViewport({ rootMargin: '400px 0px' })

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative z-0 bg-primary overflow-x-clip">
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
            <Hero />
          </div>
          <About />
          <Experience />
          <Tech />
          <Works />
          <Certificates />
          <CodingProfiles />
          <div ref={starsRef} className="relative z-0">
            <GraphicsErrorBoundary fallbackId="app-stars" FallbackComponent={StarsFallback}>
              {shouldLoadStars ? (
                <Suspense fallback={<StarsFallback />}>
                  <StarsCanvas />
                </Suspense>
              ) : (
                <StarsFallback />
              )}
            </GraphicsErrorBoundary>
            <div className="relative z-[1]">
              <Contact />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
