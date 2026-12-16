import React from 'react';
import { SectionWrapper } from '../hoc';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 bg-tertiary">
      
      {/* Social Icons */}
      <div className="container mx-auto flex justify-center items-center">

        {/* Facebook icon → Instagram link */}
        <a
          href="https://www.instagram.com/hariom_itself/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile"
          className="text-blue-400 hover:text-blue-700 mr-5 hover:scale-125 transition-transform duration-300"
        >
          <FaFacebook size={24} />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/hariom710"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="text-gray-300 hover:text-white mr-5 hover:scale-125 transition-transform duration-300"
        >
          <FaGithub size={24} />
        </a>

        {/* Twitter (X) */}
        <a
          href="https://x.com/harry_b38816"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (Twitter) profile"
          className="text-blue-400 hover:text-blue-600 mr-5 hover:scale-125 transition-transform duration-300"
        >
          <FaTwitter size={24} />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/hariom_itself/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile (alternate icon)"
          className="text-pink-400 hover:text-orange-500 mr-5 hover:scale-125 transition-transform duration-300"
        >
          <FaInstagram size={24} />
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/hariombalang/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="text-blue-400 hover:text-blue-600 hover:scale-125 transition-transform duration-300"
        >
          <FaLinkedin size={24} />
        </a>

      </div>

      {/* Footer Text */}
      <div className="mt-4 text-center text-secondary">
        <p className="mb-2">
          © {new Date().getFullYear()} Hariom Balang. All rights reserved.
        </p>

        <p className="text-sm">
          Built with React, Tailwind & Three.js 🚀
        </p>
      </div>

    </footer>
  );
};

export default SectionWrapper(Footer, "footer");