import { Link } from 'react-router-dom'
import './SmarterWaysToTrade.css'

function CopyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3.5C7 2.67 7.67 2 8.5 2H14.5L19 6.5V19.5C19 20.33 18.33 21 17.5 21H8.5C7.67 21 7 20.33 7 19.5V3.5Z"
        fill="#1664FF"
      />
      <path d="M14.5 2V6.5H19L14.5 2Z" fill="#93C5FD" />
      <rect x="4.5" y="6" width="2" height="12" rx="1" fill="#BFDBFE" opacity="0.7" />
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="7.5" r="2.75" fill="#93C5FD" />
      <path
        d="M7.5 14.5C7.5 12.6 9.5 11.4 12 11.4C14.5 11.4 16.5 12.6 16.5 14.5V16.2H7.5V14.5Z"
        fill="#1664FF"
      />
      <circle cx="6.2" cy="10.2" r="2" fill="#BFDBFE" />
      <path
        d="M3 16.5C3 15.1 4.4 14.2 6.2 14.2C7.1 14.2 7.9 14.4 8.5 14.8V16.8H3V16.5Z"
        fill="#60A5FA"
      />
      <circle cx="17.8" cy="10.2" r="2" fill="#BFDBFE" />
      <path
        d="M15.5 14.8C16.1 14.4 16.9 14.2 17.8 14.2C19.6 14.2 21 15.1 21 16.5V16.8H15.5V14.8Z"
        fill="#60A5FA"
      />
    </svg>
  )
}

function BotIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="11.2" y="2.5" width="1.6" height="3" rx="0.8" fill="#60A5FA" />
      <circle cx="12" cy="2.5" r="1.3" fill="#1664FF" />
      <rect x="5" y="5.5" width="14" height="10.5" rx="4.5" fill="#1664FF" />
      <rect x="7.4" y="8.4" width="9.2" height="4.6" rx="2.3" fill="#E0EEFF" />
      <circle cx="10" cy="10.7" r="1.1" fill="#1664FF" />
      <circle cx="14" cy="10.7" r="1.1" fill="#1664FF" />
      <path
        d="M7.5 18.2C7.5 17.2 8.8 16.5 12 16.5C15.2 16.5 16.5 17.2 16.5 18.2V19.5C16.5 20.05 16.05 20.5 15.5 20.5H8.5C7.95 20.5 7.5 20.05 7.5 19.5V18.2Z"
        fill="#93C5FD"
      />
    </svg>
  )
}

