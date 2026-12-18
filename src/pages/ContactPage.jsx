import { useState } from 'react'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'
import '../styles/Subpages.css'

const FAQS = [
  {
    q: 'How quickly can I open and verify an Enrise trading account?',
    a: 'Demo accounts are provisioned immediately in under 60 seconds. Live accounts typically complete digital identity verification within a few minutes once documents are submitted.',
  },
  {
    q: 'What is the minimum deposit required to start trading?',
    a: 'You can open a Standard account starting from $100 or a Raw ECN account from $200, with flexible base currency options.',
  },
  {
    q: 'Which trading platforms does Enrise Global Markets support?',
    a: 'All accounts connect seamlessly with MetaTrader 5 (MT5), MetaTrader 4 (MT4), Enrise WebTrader, and our iOS & Android Mobile App.',
  },
  {
    q: 'How do I reach the Trading & Partnerships Desk?',
    a: 'Use the inquiry form on this page or email info@enriseglobalmarkets.com for client support, IB/affiliate partnerships, or institutional onboarding.',
  },
]

export default function ContactPage() {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    topic: 'General Support',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="enrise-page">
      <section className="enrise-subhero">
        <div className="enrise-subhero__container enrise-subhero__container--centered">
          <div className="enrise-subhero__content">
            <span className="enrise-pill">CONTACT ENRISE GLOBAL MARKETS</span>
            <h1 className="enrise-subhero__title">Dedicated Support, 24/5</h1>
            <p className="enrise-subhero__subtitle">
              Have a question about accounts, platforms, spreads, or partnerships? Connect
              directly with our global support desk.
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
                  Direct Channels
                </h2>
                <p className="enrise-section__desc">
                  Choose the department that best fits your request for rapid assistance.
                </p>
              </div>

              <div className="enrise-cards-grid enrise-cards-grid--2">
                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">01</div>
                  <h3 className="enrise-info-card__title">Client Support</h3>
                  <p className="enrise-info-card__copy">
                    Account onboarding, funding, and platform guidance 24 hours a day,
                    Monday through Friday.
                  </p>
                  <a
                    href="mailto:info@enriseglobalmarkets.com"
                    className="enrise-info-card__link"
                  >
                    info@enriseglobalmarkets.com
                  </a>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">02</div>
                  <h3 className="enrise-info-card__title">Partnerships & MAM</h3>
                  <p className="enrise-info-card__copy">
                    Introducing Brokers, affiliate programs, and institutional multi-account
                    solutions.
                  </p>
                  <a
                    href="mailto:partners@enriseglobalmarkets.com"
                    className="enrise-info-card__link"
                  >
                    partners@enriseglobalmarkets.com
                  </a>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">03</div>
                  <h3 className="enrise-info-card__title">Trading Desk</h3>
                  <p className="enrise-info-card__copy">
                    Live order execution inquiries, API connectivity, and VPS hosting
                    assistance.
                  </p>
                </article>

                <article className="enrise-info-card enrise-info-card--tinted">
                  <div className="enrise-info-card__icon">04</div>
                  <h3 className="enrise-info-card__title">Compliance</h3>
                  <p className="enrise-info-card__copy">
                    Regulatory verification, KYC documentation, and policy inquiries.
                  </p>
                </article>
              </div>
            </div>

            <div className="enrise-form-card">
              {submitted ? (
                <div className="enrise-success-box">
                  <span className="enrise-success-box__badge">MESSAGE RECEIVED</span>
                  <h3>Thank you, {formState.fullName || 'Trader'}</h3>
                  <p>
                    Your inquiry under <strong>{formState.topic}</strong> has been logged
                    for our support desk. We will reply to{' '}
                    <strong>{formState.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="enrise-cta-primary"
                    onClick={() => {
                      setSubmitted(false)
                      setFormState({
                        fullName: '',
                        email: '',
                        topic: 'General Support',
                        message: '',
                      })
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="enrise-form-card__title">Send Us a Message</h2>
                  <p className="enrise-form-card__sub">
                    Fill out the form below and an Enrise specialist will respond promptly.
                  </p>

                  <form className="enrise-form" onSubmit={handleSubmit}>
                    <div className="enrise-form-row">
                      <div className="enrise-field">
                        <label htmlFor="contact-name">Full Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Alex Morgan"
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                        />
                      </div>

                      <div className="enrise-field">
                        <label htmlFor="contact-email">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="alex@example.com"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    <div className="enrise-field">
                      <label htmlFor="contact-topic">Department / Topic</label>
                      <select
                        id="contact-topic"
                        value={formState.topic}
                        onChange={(e) =>
                          setFormState({ ...formState, topic: e.target.value })
                        }
                      >
                        <option>General Support</option>
                        <option>Account Opening & Verification</option>
                        <option>Trading Platforms (MT4 / MT5)</option>
                        <option>PAAM, MAM & Copy Trading</option>
                        <option>Partnerships & Affiliates</option>
                      </select>
                    </div>

                    <div className="enrise-field">
                      <label htmlFor="contact-message">How can we help?</label>
                      <textarea
                        id="contact-message"
                        rows="4"
                        required
                        placeholder="Share details about your question..."
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                      />
                    </div>

                    <button type="submit" className="enrise-form-submit">
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="enrise-section enrise-section--soft">
        <div className="enrise-section__container">
          <div className="enrise-section__header">
            <span className="enrise-pill">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="enrise-section__title">Quick Answers</h2>
          </div>

          <div className="enrise-faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="enrise-faq-item">
                  <button
                    type="button"
                    className="enrise-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="enrise-faq-answer">{faq.a}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
