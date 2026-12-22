import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogoIcon } from './BrandLogo'
import { CRM_PORTAL_URL } from '../data/enriseData'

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
      className={`transition-transform duration-200 ease-in-out mt-px ${isOpen ? 'rotate-180' : ''}`}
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

function LoginIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M15 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 17L15 12L10 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 12H3"
        stroke="currentColor"
        strokeWidth="1.8"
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
      className="inline-flex items-center gap-[10px] no-underline shrink-0"
      aria-label="ENRISE CAPITAL"
      onClick={onNavigate}
    >
      <BrandLogoIcon className="block h-[46px] w-auto object-contain shrink-0" alt="ENRISE CAPITAL" />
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
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
    <header
      className={`sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-sm border-b transition-[border-color,box-shadow] duration-200 ease-out ${
        scrolled
          ? 'border-[#e2e8f0] shadow-[0_6px_20px_rgba(15,23,42,0.06)]'
          : 'border-[#eceff4] shadow-[0_1px_3px_rgba(15,23,42,0.03)]'
      }`}
      ref={navRef}
    >
      <div className="max-w-[1320px] h-[76px] mx-auto px-8 flex items-center justify-between gap-6 max-[1024px]:px-5 max-[1024px]:h-[70px]">
        <BrandLogo onNavigate={closeMenus} />

        <nav
          className="flex items-center justify-center gap-[30px] max-[1024px]:hidden"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className={`inline-flex items-center gap-[5px] text-[14px] font-medium leading-[1.2] no-underline whitespace-nowrap transition-colors duration-[180ms] ease-in-out hover:text-[#1664ff] ${
              activeNav === 'Home' ? 'text-[#1664ff]' : 'text-[#111827]'
            }`}
            onClick={closeMenus}
          >
            Home
          </Link>

          <Link
            to="/why-enrise"
            className={`inline-flex items-center gap-[5px] text-[14px] font-medium leading-[1.2] no-underline whitespace-nowrap transition-colors duration-[180ms] ease-in-out hover:text-[#1664ff] ${
              activeNav === 'Why Enrise' ? 'text-[#1664ff]' : 'text-[#111827]'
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
                className="relative inline-flex items-center"
                onMouseEnter={() => setOpenDropdown(label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-[5px] text-[14px] font-medium leading-[1.2] no-underline whitespace-nowrap transition-colors duration-[180ms] ease-in-out hover:text-[#1664ff] bg-transparent border-none py-2 px-0 cursor-pointer ${
                    isActive ? 'text-[#1664ff]' : 'text-[#111827]'
                  }`}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => toggleDropdown(label)}
                >
                  <span>{label}</span>
                  <ChevronDownIcon isOpen={isOpen} />
                </button>

                {isOpen && (
                  <div
                    className="enrise-menu-enter absolute top-full left-0 min-w-[210px] p-2 bg-white border border-[#e5e7eb] rounded-[10px] shadow-[0_12px_30px_rgba(15,23,42,0.08)] flex flex-col gap-[2px] z-[120]"
                    role="menu"
                  >
                    {items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        role="menuitem"
                        className={`block px-3 py-[9px] text-[13.5px] font-medium no-underline rounded-[6px] transition-[background-color,color] duration-150 ease-in-out hover:bg-[#eef4ff] hover:text-[#1664ff] ${
                          pathname === item.to ? 'bg-[#eef4ff] text-[#1664ff]' : 'text-[#1f2937]'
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

        <div className="flex items-center gap-3 shrink-0 max-[1024px]:hidden">
          <a
            href={CRM_PORTAL_URL}
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 h-[42px] px-[18px] rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[color,background-color,border-color,transform] duration-[150ms] ease-out bg-white text-[#111827] border border-[#dce4f0] hover:border-[#1664ff] hover:text-[#1664ff] hover:bg-[#f5f8ff] active:scale-[0.985]"
            onClick={closeMenus}
          >
            <LoginIcon />
            <span>Login</span>
          </a>
          <a
            href={CRM_PORTAL_URL}
            rel="noopener"
            className="inline-flex items-center justify-center h-[42px] px-[22px] rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985]"
            onClick={closeMenus}
          >
            Open Account
          </a>
        </div>

        <button
          type="button"
          className="hidden max-[1024px]:inline-flex items-center justify-center w-10 h-10 p-0 bg-transparent border border-[#e2e8f0] rounded-lg cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span
            className={`relative w-[18px] h-[2px] rounded-[2px] transition-colors duration-200 ease-in-out before:content-[''] before:absolute before:left-0 before:w-[18px] before:h-[2px] before:bg-[#111827] before:rounded-[2px] before:transition-[transform,top] before:duration-200 before:ease-in-out after:content-[''] after:absolute after:left-0 after:w-[18px] after:h-[2px] after:bg-[#111827] after:rounded-[2px] after:transition-[transform,top] after:duration-200 after:ease-in-out ${
              mobileOpen
                ? 'bg-transparent before:top-0 before:rotate-45 after:top-0 after:-rotate-45'
                : 'bg-[#111827] before:-top-[6px] after:top-[6px]'
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="enrise-menu-enter hidden max-[1024px]:block bg-white border-t border-[#eceff4] pt-4 px-5 pb-6 shadow-[0_12px_24px_rgba(15,23,42,0.06)]">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <Link
              to="/"
              className={`flex items-center justify-between w-full py-3 px-1 text-[15px] no-underline bg-transparent border-none border-b border-[#f1f5f9] cursor-pointer text-left ${
                activeNav === 'Home' ? 'text-[#1664ff] font-semibold' : 'font-medium text-[#111827]'
              }`}
              onClick={closeMenus}
            >
              Home
            </Link>

            <Link
              to="/why-enrise"
              className={`flex items-center justify-between w-full py-3 px-1 text-[15px] no-underline bg-transparent border-none border-b border-[#f1f5f9] cursor-pointer text-left ${
                activeNav === 'Why Enrise' ? 'text-[#1664ff] font-semibold' : 'font-medium text-[#111827]'
              }`}
              onClick={closeMenus}
            >
              Why Enrise
            </Link>

            {Object.entries(DROPDOWN_ITEMS).map(([label, items]) => {
              const expanded = mobileExpanded === label
              return (
                <div key={label}>
                  <button
                    type="button"
                    className={`flex items-center justify-between w-full py-3 px-1 text-[15px] no-underline bg-transparent border-none border-b border-[#f1f5f9] cursor-pointer text-left ${
                      activeNav === label ? 'text-[#1664ff] font-semibold' : 'font-medium text-[#111827]'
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
                    <div className="flex flex-col pt-[6px] pr-0 pb-2 pl-[14px] gap-1 border-b border-[#f1f5f9]">
                      {items.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className={`py-2 px-0 text-[14px] no-underline hover:text-[#1664ff] hover:font-semibold ${
                            pathname === item.to ? 'text-[#1664ff] font-semibold' : 'font-medium text-[#475569]'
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

          <div className="grid grid-cols-2 gap-[10px] mt-[18px]">
            <a
              href={CRM_PORTAL_URL}
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 w-full h-[42px] px-[18px] rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[color,background-color,border-color,transform] duration-[150ms] ease-out bg-white text-[#111827] border border-[#dce4f0] hover:border-[#1664ff] hover:text-[#1664ff] hover:bg-[#f5f8ff] active:scale-[0.985]"
              onClick={closeMenus}
            >
              <LoginIcon />
              <span>Login</span>
            </a>
            <a
              href={CRM_PORTAL_URL}
              rel="noopener"
              className="inline-flex items-center justify-center w-full h-[42px] px-[22px] rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985]"
              onClick={closeMenus}
            >
              Open Account
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