function TradingCoinsArtwork() {
  return (
    <svg
      className="enrise-ways__artwork"
      viewBox="0 0 380 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="candleBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B9BFF" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1444B8" />
        </linearGradient>
        <linearGradient id="arrowBlue" x1="40" y1="240" x2="290" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="coinRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6FA8FF" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0F3596" />
        </linearGradient>
        <linearGradient id="coinDepth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0B2774" />
        </linearGradient>
        <radialGradient id="coinFace" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EEF4FF" />
          <stop offset="100%" stopColor="#CADBFA" />
        </radialGradient>
        <linearGradient id="symbolBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A8BFF" />
          <stop offset="55%" stopColor="#1D5CE0" />
          <stop offset="100%" stopColor="#123FA8" />
        </linearGradient>
        <filter id="coinShadow" x="-15%" y="-15%" width="135%" height="140%">
          <feDropShadow dx="4" dy="10" stdDeviation="9" floodColor="#1E3A8A" floodOpacity="0.18" />
        </filter>
        <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Subtle floor shadow */}
      <ellipse cx="195" cy="308" rx="120" ry="16" fill="#CBD8F0" opacity="0.55" filter="url(#softBlur)" />

      {/* Background rising trend path & arrow */}
      <path
        d="M54 226C78 212 102 222 126 196L264 62"
        stroke="url(#arrowBlue)"
        strokeWidth="9"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M236 58L274 52L269 90"
        stroke="url(#arrowBlue)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left lower candlesticks */}
      <g opacity="0.92">
        <line x1="62" y1="210" x2="62" y2="278" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        <rect x="55" y="224" width="14" height="36" rx="3" fill="url(#candleBlue)" />

        <line x1="86" y1="226" x2="86" y2="294" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        <rect x="79" y="242" width="14" height="30" rx="3" fill="url(#candleBlue)" />

        <line x1="110" y1="202" x2="110" y2="276" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        <rect x="103" y="218" width="14" height="40" rx="3" fill="url(#candleBlue)" />

        <line x1="134" y1="186" x2="134" y2="246" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        <rect x="127" y="198" width="14" height="28" rx="3" fill="url(#candleBlue)" />
      </g>

      {/* Right upper candlesticks */}
      <g opacity="0.94">
        <line x1="256" y1="92" x2="256" y2="156" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <rect x="249" y="106" width="14" height="34" rx="3" fill="url(#candleBlue)" />

        <line x1="280" y1="74" x2="280" y2="148" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <rect x="273" y="88" width="14" height="42" rx="3" fill="url(#candleBlue)" />

        <line x1="304" y1="56" x2="304" y2="124" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <rect x="297" y="68" width="14" height="38" rx="3" fill="url(#candleBlue)" />

        <line x1="328" y1="82" x2="328" y2="146" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <rect x="321" y="94" width="14" height="34" rx="3" fill="url(#candleBlue)" />
      </g>

      {/* Upper-left Dollar ($) 3D Coin */}
      <g transform="translate(152, 146) rotate(-14)" filter="url(#coinShadow)">
        {/* 3D extruded edge */}
        <ellipse cx="7" cy="6" rx="74" ry="74" fill="url(#coinDepth)" />
        {/* Outer bevelled blue rim */}
        <circle cx="0" cy="0" r="74" fill="url(#coinRim)" />
        {/* Recessed silver-white coin face */}
        <circle cx="0" cy="0" r="61" fill="url(#coinFace)" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="54" fill="none" stroke="#B6CEFB" strokeWidth="1.5" />
        {/* Embossed Dollar Sign */}
        <path
          d="M0 -36V36"
          stroke="url(#symbolBlue)"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <path
          d="M19 -17C19 -24 10.5 -28 -0.5 -28C-11.5 -28 -18.5 -22.5 -18.5 -14.8C-18.5 -6.5 -10 -3.2 0.5 -1.2C11.5 0.9 20.5 4.2 20.5 14C20.5 22.8 11.8 28.5 -0.5 28.5C-12 28.5 -20.5 23.2 -21.5 15.5"
          stroke="url(#symbolBlue)"
          strokeWidth="11.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Lower-right Bitcoin (₿) 3D Coin */}
      <g transform="translate(236, 224) rotate(8)" filter="url(#coinShadow)">
        {/* 3D extruded edge */}
        <ellipse cx="7" cy="6" rx="68" ry="68" fill="url(#coinDepth)" />
        {/* Outer bevelled blue rim */}
        <circle cx="0" cy="0" r="68" fill="url(#coinRim)" />
        {/* Recessed silver-white coin face */}
        <circle cx="0" cy="0" r="56" fill="url(#coinFace)" stroke="#FFFFFF" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="49" fill="none" stroke="#B6CEFB" strokeWidth="1.4" />
        {/* Embossed Bitcoin B */}
        <path
          d="M-8 -33V33M6 -33V33"
          stroke="url(#symbolBlue)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M-16 -24H4C12.5 -24 18 -19.2 18 -12.2C18 -5.8 13 -1.5 5.5 -0.8C14.2 0 20.5 4.8 20.5 12.6C20.5 20.5 14 25.5 4.5 25.5H-16V-24Z"
          stroke="url(#symbolBlue)"
          strokeWidth="9.5"
          strokeLinejoin="round"
          fill="none"
        />
        <line x1="-12" y1="-0.8" x2="7" y2="-0.8" stroke="url(#symbolBlue)" strokeWidth="8.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}

const SOLUTION_CARDS = [
  {
    number: '01',
    title: 'Copy Trading',
    description:
      'Follow experienced traders and replicate their strategies automatically.',
    icon: CopyIcon,
  },
  {
    number: '02',
    title: 'PAAM & MAM Trading',
    description:
      'Professional multi-account management for investors and fund managers.',
    icon: UsersIcon,
  },
  {
    number: '03',
    title: 'Bot Trading',
    description:
      'Automated trading strategies executed continuously without manual intervention.',
    icon: BotIcon,
  },
]

export default function SmarterWaysToTrade() {
  return (
    <section
      className="enrise-ways"
      aria-labelledby="smarter-ways-heading"
    >
      <div className="enrise-ways__container">
        <div className="enrise-ways__left">
          <h2 id="smarter-ways-heading" className="enrise-ways__title">
            Smarter
            <br />
            Ways to Trade
          </h2>

          <p className="enrise-ways__subtitle">
            Choose how much control, automation, or guidance you want.
          </p>

          <div className="enrise-ways__actions">
            <Link to="/open-account" className="enrise-ways__btn enrise-ways__btn--primary">
              Open Account
            </Link>
            <Link to="/try-demo" className="enrise-ways__btn enrise-ways__btn--secondary">
              Try a Demo
            </Link>
          </div>

          <div className="enrise-ways__visual">
            <TradingCoinsArtwork />
          </div>
        </div>

        <div className="enrise-ways__right">
          <div className="enrise-ways__cards">
            {SOLUTION_CARDS.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.number} className="enrise-ways__card">
                  <div className="enrise-ways__card-top">
                    <div className="enrise-ways__icon-badge">
                      <Icon />
                    </div>
                    <span className="enrise-ways__step">{item.number}</span>
                  </div>

                  <div className="enrise-ways__card-body">
                    <h3 className="enrise-ways__card-title">{item.title}</h3>
                    <p className="enrise-ways__card-desc">{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>

          <p className="enrise-ways__footnote">
            Each solution is designed to support different trading styles without
            unnecessary complexity.
          </p>
        </div>
      </div>
    </section>
  )
}
