import { Link, useParams } from 'react-router-dom'
import TradingDevicePreview from '../components/TradingDevicePreview'
import { PLATFORMS_DATA } from '../data/enriseData'
import SmarterWaysToTrade from '../components/SmarterWaysToTrade'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'
import '../styles/Subpages.css'

const PLATFORM_ORDER = ['mt5', 'mt4', 'webtrader', 'mobile']

const SETUP_STEPS = [
  {
    code: '01',
    title: 'Create Your Enrise Account',
    copy: 'Register for a live or virtual demo account in under a minute and receive your terminal login credentials.',
  },
  {
    code: '02',
    title: 'Select Your Preferred Terminal',
    copy: 'Connect on desktop, launch Enrise WebTrader directly in your browser, or install our iOS and Android app.',
  },
  {
    code: '03',
    title: 'Analyze & Execute With Clarity',
    copy: 'Customize charts, set stop-loss and take-profit brackets, and execute across 350+ global instruments.',
  },
]

export default function PlatformDetailPage() {
  const { platformId } = useParams()
  const activeKey = PLATFORMS_DATA[platformId] ? platformId : 'mt5'
  const platform = PLATFORMS_DATA[activeKey]

  return (
    <div className="enrise-page">
      <section className="enrise-subhero">
        <div className="enrise-subhero__container">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">{platform.eyebrow}</span>
            <h1 className="enrise-subhero__title">{platform.name}</h1>
            <p className="enrise-subhero__subtitle">{platform.subtitle}</p>

            <div className="enrise-tabs" role="navigation" aria-label="Trading platforms">
              {PLATFORM_ORDER.map((key) => (
                <Link
                  key={key}
                  to={`/platforms/${key}`}
                  className={`enrise-tab ${activeKey === key ? 'enrise-tab--active' : ''}`}
                >
                  {PLATFORMS_DATA[key].shortLabel}
                </Link>
              ))}
            </div>

            <div className="enrise-subhero__actions">
              <Link to="/open-account" className="enrise-cta-primary">
                Launch With Live Account
              </Link>
              <Link to="/try-demo" className="enrise-cta-secondary">
                Test on Free Demo
              </Link>
            </div>
          </div>

          <div className="enrise-subhero__media">
            <TradingDevicePreview platformId={activeKey} />
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--tint">
        <div className="enrise-section__container">
          <div className="enrise-stats-grid">
            {platform.specs.map((spec) => (
              <div key={spec.label} className="enrise-stat-card">
                <div className="enrise-stat-card__value">{spec.value}</div>
                <div className="enrise-stat-card__label">{spec.label}</div>
                <div className="enrise-stat-card__sub">{spec.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="enrise-section">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <span className="enrise-pill">{platform.badge}</span>
            <h2 className="enrise-section__title enrise-section__title--blue">
              Core Capabilities
            </h2>
            <p className="enrise-section__desc">
              Available across: {platform.compatibility.join(' • ')}.
            </p>
          </div>

          <div className="enrise-cards-grid">
            {platform.features.map((feat) => (
              <article key={feat.code} className="enrise-info-card enrise-info-card--tinted">
                <div className="enrise-info-card__icon">{feat.code}</div>
                <h3 className="enrise-info-card__title">{feat.title}</h3>
                <p className="enrise-info-card__copy">{feat.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--soft">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <h2 className="enrise-section__title">Get Connected in Three Steps</h2>
            <p className="enrise-section__desc">
              Switch between desktop, browser, and mobile without interrupting open positions.
            </p>
          </div>

          <div className="enrise-cards-grid">
            {SETUP_STEPS.map((step) => (
              <article key={step.code} className="enrise-info-card">
                <div className="enrise-info-card__icon">{step.code}</div>
                <h3 className="enrise-info-card__title">{step.title}</h3>
                <p className="enrise-info-card__copy">{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SmarterWaysToTrade />
      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
