import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from './Button'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/company', label: 'Company' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lang, setLang] = useState('EN')

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-moong-gray-dark/50">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-moong-red text-white font-bold text-lg">
              M
            </span>
            <span className="text-xl font-bold tracking-tight text-moong-text group-hover:text-moong-red transition-colors">
              Moong
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-moong-red ${
                  location.pathname === link.to
                    ? 'text-moong-red'
                    : 'text-moong-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="appearance-none bg-transparent text-sm font-medium text-moong-muted pr-6 cursor-pointer hover:text-moong-text transition-colors"
                aria-label="Language"
              >
                <option value="EN">EN</option>
                <option value="AM">AM</option>
              </select>
              <svg
                className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-moong-muted pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <Button to="/contact" className="!px-5 !py-2.5">
              Let's Connect
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-moong-text"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-6 space-y-4 border-t border-moong-gray-dark/50 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block text-base font-medium ${
                  location.pathname === link.to ? 'text-moong-red' : 'text-moong-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="text-sm font-medium text-moong-muted bg-transparent"
              >
                <option value="EN">EN</option>
                <option value="AM">AM</option>
              </select>
              <Button to="/contact" onClick={() => setMobileOpen(false)}>
                Let's Connect
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
