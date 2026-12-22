import PropTypes from 'prop-types'
import { socialLinks } from '../constants'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'

const SOCIAL_ICON_MAP = {
  facebook: {
    Icon: FaFacebook,
    label: 'Hariom Balang on Facebook',
    className: 'text-blue-400 hover:text-blue-300 hover:scale-110 transition-transform duration-300',
  },
  github: {
    Icon: FaGithub,
    label: 'Hariom Balang on GitHub',
    className: 'text-gray-300 hover:text-white hover:scale-110 transition-transform duration-300',
  },
  twitter: {
    Icon: FaTwitter,
    label: 'Hariom Balang on Twitter',
    className: 'text-blue-400 hover:text-blue-300 hover:scale-110 transition-transform duration-300',
  },
  instagram: {
    Icon: FaInstagram,
    label: 'Hariom Balang on Instagram',
    className: 'text-pink-400 hover:text-orange-400 hover:scale-110 transition-transform duration-300',
  },
  linkedin: {
    Icon: FaLinkedin,
    label: 'Hariom Balang on LinkedIn',
    className: 'text-blue-400 hover:text-blue-300 hover:scale-110 transition-transform duration-300',
  },
}

const SocialIconLink = ({ id, url }) => {
  const entry = SOCIAL_ICON_MAP[id]
  if (!entry) return null
  const { Icon, label, className } = entry

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`w-11 h-11 inline-flex items-center justify-center rounded-full ${className}`}
    >
      <Icon size={24} aria-hidden="true" />
    </a>
  )
}

SocialIconLink.propTypes = {
  id: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
}

const Footer = () => {
  return (
    <footer
      id="footer"
      className="w-full py-10 px-6 sm:px-16 bg-tertiary border-t border-[var(--color-border)] relative z-[1]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-3">
          {socialLinks.map((item) => (
            <SocialIconLink key={item.id} id={item.id} url={item.url} />
          ))}
        </div>

        <div className="mt-4 text-center text-[var(--color-text-muted)]">
          <p className="mb-2">© {new Date().getFullYear()} Hariom Balang. All rights reserved.</p>
          <p className="text-sm">
            Built with React, Tailwind &amp; Three.js <span aria-hidden="true">🚀</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
