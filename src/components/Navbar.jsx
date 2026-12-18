import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogoIcon } from './BrandLogo'
import './Navbar.css'

const DROPDOWN_ITEMS = {
  About: [
    { label: 'About Enrise', to: '/about' },
    { label: 'Regulation & Security', to: '/about/regulation' },
    { label: 'Global Presence', to: '/about/global-presence' },
    { label: 'Contact Us', to: '/contact' },
  ],
  Markets: [
    { label: 'Forex', to: '/markets/forex' },
    { label: 'Commodities', to: '/markets/commodities' },
    { label: 'Indices', to: '/markets/indices' },
    { label: 'Shares', to: '/markets/shares' },
    { label: 'Cryptocurrencies', to: '/markets/crypto' },
    { label: 'ETFs', to: '/markets/etfs' },
  ],
  'Trading Platforms': [
    { label: 'MetaTrader 5 (MT5)', to: '/platforms/mt5' },
    { label: 'MetaTrader 4 (MT4)', to: '/platforms/mt4' },
    { label: 'WebTrader', to: '/platforms/webtrader' },
    { label: 'Mobile App', to: '/platforms/mobile' },
  ],
}

function ChevronDownIcon({ isOpen }) {
  return (
    <svg
      className={`enrise-chevron ${isOpen ? 'enrise-chevron--open' : ''}`}
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BrandLogo({ onNavigate }) {
  return (
    <Link
      to="/"
      className="enrise-brand"
      aria-label="ENRISE CAPITAL"
      onClick={onNavigate}
    >
      <BrandLogoIcon className="enrise-brand__icon" alt="ENRISE CAPITAL" />
    </Link>
  )
}

function getActiveSection(pathname) {
  if (pathname === '/') return 'Home'
  if (pathname === '/why-enrise') return 'Why Enrise'
  if (pathname.startsWith('/about') || pathname === '/contact') return 'About'
  if (pathname.startsWith('/markets')) return 'Markets'
  if (pathname.startsWith('/platforms')) return 'Trading Platforms'
  return ''
}

export default function Navbar() {
  const { pathname } = useLocation()
  const activeNav = getActiveSection(pathname)

  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const closeMenus = () => {
    setOpenDropdown(null)
    setMobileOpen(false)
  }

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name))
  }

  return (
    <header className="enrise-header" ref={navRef}>
      <div className="enrise-navbar">
        <BrandLogo onNavigate={closeMenus} />

        <nav className="enrise-nav" aria-label="Main navigation">
          <Link
            to="/"
            className={`enrise-nav__link ${
              activeNav === 'Home' ? 'enrise-nav__link--active' : ''
            }`}
            onClick={closeMenus}
          >
            Home
          </Link>

          <Link
            to="/why-enrise"
            className={`enrise-nav__link ${
              activeNav === 'Why Enrise' ? 'enrise-nav__link--active' : ''
            }`}
            onClick={closeMenus}
          >
            Why Enrise
          </Link>

          {Object.entries(DROPDOWN_ITEMS).map(([label, items]) => {
            const isOpen = openDropdown === label
            const isActive = activeNav === label

            return (
              <div
                key={label}
                className="enrise-dropdown"
                onMouseEnter={() => setOpenDropdown(label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className={`enrise-nav__link enrise-nav__trigger ${
                    isActive ? 'enrise-nav__link--active' : ''
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => toggleDropdown(label)}
                >
                  <span>{label}</span>
                  <ChevronDownIcon isOpen={isOpen} />
                </button>

                {isOpen && (
                  <div className="enrise-dropdown__menu" role="menu">
                    {items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        role="menuitem"
                        className={`enrise-dropdown__item ${
                          pathname === item.to ? 'enrise-dropdown__item--active' : ''
                        }`}
                        onClick={closeMenus}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="enrise-actions">
          <Link to="/try-demo" className="enrise-btn enrise-btn--demo" onClick={closeMenus}>
            Try Demo
          </Link>
          <Link to="/open-account" className="enrise-btn enrise-btn--open" onClick={closeMenus}>
            Open Account
          </Link>
        </div>

        <button
          type="button"
          className="enrise-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className={`enrise-hamburger ${mobileOpen ? 'is-open' : ''}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="enrise-mobile-drawer">
          <nav className="enrise-mobile-nav" aria-label="Mobile navigation">
            <Link
              to="/"
              className={`enrise-mobile-link ${
                activeNav === 'Home' ? 'enrise-mobile-link--active' : ''
              }`}
              onClick={closeMenus}
            >
              Home
            </Link>

            <Link
              to="/why-enrise"
              className={`enrise-mobile-link ${
                activeNav === 'Why Enrise' ? 'enrise-mobile-link--active' : ''
              }`}
              onClick={closeMenus}
            >
              Why Enrise
            </Link>

            {Object.entries(DROPDOWN_ITEMS).map(([label, items]) => {
              const expanded = mobileExpanded === label
              return (
                <div key={label} className="enrise-mobile-group">
                  <button
                    type="button"
                    className={`enrise-mobile-trigger ${
                      activeNav === label ? 'enrise-mobile-link--active' : ''
                    }`}
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpanded((prev) => (prev === label ? null : label))
                    }
                  >
                    <span>{label}</span>
                    <ChevronDownIcon isOpen={expanded} />
                  </button>

                  {expanded && (
                    <div className="enrise-mobile-sublinks">
                      {items.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className={`enrise-mobile-sublink ${
                            pathname === item.to ? 'enrise-mobile-sublink--active' : ''
                          }`}
                          onClick={closeMenus}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div className="enrise-mobile-actions">
            <Link
              to="/try-demo"
              className="enrise-btn enrise-btn--demo enrise-btn--full"
              onClick={closeMenus}
            >
              Try Demo
            </Link>
            <Link
              to="/open-account"
              className="enrise-btn enrise-btn--open enrise-btn--full"
              onClick={closeMenus}
            >
              Open Account
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
