import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Experience', to: '/experience' },
  { label: 'Films', to: '/films' },
  { label: 'Register', to: '/register' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#08090e]/95 backdrop-blur-xl border-b border-white/[0.05]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-xl tracking-[0.2em] text-white hover:text-teal-400 transition-colors"
          onClick={() => setOpen(false)}
        >
          FILM<span className="text-teal-400">·</span>QC
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `text-xs tracking-[0.2em] uppercase transition-colors ${
                  isActive
                    ? 'text-teal-400'
                    : 'text-white/50 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/register"
            className="ml-2 px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-[#08090e] text-xs font-semibold tracking-[0.15em] uppercase rounded-full transition-all hover:glow-teal-sm"
          >
            Apply Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/60 hover:text-white transition-colors p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M3 7h16M3 11h16M3 15h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0d0f17]/98 backdrop-blur-xl border-t border-white/[0.05] px-6 py-8 flex flex-col gap-6">
          {navItems.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `text-sm tracking-[0.2em] uppercase transition-colors ${
                  isActive ? 'text-teal-400' : 'text-white/60 hover:text-white'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/register"
            className="mt-2 px-6 py-3 bg-teal-500 text-[#08090e] text-xs font-semibold tracking-[0.15em] uppercase rounded-full text-center hover:bg-teal-400 transition-colors"
            onClick={() => setOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      )}
    </nav>
  )
}
