import { useState } from 'react'
import { Link } from 'react-router-dom'
import TrustTicker from '../components/TrustTicker'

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
    <div className="w-full flex flex-col">
      <div className="w-full bg-[#fef2f2] border-b border-[#fee2e2] py-3 px-8 max-sm:py-3 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="inline-flex items-center gap-3 text-[13px] font-medium text-[#1f2937] text-left">
            <span
              className="w-7 h-7 rounded-full bg-white border border-[#fecaca] text-[#b91c1c] inline-flex items-center justify-center text-[12px] font-extrabold shrink-0"
              aria-hidden="true"
            >
              !
            </span>
            <span>
              {isDemo
                ? 'Start risk-free with virtual capital, or verify your profile anytime for live withdrawals.'
                : 'Complete identity verification after registration to unlock instant deposits and withdrawals.'}
            </span>
          </div>
          <div className="inline-flex items-center gap-[10px] shrink-0">
            <Link
              to="/about/regulation"
              className="inline-flex items-center justify-center h-[34px] px-[14px] rounded-[6px] bg-[var(--enrise-btn-red)] text-white text-[12.5px] font-semibold no-underline transition-colors duration-[160ms] ease-in-out hover:bg-[var(--enrise-btn-red-hover)]"
            >
              Learn more
            </Link>
            <Link
              to="/why-enrise"
              className="inline-flex items-center justify-center h-[34px] px-4 rounded-[6px] bg-[var(--enrise-btn-green)] text-white text-[12.5px] font-semibold no-underline transition-colors duration-[160ms] ease-in-out hover:bg-[var(--enrise-btn-green-hover)]"
            >
              Account conditions
            </Link>
          </div>
        </div>
      </div>

      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[820px] mx-auto grid grid-cols-1 gap-12 items-center text-center max-[1024px]:gap-8">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              {isDemo ? 'RISK-FREE PRACTICE ENVIRONMENT' : 'ENRISE CLIENT ONBOARDING'}
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              {isDemo ? 'Launch Your Free Demo Account' : 'Open Your Enrise Trading Account'}
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              {isDemo
                ? 'Practice trading live market quotes with virtual funds across Forex, Indices, Commodities, ETFs, Shares, and Crypto.'
                : 'Complete your registration in minutes to access institutional liquidity, tight spreads, and fast global execution.'}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-white max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-12 items-start max-[1024px]:grid-cols-1 max-[1024px]:gap-8">
            <div>
              <div className="max-w-[720px] mb-10 text-left">
                <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
                  {isDemo ? 'Included With Every Demo' : 'Choose Your Account Profile'}
                </h2>
                <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
                  {isDemo
                    ? 'Experience real platform speed and charting tools with zero financial commitment.'
                    : 'Both account types include segregated funds, negative balance protection, and 24/5 specialist support.'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-in-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)] hover:-translate-y-0.5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold">
                    01
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {isDemo ? 'Up to $100,000 Virtual Capital' : 'Standard Account'}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {isDemo
                      ? 'Test risk sizing, stop-loss placement, and multi-asset strategies in real market conditions.'
                      : 'Spreads from 1.0 pips with $0 commission per lot and a $100 minimum deposit.'}
                  </p>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-in-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)] hover:-translate-y-0.5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold">
                    02
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {isDemo ? 'Full Terminal Access' : 'Raw ECN Account'}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {isDemo
                      ? 'Connect seamlessly using MetaTrader 5, MetaTrader 4, Enrise WebTrader, or Mobile App.'
                      : 'Institutional spreads from 0.0 pips with transparent $3.50/side commission and deep liquidity.'}
                  </p>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-in-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)] hover:-translate-y-0.5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold">
                    03
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    Real-Time Market Feeds
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    Live institutional quotes across 350+ global instruments with sub-20ms execution simulation.
                  </p>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow,transform] duration-200 ease-in-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)] hover:-translate-y-0.5">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold">
                    04
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {isDemo ? 'Switch to Live Anytime' : 'Fast Funding & Withdrawals'}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {isDemo
                      ? 'Ready for live markets? Upgrade seamlessly from your client portal whenever you choose.'
                      : 'Multiple global payment rails with zero internal deposit fees and rapid verification.'}
                  </p>
                </article>
              </div>
            </div>

            <div className="bg-white border border-[#e2eaf6] rounded-[14px] py-[34px] px-8 shadow-[0_14px_34px_rgba(15,23,42,0.05)] text-left max-sm:py-6 max-sm:px-5">
              {submitted ? (
                <div className="py-7 px-6 rounded-xl bg-[#eefbf3] border border-[#bbf7d0] text-left [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:text-[#0b0f19] [&_p]:m-0 [&_p]:mb-[18px] [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-[#374151]">
                  <span className="inline-flex py-[5px] px-3 rounded-full bg-[#1664ff] text-white text-[11px] font-bold tracking-[0.04em] mb-3">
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
                  <div className="inline-flex items-center gap-3 flex-wrap max-sm:w-full">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[180ms] ease-in-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] hover:-translate-y-px max-sm:flex-1"
                      onClick={() => setSubmitted(false)}
                    >
                      Register Another
                    </button>
                    <Link
                      to="/platforms/webtrader"
                      className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[180ms] ease-in-out bg-[var(--enrise-btn-red)] text-white border border-[var(--enrise-btn-red)] shadow-[0_4px_12px_var(--enrise-btn-red-shadow)] hover:bg-[var(--enrise-btn-red-hover)] hover:border-[var(--enrise-btn-red-hover)] hover:-translate-y-px max-sm:flex-1"
                    >
                      Explore WebTrader
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="m-0 mb-[6px] text-[22px] font-bold text-[#0b0f19]">
                    {isDemo ? 'Create Demo Account' : 'Create Live Account'}
                  </h2>
                  <p className="m-0 mb-6 text-[13.5px] text-[#4b5563] leading-[1.5]">
                    {isDemo
                      ? 'Instant access — no funding required.'
                      : 'Already testing strategies? '}
                    {!isDemo && (
                      <Link to="/try-demo" className="text-[#1664ff] font-semibold">
                        Try a free demo first
                      </Link>
                    )}
                  </p>

                  <form
                    className="flex flex-col gap-4 [&_label:not(.enrise-checkbox-field)]:text-[12.5px] [&_label:not(.enrise-checkbox-field)]:font-semibold [&_label:not(.enrise-checkbox-field)]:text-[#1f2937] [&_input:not([type=checkbox])]:w-full [&_input:not([type=checkbox])]:py-[11px] [&_input:not([type=checkbox])]:px-[13px] [&_input:not([type=checkbox])]:border [&_input:not([type=checkbox])]:border-[#dbe4f2] [&_input:not([type=checkbox])]:rounded-lg [&_input:not([type=checkbox])]:bg-white [&_input:not([type=checkbox])]:text-[13.5px] [&_input:not([type=checkbox])]:text-[#111827] [&_input:not([type=checkbox])]:outline-none [&_input:not([type=checkbox])]:transition-[border-color,box-shadow] [&_input:not([type=checkbox])]:duration-[160ms] [&_input:not([type=checkbox])]:focus:border-[#1664ff] [&_input:not([type=checkbox])]:focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)] [&_select]:w-full [&_select]:py-[11px] [&_select]:px-[13px] [&_select]:border [&_select]:border-[#dbe4f2] [&_select]:rounded-lg [&_select]:bg-white [&_select]:text-[13.5px] [&_select]:text-[#111827] [&_select]:outline-none [&_select]:transition-[border-color,box-shadow] [&_select]:duration-[160ms] [&_select]:focus:border-[#1664ff] [&_select]:focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)]"
                    onSubmit={handleSubmit}
                  >
                    <div className="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
                      <div className="flex flex-col gap-[6px] text-left">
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

                      <div className="flex flex-col gap-[6px] text-left">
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

                    <div className="flex flex-col gap-[6px] text-left">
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

                    <div className="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
                      <div className="flex flex-col gap-[6px] text-left">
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

                      <div className="flex flex-col gap-[6px] text-left">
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

                    <div className="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
                      <div className="flex flex-col gap-[6px] text-left">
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

                      <div className="flex flex-col gap-[6px] text-left">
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

                    <label className="enrise-checkbox-field flex items-start gap-[10px] text-[12.5px] leading-[1.5] text-[#4b5563] cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        className="mt-[3px] accent-[#1664ff]"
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

                    <button
                      type="submit"
                      className="w-full h-11 border-none rounded-lg bg-[var(--enrise-btn-green)] text-white text-[14px] font-bold cursor-pointer shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] transition-[background-color,transform] duration-[180ms] ease-in-out hover:bg-[var(--enrise-btn-green-hover)] hover:-translate-y-px"
                    >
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
