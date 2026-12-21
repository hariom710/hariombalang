
import { SectionWrapper } from '../../hoc';
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-12 bg-tertiary">
      
      {/* Social Icons */}
      <div className="mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-10">

        {/* Instagram */}
        <a
          href="https://www.instagram.com/hariom_itself/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile"
          className="text-pink-400 hover:text-pink-300 transition-transform duration-300 hover:scale-125"
        >
          <FaInstagram size={24} />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/hariom710"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="text-gray-300 hover:text-white transition-transform duration-300 hover:scale-125"
        >
          <FaGithub size={24} />
        </a>

        {/* Twitter (X) */}
        <a
          href="https://x.com/harry_b38816"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (Twitter) profile"
          className="text-blue-400 hover:text-blue-300 transition-transform duration-300 hover:scale-125"
        >
          <FaTwitter size={24} />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/hariombalang/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="text-blue-400 hover:text-blue-300 transition-transform duration-300 hover:scale-125"
        >
          <FaLinkedin size={24} />
        </a>

      </div>

      {/* Footer Text */}
      <div className="mt-8 text-center text-secondary space-y-2">
        <p className="text-white font-medium">
          © {new Date().getFullYear()} Hariom Balang. All rights reserved.
        </p>

        <p className="text-sm text-gray-400">
          Built with React, Tailwind & Three.js 🚀
        </p>
      </div>

    </footer>
  );
};

export default SectionWrapper(Footer, "footer");