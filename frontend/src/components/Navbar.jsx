import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { IMAGES } from '../assets/assets'

const NAV_ITEMS = [
  { label: 'Home', to: '/#home', key: 'home' },
  { label: 'About', to: '/#about', key: 'about' },
  { label: 'Products', to: '/#products', key: 'products' },
  { label: 'Why Us', to: '/#why-us', key: 'why-us' },
  { label: 'Contact', to: '/#contact', key: 'contact' },
]

export function Navbar({ activeKey = 'home', quoteHref = '/#contact' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-state-change ${
        scrolled ? 'bg-surface shadow-[0_4px_20px_rgba(11,42,91,0.08)]' : ''
      }`}
    >
      <div className="max-w-[1680px] mx-auto px-lg lg:px-xl h-20 flex items-center justify-between gap-md lg:gap-lg">
        <Link
          to="/#home"
          className={`flex items-center gap-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded ${
            scrolled ? 'focus-visible:ring-primary' : 'focus-visible:ring-on-primary'
          }`}
        >
          <span
            id="navbar-logo-badge"
            className={`${
              scrolled ? 'bg-transparent' : 'bg-surface'
            } inline-flex items-center justify-center shrink-0 transition-colors duration-state-change`}
            style={{ padding: '10px', borderRadius: '12px' }}
          >
            <img
              src={IMAGES.logoNavbar}
              alt="Astron Trading Co logo"
              className="h-11 w-auto object-contain shrink-0"
            />
          </span>
          <span className="flex items-baseline gap-xs whitespace-nowrap">
            <span
              className={`font-headline font-bold text-title-md tracking-tight leading-none transition-colors duration-state-change ${
                scrolled ? 'text-primary' : 'text-on-primary'
              }`}
            >
              ASTRON
            </span>
            <span
              className={`hidden sm:inline font-label font-medium text-label-lg tracking-tight leading-none transition-colors duration-state-change ${
                scrolled ? 'text-primary/80' : 'text-on-primary/80'
              }`}
            >
              TRADING CO
            </span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = item.key === activeKey
            return (
              <Link
                key={item.key}
                to={item.to}
                className={`font-label font-medium text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? scrolled
                      ? 'text-primary border-b-2 border-primary pb-0.5'
                      : 'text-on-primary border-b-2 border-gold-accent pb-0.5'
                    : scrolled
                      ? 'text-primary/80 hover:text-primary'
                      : 'text-on-primary/90 hover:text-on-primary'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to={quoteHref}
            className={`inline-flex items-center justify-center gap-xs px-lg py-sm rounded bg-gold-accent text-on-gold-accent hover:bg-gold-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 shadow-sm ${
              scrolled ? 'focus-visible:ring-primary' : 'focus-visible:ring-on-primary'
            }`}
          >
            <span className="font-label text-label-md">Get a Quote</span>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded transition-colors duration-state-change ${
            scrolled
              ? 'text-primary hover:bg-primary/10'
              : 'text-on-primary hover:bg-surface/10'
          }`}
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-primary text-on-primary shadow-lg px-lg py-md border-t border-on-primary/15">
          <nav className="flex flex-col gap-md" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === activeKey
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`font-label font-medium text-label-lg py-xs ${
                    isActive
                      ? 'text-on-primary border-l-2 border-gold-accent pl-sm'
                      : 'text-on-primary/90'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <div className="pt-sm border-t border-on-primary/15">
              <Link
                to={quoteHref}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-md py-sm rounded bg-gold-accent text-on-gold-accent font-label text-label-md"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
