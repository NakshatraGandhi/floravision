'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Home', 'Plants Type', 'More', 'Contact']

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'navbar-blur border-b border-white/5 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 flex items-center justify-center">
              <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7">
                <rect width="28" height="28" rx="6" fill="#4a7c4a" />
                <path
                  d="M14 6c0 0-1 3-1 6 0 2 .5 3.5 1 4.5 0.5-1 1-2.5 1-4.5 0-3-1-6-1-6z"
                  fill="#8bc34a"
                />
                <path
                  d="M9 10c0 0 2 1 3.5 3S14 16.5 14 16.5C14 16.5 13 14 11 12s-2-2-2-2z"
                  fill="#6aad6a"
                />
                <path
                  d="M19 10c0 0-2 1-3.5 3S14 16.5 14 16.5c0 0 1-2.5 3-4.5s2-2 2-2z"
                  fill="#6aad6a"
                />
                <rect x="13" y="16" width="2" height="6" rx="1" fill="#8bc34a" />
              </svg>
            </div>
            <span className="font-semibold text-sm text-text-primary tracking-wide">
              FloraVision<span className="text-green-light">.</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link, i) => (
              <a
                key={link}
                href={link === 'Home' ? '/' : `#${link.toLowerCase().replace(' ', '-')}`}
                className={`text-xs font-medium transition-colors duration-200 ${
                  i === 0
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {link}
                {link === 'Plants Type' && (
                  <span className="ml-1 text-[10px] opacity-60">▾</span>
                )}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              aria-label="Search"
              className="hidden md:flex w-7 h-7 items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-3.5-3.5" strokeLinecap="round" />
              </svg>
            </button>

            {/* Cart */}
            <button
              aria-label="Shopping cart"
              className="hidden md:flex w-7 h-7 items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button>

            {/* Hamburger / menu icon */}
            <button
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 justify-center items-center w-7 h-7"
            >
              <span
                className={`ham-line ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
              />
              <span
                className={`ham-line ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}
              />
              <span
                className={`ham-line ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            menuOpen ? 'max-h-64 pb-4' : 'max-h-0'
          }`}
        >
          <div className="border-t border-white/10 pt-4 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link}
                href={link === 'Home' ? '/' : `#${link.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary hover:bg-white/5 rounded-lg transition-colors"
              >
                {link}
              </a>
            ))}
            <div className="flex gap-4 px-3 pt-3">
              <button className="flex items-center gap-2 text-xs text-text-secondary hover:text-text-primary">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-3.5-3.5" strokeLinecap="round" />
                </svg>
                Search
              </button>
              <button className="flex items-center gap-2 text-xs text-text-secondary hover:text-text-primary">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
