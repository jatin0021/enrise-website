import { Link } from 'react-router-dom'
import globeEmblem from '../assets/feel-difference-globe.jpg'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'
import '../styles/Subpages.css'

const PILLARS = [
  {
    code: '01',
    title: 'Sub-20ms Execution',
    copy: 'Orders route directly through Equinix LD4 and NY4 data centers to Tier-1 liquidity pools with zero dealing-desk intervention.',
  },
  {
    code: '02',
    title: 'Institutional Liquidity',
    copy: 'Aggregated multi-venue depth delivers tight spreads and reliable fills even around major central bank announcements.',
  },
  {
    code: '03',
    title: 'Segregated Client Capital',
    copy: 'Client funds are held strictly separate from corporate operating accounts with top-tier custodial banking partners.',
  },
  {
    code: '04',
    title: 'Transparent Pricing',
    copy: 'Clear commission schedules, competitive overnight swaps, and real-time margin clarity with zero hidden markups.',
  },
]

const ACCOUNT_TIERS = [
  { feature: 'Minimum Deposit', standard: '$100', raw: '$200', institutional: '$10,000' },
  { feature: 'EUR/USD Spread From', standard: '1.0 pips', raw: '0.0 pips', institutional: '0.0 pips' },
  { feature: 'Commission per Lot', standard: '$0', raw: '$3.50 / side', institutional: 'Custom Volume' },
  { feature: 'Maximum Leverage', standard: 'Up to 1:500', raw: 'Up to 1:500', institutional: 'Up to 1:500' },
  { feature: 'Platforms Supported', standard: 'MT4, MT5, WebTrader', raw: 'MT4, MT5, WebTrader', institutional: 'MT5, FIX API' },
  { feature: 'Negative Balance Protection', standard: 'Included', raw: 'Included', institutional: 'Included' },
]

export default function WhyEnrisePage() {
  return (
    <div className="enrise-page">
      <section className="enrise-subhero">
        <div className="enrise-subhero__container">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">WHY ENRISE GLOBAL MARKETS</span>
            <h1 className="enrise-subhero__title">
              Built for Calm,
              <br />
              Decisive Trading
            </h1>
            <p className="enrise-subhero__subtitle">
              Enrise combines institutional liquidity, disciplined risk safeguards, and a
              clutter-free trading environment so every strategy operates with clarity
              and control.
            </p>
            <div className="enrise-subhero__actions">
              <Link to="/open-account" className="enrise-cta-primary">
                Open Account
              </Link>
              <Link to="/try-demo" className="enrise-cta-secondary">
                Try a Demo
              </Link>
            </div>
          </div>

          <div className="enrise-subhero__media">
            <div className="enrise-subhero__card-frame">
              <img
                src={globeEmblem}
                alt="ENRISE global execution and performance emblem"
                className="enrise-subhero__card-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--tint">
        <div className="enrise-section__container">
          <div className="enrise-stats-grid">
            <div className="enrise-stat-card">
              <div className="enrise-stat-card__value">350+</div>
              <div className="enrise-stat-card__label">Global Instruments</div>
              <div className="enrise-stat-card__sub">FX, indices, metals, ETFs, shares & crypto</div>
            </div>
            <div className="enrise-stat-card">
              <div className="enrise-stat-card__value">&lt; 20ms</div>
              <div className="enrise-stat-card__label">Median Execution</div>
              <div className="enrise-stat-card__sub">Equinix LD4 & NY4 fiber cross-connects</div>
            </div>
            <div className="enrise-stat-card">
              <div className="enrise-stat-card__value">0.0 pips</div>
              <div className="enrise-stat-card__label">Raw Spreads From</div>
              <div className="enrise-stat-card__sub">Direct Tier-1 institutional order books</div>
            </div>
            <div className="enrise-stat-card">
              <div className="enrise-stat-card__value">24/5</div>
              <div className="enrise-stat-card__label">Dedicated Support</div>
              <div className="enrise-stat-card__sub">Multilingual specialists & account desks</div>
            </div>
          </div>
        </div>
      </section>

      <section className="enrise-section">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <span className="enrise-pill">INFRASTRUCTURE ADVANTAGE</span>
            <h2 className="enrise-section__title enrise-section__title--blue">
              Four Pillars Behind Every Order
            </h2>
            <p className="enrise-section__desc">
              Every detail of the Enrise ecosystem is engineered to remove friction,
              protect client capital, and deliver consistent pricing across market cycles.
            </p>
          </div>

          <div className="enrise-cards-grid enrise-cards-grid--2">
            {PILLARS.map((item) => (
              <article key={item.code} className="enrise-info-card enrise-info-card--tinted">
                <div className="enrise-info-card__icon">{item.code}</div>
                <h3 className="enrise-info-card__title">{item.title}</h3>
                <p className="enrise-info-card__copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--soft">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <span className="enrise-pill">ACCOUNT CONDITIONS</span>
            <h2 className="enrise-section__title">Compare Trading Accounts</h2>
            <p className="enrise-section__desc">
              Select the fee and spread profile aligned with your execution frequency.
            </p>
          </div>

          <div className="enrise-table-wrap">
            <table className="enrise-table">
              <thead>
                <tr>
                  <th>Specification</th>
                  <th>Standard Account</th>
                  <th>Raw ECN Account</th>
                  <th>Institutional / VIP</th>
                </tr>
              </thead>
              <tbody>
                {ACCOUNT_TIERS.map((row) => (
                  <tr key={row.feature}>
                    <td className="enrise-table__symbol">{row.feature}</td>
                    <td>{row.standard}</td>
                    <td>
                      <span className="enrise-table__badge">{row.raw}</span>
                    </td>
                    <td>{row.institutional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
