import { Link } from 'react-router-dom'
import { CRM_PORTAL_URL } from '../data/enriseData'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import TradeSmarter from '../components/TradeSmarter'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'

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
  const breadcrumbItems =
    variant === 'company'
      ? [
          { label: 'Home', to: '/' },
          { label: 'About Enrise', to: '/about' },
        ]
      : [
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          {
            label: variant === 'regulation' ? 'Regulation & Security' : 'Global Presence',
            to: variant === 'regulation' ? '/about/regulation' : '/about/global-presence',
          },
        ]

  return (
    <div className="w-full flex flex-col">
      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[820px] mx-auto grid grid-cols-1 gap-12 items-center text-center max-[1024px]:gap-8">
          <div className="flex flex-col items-center text-center">
            <Breadcrumbs items={breadcrumbItems} centered />
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              {data.pill}
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              {data.title}
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              {data.subtitle}
            </p>

            <div
              className="flex items-center gap-2 flex-wrap mb-7"
              role="navigation"
              aria-label="About sections"
            >
              <Link
                to="/about"
                className={`inline-flex items-center h-[38px] px-[18px] rounded-full border text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out ${
                  variant === 'company'
                    ? 'bg-[var(--enrise-btn-green)] border-[var(--enrise-btn-green)] text-white hover:text-white'
                    : 'border-[#dbe4f2] bg-white text-[#1f2937] hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]'
                }`}
              >
                About Enrise
              </Link>
              <Link
                to="/about/regulation"
                className={`inline-flex items-center h-[38px] px-[18px] rounded-full border text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out ${
                  variant === 'regulation'
                    ? 'bg-[var(--enrise-btn-green)] border-[var(--enrise-btn-green)] text-white hover:text-white'
                    : 'border-[#dbe4f2] bg-white text-[#1f2937] hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]'
                }`}
              >
                Regulation & Security
              </Link>
              <Link
                to="/about/global-presence"
                className={`inline-flex items-center h-[38px] px-[18px] rounded-full border text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out ${
                  variant === 'presence'
                    ? 'bg-[var(--enrise-btn-green)] border-[var(--enrise-btn-green)] text-white hover:text-white'
                    : 'border-[#dbe4f2] bg-white text-[#1f2937] hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]'
                }`}
              >
                Global Presence
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center h-[38px] px-[18px] rounded-full border border-[#dbe4f2] bg-white text-[#1f2937] text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]"
              >
                Contact Us
              </Link>
            </div>

            <div className="inline-flex items-center gap-3 flex-wrap max-sm:w-full">
              <a
                href={CRM_PORTAL_URL}
                rel="noopener"
                className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985] max-sm:flex-1"
              >
                Open Account
              </a>
              <a
                href={CRM_PORTAL_URL}
                rel="noopener"
                className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-red)] text-white border border-[var(--enrise-btn-red)] shadow-[0_4px_12px_var(--enrise-btn-red-shadow)] hover:bg-[var(--enrise-btn-red-hover)] hover:border-[var(--enrise-btn-red-hover)] active:scale-[0.985] max-sm:flex-1"
              >
                Try a Demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-[#f5f8fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="grid grid-cols-4 gap-[18px] tabular-nums max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left"
              >
                <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                  {stat.value}
                </div>
                <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                  {stat.label}
                </div>
                <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                  {stat.sub}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-white max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
              {data.cardsHeading}
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              {data.cardsDesc}
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-5 max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {data.cards.map((card, idx) => (
              <Reveal key={card.code} delay={idx * 60}>
                <article className="h-full bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    {card.code}
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {card.title}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {card.copy}
                  </p>
                </article>
              </Reveal>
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
