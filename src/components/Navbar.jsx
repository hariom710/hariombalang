import { useState, useEffect, useRef } from 'react'
import { styles } from '../styles'
import { logo, menu, close } from '../assets'
import { navLinks, resumeUrl } from '../constants'
import { Button } from './ui'

const Navbar = () => {
  const [active, setActive] = useState("")
  const [toggle, setToggle] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!toggle) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setToggle(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [toggle])

  return (
    <header className="w-full fixed top-0 z-20 bg-primary/95 backdrop-blur-sm border-b border-[var(--color-border)]/40">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--color-accent)] focus:text-white focus:font-medium"
      >
        Skip to main content
      </a>

      <nav className={`${styles.paddingX} w-full flex items-center py-2`} aria-label="Primary navigation">
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 min-h-[44px]"
            onClick={(e) => {
              e.preventDefault()
              setActive("")
              if (window.location.hash) {
                window.history.pushState(null, '', window.location.pathname || '/')
              }
              window.scrollTo(0, 0)
            }}
          >
            <img src={logo} alt="Hariom Balang logo" className="w-30 h-11 object-contain" />

            <p className="text-white text-[18px] font-bold cursor-pointer flex">
              Hariom&nbsp;<span>Balang</span>
            </p>
          </a>

          {/* Desktop Menu */}
          <ul className="list-none hidden sm:flex flex-row gap-8 lg:gap-10 items-center">
            {navLinks.map((nav) => (
              <li
                key={nav.id}
                className={`${active === nav.title ? "text-white" : "text-secondary"} hover:text-white text-[17px] font-medium cursor-pointer`}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`} className="inline-flex items-center min-h-[44px] px-1">
                  {nav.title}
                </a>
              </li>
            ))}

            {/* Resume Button */}
            <li>
              <Button
                as="a"
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                Resume
              </Button>
            </li>
          </ul>

          {/* Mobile Menu */}
          <div className="sm:hidden flex flex-1 justify-end items-center">
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={toggle}
              aria-controls="mobile-navigation-menu"
              aria-label={toggle ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setToggle((prev) => !prev)}
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
            >
              <img
                src={toggle ? close : menu}
                alt=""
                aria-hidden="true"
                className="w-[27px] h-[27px] object-contain"
              />
            </button>

            <div
              id="mobile-navigation-menu"
              className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient border border-[var(--color-border)] absolute top-20 right-0 mx-4 my-2 min-w-[180px] z-10 rounded-xl shadow-lg`}
            >
              <ul className="list-none flex flex-col gap-3 w-full">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`${active === nav.title ? "text-white" : "text-secondary"} font-medium text-[15px] cursor-pointer`}
                    onClick={() => {
                      setToggle(false)
                      setActive(nav.title)
                    }}
                  >
                    <a href={`#${nav.id}`} className="flex items-center py-2 min-h-[44px]">
                      {nav.title}
                    </a>
                  </li>
                ))}

                {/* Resume Button */}
                <li className="pt-1">
                  <Button
                    as="a"
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    className="w-full"
                  >
                    Resume
                  </Button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
