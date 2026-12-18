import { useState } from 'react'
import { Link } from 'react-router-dom'
import TrustTicker from '../components/TrustTicker'
import '../styles/Subpages.css'

export default function AccountActionPage({ mode = 'live' }) {
  const isDemo = mode === 'demo'

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: 'United Kingdom',
    platform: 'MetaTrader 5 (MT5)',
    accountTier: isDemo ? '$100,000 Virtual' : 'Raw ECN (0.0 pips)',
    currency: 'USD',
    accepted: true,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="enrise-page">
      <div className="enrise-crm-banner">
        <div className="enrise-crm-banner__inner">
          <div className="enrise-crm-banner__left">
            <span className="enrise-crm-banner__dot" aria-hidden="true">!</span>
            <span>
              {isDemo
                ? 'Start risk-free with virtual capital, or verify your profile anytime for live withdrawals.'
                : 'Complete identity verification after registration to unlock instant deposits and withdrawals.'}
            </span>
          </div>
          <div className="enrise-crm-banner__actions">
            <Link to="/about/regulation" className="enrise-crm-banner__btn-secondary">
              Learn more
            </Link>
            <Link to="/why-enrise" className="enrise-crm-banner__btn-primary">
              Account conditions
            </Link>
          </div>
        </div>
      </div>

      <section className="enrise-subhero">
        <div className="enrise-subhero__container enrise-subhero__container--centered">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">
              {isDemo ? 'RISK-FREE PRACTICE ENVIRONMENT' : 'ENRISE CLIENT ONBOARDING'}
            </span>
            <h1 className="enrise-subhero__title">
              {isDemo ? 'Launch Your Free Demo Account' : 'Open Your Enrise Trading Account'}
            </h1>
            <p className="enrise-subhero__subtitle">
              {isDemo
                ? 'Practice trading live market quotes with virtual funds across Forex, Indices, Commodities, ETFs, Shares, and Crypto.'
                : 'Complete your registration in minutes to access institutional liquidity, tight spreads, and fast global execution.'}
            </p>
          </div>
        </div>
      </section>

      <section className="enrise-section">
        <div className="enrise-section__container">
          <div className="enrise-split-layout">
            <div>
              <div className="enrise-section__header">
                <h2 className="enrise-section__title enrise-section__title--blue">
                  {isDemo ? 'Included With Every Demo' : 'Choose Your Account Profile'}
                </h2>
                <p className="enrise-section__desc">
                  {isDemo
                    ? 'Experience real platform speed and charting tools with zero financial commitment.'
                    : 'Both account types include segregated funds, negative balance protection, and 24/5 specialist support.'}
                </p>
              </div>

              <div className="enrise-cards-grid enrise-cards-grid--2">
                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">01</div>
                  <h3 className="enrise-info-card__title">
                    {isDemo ? 'Up to $100,000 Virtual Capital' : 'Standard Account'}
                  </h3>
                  <p className="enrise-info-card__copy">
                    {isDemo
                      ? 'Test risk sizing, stop-loss placement, and multi-asset strategies in real market conditions.'
                      : 'Spreads from 1.0 pips with $0 commission per lot and a $100 minimum deposit.'}
                  </p>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">02</div>
                  <h3 className="enrise-info-card__title">
                    {isDemo ? 'Full Terminal Access' : 'Raw ECN Account'}
                  </h3>
                  <p className="enrise-info-card__copy">
                    {isDemo
                      ? 'Connect seamlessly using MetaTrader 5, MetaTrader 4, Enrise WebTrader, or Mobile App.'
                      : 'Institutional spreads from 0.0 pips with transparent $3.50/side commission and deep liquidity.'}
                  </p>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">03</div>
                  <h3 className="enrise-info-card__title">Real-Time Market Feeds</h3>
                  <p className="enrise-info-card__copy">
                    Live institutional quotes across 350+ global instruments with sub-20ms execution simulation.
                  </p>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">04</div>
                  <h3 className="enrise-info-card__title">
                    {isDemo ? 'Switch to Live Anytime' : 'Fast Funding & Withdrawals'}
                  </h3>
                  <p className="enrise-info-card__copy">
                    {isDemo
                      ? 'Ready for live markets? Upgrade seamlessly from your client portal whenever you choose.'
                      : 'Multiple global payment rails with zero internal deposit fees and rapid verification.'}
                  </p>
                </article>
              </div>
            </div>

            <div className="enrise-form-card">
              {submitted ? (
                <div className="enrise-success-box">
                  <span className="enrise-success-box__badge">
                    {isDemo ? 'DEMO PROVISIONED' : 'APPLICATION STARTED'}
                  </span>
                  <h3>
                    Welcome to Enrise, {formData.firstName || 'Trader'}!
                  </h3>
                  <p>
                    {isDemo
                      ? `Your ${formData.accountTier} demo environment for ${formData.platform} (${formData.currency}) has been prepared. Check ${formData.email} for your terminal server and login details.`
                      : `Your ${formData.accountTier} live registration on ${formData.platform} (${formData.currency}) is ready. Next, verify your email at ${formData.email} to complete KYC onboarding.`}
                  </p>
                  <div className="enrise-subhero__actions">
                    <button
                      type="button"
                      className="enrise-cta-primary"
                      onClick={() => setSubmitted(false)}
                    >
                      Register Another
                    </button>
                    <Link to="/platforms/webtrader" className="enrise-cta-secondary">
                      Explore WebTrader
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="enrise-form-card__title">
                    {isDemo ? 'Create Demo Account' : 'Create Live Account'}
                  </h2>
                  <p className="enrise-form-card__sub">
                    {isDemo
                      ? 'Instant access — no funding required.'
                      : 'Already testing strategies? '}
                    {!isDemo && (
                      <Link to="/try-demo" style={{ color: '#1664ff', fontWeight: 600 }}>
                        Try a free demo first
                      </Link>
                    )}
                  </p>

                  <form className="enrise-form" onSubmit={handleSubmit}>
                    <div className="enrise-form-row">
                      <div className="enrise-field">
                        <label htmlFor="acct-first">First Name</label>
                        <input
                          id="acct-first"
                          type="text"
                          required
                          placeholder="Jordan"
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                        />
                      </div>

                      <div className="enrise-field">
                        <label htmlFor="acct-last">Last Name</label>
                        <input
                          id="acct-last"
                          type="text"
                          required
                          placeholder="Lee"
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="enrise-field">
                      <label htmlFor="acct-email">Email Address</label>
                      <input
                        id="acct-email"
                        type="email"
                        required
                        placeholder="jordan@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>

                    <div className="enrise-form-row">
                      <div className="enrise-field">
                        <label htmlFor="acct-platform">Trading Platform</label>
                        <select
                          id="acct-platform"
                          value={formData.platform}
                          onChange={(e) =>
                            setFormData({ ...formData, platform: e.target.value })
                          }
                        >
                          <option>MetaTrader 5 (MT5)</option>
                          <option>MetaTrader 4 (MT4)</option>
                          <option>Enrise WebTrader</option>
                          <option>Enrise Mobile App</option>
                        </select>
                      </div>

                      <div className="enrise-field">
                        <label htmlFor="acct-currency">Base Currency</label>
                        <select
                          id="acct-currency"
                          value={formData.currency}
                          onChange={(e) =>
                            setFormData({ ...formData, currency: e.target.value })
                          }
                        >
                          <option>USD</option>
                          <option>EUR</option>
                          <option>GBP</option>
                          <option>AED</option>
                        </select>
                      </div>
                    </div>

                    <div className="enrise-form-row">
                      <div className="enrise-field">
                        <label htmlFor="acct-tier">
                          {isDemo ? 'Virtual Balance' : 'Account Type'}
                        </label>
                        <select
                          id="acct-tier"
                          value={formData.accountTier}
                          onChange={(e) =>
                            setFormData({ ...formData, accountTier: e.target.value })
                          }
                        >
                          {isDemo ? (
                            <>
                              <option>$100,000 Virtual</option>
                              <option>$50,000 Virtual</option>
                              <option>$10,000 Virtual</option>
                            </>
                          ) : (
                            <>
                              <option>Raw ECN (0.0 pips)</option>
                              <option>Standard (Commission-Free)</option>
                            </>
                          )}
                        </select>
                      </div>

                      <div className="enrise-field">
                        <label htmlFor="acct-country">Country of Residence</label>
                        <select
                          id="acct-country"
                          value={formData.country}
                          onChange={(e) =>
                            setFormData({ ...formData, country: e.target.value })
                          }
                        >
                          <option>United Kingdom</option>
                          <option>United Arab Emirates</option>
                          <option>Singapore</option>
                          <option>Germany</option>
                          <option>Australia</option>
                          <option>Other Eligible Jurisdiction</option>
                        </select>
                      </div>
                    </div>

                    <label className="enrise-checkbox-field">
                      <input
                        type="checkbox"
                        required
                        checked={formData.accepted}
                        onChange={(e) =>
                          setFormData({ ...formData, accepted: e.target.checked })
                        }
                      />
                      <span>
                        I confirm I have read the Enrise Risk Disclosure Notice and
                        acknowledge that leveraged CFDs carry significant risk.
                      </span>
                    </label>

                    <button type="submit" className="enrise-form-submit">
                      {isDemo ? 'Create Free Demo Account' : 'Open Live Account'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <TrustTicker />
    </div>
  )
}
