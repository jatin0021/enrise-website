import { Link } from 'react-router-dom'
import TradeSmarter from '../components/TradeSmarter'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'
import '../styles/Subpages.css'

const ABOUT_SECTIONS = {
  company: {
    pill: 'ABOUT ENRISE GLOBAL MARKETS',
    title: 'Precision Infrastructure for Global Traders',
    subtitle:
      'Enrise Global Markets is a multi-asset financial brokerage built around transparent pricing, fast institutional execution, and intuitive trading technology.',
    cardsHeading: 'Who We Are',
    cardsDesc:
      'Designed by market technologists and liquidity specialists to serve both independent traders and professional asset managers.',
    cards: [
      {
        code: '01',
        title: 'Trader-First Philosophy',
        copy: 'Every product update is guided by execution quality, fair spreads, and crisp workflow clarity rather than noise.',
      },
      {
        code: '02',
        title: 'Institutional Technology',
        copy: 'Low-latency order routing, automated margin safeguards, and multi-terminal synchronization work together seamlessly.',
      },
      {
        code: '03',
        title: 'Long-Term Partnership',
        copy: 'From educational resources to dedicated desk support, we focus on sustainable trader longevity across global markets.',
      },
    ],
    stats: [
      { value: '2019', label: 'Founded', sub: 'Built by market infrastructure engineers' },
      { value: '99.98%', label: 'Core Uptime', sub: 'Redundant global trading servers' },
      { value: '6', label: 'Asset Classes', sub: 'FX, Indices, Commodities, ETFs, Shares, Crypto' },
      { value: '4', label: 'Trading Terminals', sub: 'MT5, MT4, WebTrader & Mobile' },
    ],
  },
  regulation: {
    pill: 'REGULATION & CLIENT PROTECTION',
    title: 'Security Built Into Every Layer',
    subtitle:
      'Operating with strict capital segregation, robust risk controls, and encrypted infrastructure to safeguard client accounts and trading integrity.',
    cardsHeading: 'Safeguards & Compliance Standards',
    cardsDesc:
      'Transparent operational governance ensures your capital and personal data stay protected at every step.',
    cards: [
      {
        code: '01',
        title: 'Segregated Client Accounts',
        copy: 'All client deposits are maintained in dedicated segregated accounts at top-tier international banks, isolated from company capital.',
      },
      {
        code: '02',
        title: 'Negative Balance Protection',
        copy: 'Automated margin monitoring protects retail accounts so losses can never exceed your deposited balance.',
      },
      {
        code: '03',
        title: 'TLS 1.3 & 2FA Security',
        copy: 'End-to-end encryption, multi-factor authentication, and verified withdrawal controls guard against unauthorized access.',
      },
    ],
    stats: [
      { value: '100%', label: 'Fund Segregation', sub: 'Held apart from corporate operations' },
      { value: 'TLS 1.3', label: 'Transport Encryption', sub: 'Bank-grade session protection' },
      { value: '2FA', label: 'Account Verification', sub: 'Protected logins & withdrawals' },
      { value: 'Annual', label: 'Independent Audits', sub: 'Routine compliance verification' },
    ],
  },
  presence: {
    pill: 'GLOBAL PRESENCE & CONNECTIVITY',
    title: 'Connected to Major Financial Hubs',
    subtitle:
      'With co-located servers across London, New York, Tokyo, and Singapore, Enrise keeps execution fast regardless of where you trade.',
    cardsHeading: 'Global Liquidity & Support Hubs',
    cardsDesc:
      'Strategic Equinix data center proximity paired with regional multilingual support teams.',
    cards: [
      {
        code: 'LD4',
        title: 'London Equinix Hub',
        copy: 'Primary European liquidity aggregation node delivering ultra-low latency pricing across EUR, GBP, and European indices.',
      },
      {
        code: 'NY4',
        title: 'New York Equinix Hub',
        copy: 'Direct North American routing optimized for US equities, ETFs, NASDAQ/S&P 500 benchmarks, and USD pairs.',
      },
      {
        code: 'TY3 / SG1',
        title: 'Tokyo & Singapore Nodes',
        copy: 'Dedicated Asia-Pacific bridge minimizing round-trip latency during Asian session openings and JPY/AUD volatility.',
      },
    ],
    stats: [
      { value: 'LD4', label: 'London Server', sub: 'European pricing core' },
      { value: 'NY4', label: 'New York Server', sub: 'US equities & FX hub' },
      { value: 'TY3', label: 'Tokyo Server', sub: 'APAC execution node' },
      { value: 'SG1', label: 'Singapore Server', sub: 'Southeast Asia gateway' },
    ],
  },
}

export default function AboutPage({ variant = 'company' }) {
  const data = ABOUT_SECTIONS[variant] || ABOUT_SECTIONS.company

  return (
    <div className="enrise-page">
      <section className="enrise-subhero">
        <div className="enrise-subhero__container enrise-subhero__container--centered">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">{data.pill}</span>
            <h1 className="enrise-subhero__title">{data.title}</h1>
            <p className="enrise-subhero__subtitle">{data.subtitle}</p>

            <div className="enrise-tabs" role="navigation" aria-label="About sections">
              <Link
                to="/about"
                className={`enrise-tab ${variant === 'company' ? 'enrise-tab--active' : ''}`}
              >
                About Enrise
              </Link>
              <Link
                to="/about/regulation"
                className={`enrise-tab ${variant === 'regulation' ? 'enrise-tab--active' : ''}`}
              >
                Regulation & Security
              </Link>
              <Link
                to="/about/global-presence"
                className={`enrise-tab ${variant === 'presence' ? 'enrise-tab--active' : ''}`}
              >
                Global Presence
              </Link>
              <Link to="/contact" className="enrise-tab">
                Contact Us
              </Link>
            </div>

            <div className="enrise-subhero__actions">
              <Link to="/open-account" className="enrise-cta-primary">
                Open Account
              </Link>
              <Link to="/try-demo" className="enrise-cta-secondary">
                Try a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--tint">
        <div className="enrise-section__container">
          <div className="enrise-stats-grid">
            {data.stats.map((stat) => (
              <div key={stat.label} className="enrise-stat-card">
                <div className="enrise-stat-card__value">{stat.value}</div>
                <div className="enrise-stat-card__label">{stat.label}</div>
                <div className="enrise-stat-card__sub">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="enrise-section">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <h2 className="enrise-section__title enrise-section__title--blue">
              {data.cardsHeading}
            </h2>
            <p className="enrise-section__desc">{data.cardsDesc}</p>
          </div>

          <div className="enrise-cards-grid">
            {data.cards.map((card) => (
              <article key={card.code} className="enrise-info-card enrise-info-card--tinted">
                <div className="enrise-info-card__icon">{card.code}</div>
                <h3 className="enrise-info-card__title">{card.title}</h3>
                <p className="enrise-info-card__copy">{card.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TradeSmarter />
      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
