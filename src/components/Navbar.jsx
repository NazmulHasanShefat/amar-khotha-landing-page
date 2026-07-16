import React, { useState, useEffect } from 'react';
import { MdKeyboardVoice } from 'react-icons/md';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/20 shadow-sm ${
        isScrolled ? 'py-2 bg-white/90' : 'py-4 bg-white/70'
      } backdrop-blur-md`}
    >
      <nav className="flex justify-between items-center px-4 md:px-margin-desktop max-w-container-max mx-auto">
        <div className="font-display-xl text-[24px] font-extrabold text-primary flex items-center gap-2">
          <img src="https://i.ibb.co.com/wr4MxL6g/Untitled-July-16-2026-at-16-17-41.png" alt="logo" width={50} height={50} />
        </div>
        <div className="hidden md:flex items-center gap-stack-lg">
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#features"
          >
            Features
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#how-it-works"
          >
            How it Works
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#developers"
          >
            Developers
          </a>
          <a
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            href="#faq"
          >
            FAQ
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button className="primary-cta px-6 py-2.5 rounded-lg text-white font-label-md text-label-md hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}
