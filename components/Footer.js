'use client'

import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <footer
      id="contact"
      style={{ background: '#0a140a', borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2">
              <div className="w-8 h-8">
                <svg viewBox="0 0 28 28" fill="none" className="w-8 h-8">
                  <rect width="28" height="28" rx="6" fill="#4a7c4a" />
                  <path d="M14 6c0 0-1 3-1 6 0 2 .5 3.5 1 4.5.5-1 1-2.5 1-4.5 0-3-1-6-1-6z" fill="#8bc34a" />
                  <path d="M9 10c0 0 2 1 3.5 3S14 16.5 14 16.5C14 16.5 13 14 11 12s-2-2-2-2z" fill="#6aad6a" />
                  <path d="M19 10c0 0-2 1-3.5 3S14 16.5 14 16.5c0 0 1-2.5 3-4.5s2-2 2-2z" fill="#6aad6a" />
                  <rect x="13" y="16" width="2" height="6" rx="1" fill="#8bc34a" />
                </svg>
              </div>
              <span className="font-semibold text-sm text-text-primary">
                FloraVision<span className="text-green-light">.</span>
              </span>
            </a>

            <p className="text-text-muted text-xs leading-relaxed max-w-xs">
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to
              thrive and elevate your living environment."
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-2">
              {['FB', 'TW', 'LI'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s === 'FB' ? 'Facebook' : s === 'TW' ? 'Twitter' : 'LinkedIn'}
                  className="text-text-muted text-xs font-medium hover:text-text-primary transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-text-primary text-sm font-semibold mb-5">Quick Link's</h3>
            <ul className="flex flex-col gap-3">
              {['Home', "Type's Of plant's", 'Contact', 'Privacy'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-text-muted text-xs hover:text-text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-text-primary text-sm font-semibold mb-5">For Every Update.</h3>
            <form onSubmit={handleSubscribe} className="flex gap-0">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                required
                className="flex-1 bg-bg-card border border-border-card text-text-primary text-xs px-3 py-2.5 rounded-l-md focus:outline-none focus:border-white/20 placeholder-text-muted transition-colors"
              />
              <button
                type="submit"
                className="bg-green-brand hover:bg-green-light transition-colors text-white text-xs font-semibold px-4 py-2.5 rounded-r-md whitespace-nowrap"
              >
                {subscribed ? '✓ Done' : 'SUBSCRIBE'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-end">
          <p className="text-text-muted text-[11px]">
            FloraVision © all right reserve
          </p>
        </div>
      </div>
    </footer>
  )
}
