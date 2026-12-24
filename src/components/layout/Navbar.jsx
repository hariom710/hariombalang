import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { styles } from '../../styles'
import { logo, menu, close } from '../../assets'
import { navLinks } from '../../constants'

const Navbar = () => {
  const [active, setActive] = useState("")
  const [toggle, setToggle] = useState(false)

  useEffect(() => {
    if (!toggle) return undefined
    const handleEscape = (event) => {
      if (event.key === 'Escape') setToggle(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [toggle])

  return (
    <header>
    <nav className={`${styles.paddingX} w-full flex items-center fixed top-0 z-20 bg-primary`}>
      
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>

        {/* Logo */}
        <Link
          to="/"
          className='flex shrink-0 items-center gap-2'
          onClick={() => {
            setActive("")
            window.scrollTo(0, 0)
          }}
        >
          <img src={logo} alt='logo' className='w-30 h-12 object-contain' />

          <p className='text-white text-[18px] font-bold cursor-pointer flex whitespace-nowrap'>
            Hariom&nbsp;<span>Balang</span>
          </p>
        </Link>

        {/* Desktop Menu */}
        <ul className='list-none hidden nav:flex flex-row gap-10 items-center'>

          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${active === nav.title ? "text-white" : "text-secondary"} hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}

          {/* Resume Button */}
          <li>
            <a
              href="https://drive.google.com/file/d/1TuRVhUbJ5A7uhiCzmYMH6hK_aVup206Y/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#7a4ad4] text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-[#5f38ad] transition pointer-events-auto"
            >
              Resume
            </a>
          </li>

        </ul>

        {/* Mobile Menu */}
        <div className='nav:hidden flex flex-1 justify-end items-center'>

          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[27px] h-[27px] object-contain cursor-pointer pointer-events-auto'
            onClick={() => setToggle(!toggle)}
          />

          <div className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[160px] z-10 rounded-xl pointer-events-auto`}>

            <ul className='list-none flex flex-col gap-4'>

              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`${active === nav.title ? "text-white" : "text-secondary"} font-medium text-[15px] cursor-pointer pointer-events-auto`}
                  onClick={() => {
                    setToggle(false)
                    setActive(nav.title)
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}

              {/* Resume Button */}
              <li>
                <a
                  href="https://drive.google.com/file/d/1TuRVhUbJ5A7uhiCzmYMH6hK_aVup206Y/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#7a4ad4] text-white px-4 py-2 rounded-full text-[14px] font-medium hover:bg-[#5f38ad] transition pointer-events-auto"
                >
                  Resume
                </a>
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