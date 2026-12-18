import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MARKETS_DATA } from '../data/enriseData'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'
import '../styles/Subpages.css'

const MARKET_ORDER = ['forex', 'commodities', 'indices', 'shares', 'crypto', 'etfs']

export default function MarketDetailPage() {
  const { marketId } = useParams()
  const activeKey = MARKETS_DATA[marketId] ? marketId : 'forex'
  const market = MARKETS_DATA[activeKey]
  const [search, setSearch] = useState('')

  const filteredInstruments = market.instruments.filter(
    (item) =>
      item.symbol.toLowerCase().includes(search.trim().toLowerCase()) ||
      item.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div className="enrise-page">
      <section className="enrise-subhero">
        <div className="enrise-subhero__container">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">{market.eyebrow}</span>
            <h1 className="enrise-subhero__title">{market.title}</h1>
            <p className="enrise-subhero__subtitle">{market.subtitle}</p>

            <div className="enrise-tabs" role="navigation" aria-label="Market categories">
              {MARKET_ORDER.map((key) => (
                <Link
                  key={key}
                  to={`/markets/${key}`}
                  onClick={() => setSearch('')}
                  className={`enrise-tab ${activeKey === key ? 'enrise-tab--active' : ''}`}
                >
                  {MARKETS_DATA[key].shortLabel}
                </Link>
              ))}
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

          <div className="enrise-subhero__media">
            <div className="enrise-subhero__card-frame">
              <img
                src={market.image}
                alt={market.alt}
                className="enrise-subhero__card-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--tint">
        <div className="enrise-section__container">
          <div className="enrise-stats-grid">
            {market.stats.map((stat) => (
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
          <div className="enrise-search-row">
            <div className="enrise-section__header" style={{ marginBottom: 0 }}>
              <span className="enrise-pill">POPULAR {market.shortLabel.toUpperCase()} INSTRUMENTS</span>
              <h2 className="enrise-section__title enrise-section__title--blue">
                Market Specifications
              </h2>
            </div>

            <input
              type="search"
              className="enrise-search-input"
              placeholder={`Search ${market.shortLabel} symbols...`}
              aria-label={`Search ${market.shortLabel} instruments`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="enrise-table-wrap">
            <table className="enrise-table">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Bid</th>
                  <th>Ask</th>
                  <th>Typical Spread</th>
                  <th>Max Leverage</th>
                  <th>Trading Hours</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredInstruments.length > 0 ? (
                  filteredInstruments.map((row) => (
                    <tr key={row.symbol}>
                      <td>
                        <span className="enrise-table__symbol">{row.symbol}</span>
                        <span className="enrise-table__name">{row.name}</span>
                      </td>
                      <td>{row.bid}</td>
                      <td>{row.ask}</td>
                      <td>
                        <span className="enrise-table__badge">{row.spread}</span>
                      </td>
                      <td>{row.leverage}</td>
                      <td>{row.hours}</td>
                      <td>
                        <Link to="/open-account" className="enrise-table__action">
                          Trade
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', color: '#64748b' }}>
                      No instruments match &ldquo;{search}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--soft">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <h2 className="enrise-section__title">
              Why Trade {market.shortLabel} With Enrise
            </h2>
            <p className="enrise-section__desc">
              Engineered for clean pricing, rapid fills, and disciplined risk management.
            </p>
          </div>

          <div className="enrise-cards-grid">
            {market.highlights.map((item) => (
              <article key={item.code} className="enrise-info-card">
                <div className="enrise-info-card__icon">{item.code}</div>
                <h3 className="enrise-info-card__title">{item.title}</h3>
                <p className="enrise-info-card__copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
