import { useState } from 'react'
import { CONTACT_FAQS } from '../data/enriseData'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'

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
    <div className="w-full flex flex-col">
      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[820px] mx-auto grid grid-cols-1 gap-12 items-center text-center max-[1024px]:gap-8">
          <div className="flex flex-col items-center text-center">
            <Breadcrumbs
              centered
              items={[
                { label: 'Home', to: '/' },
                { label: 'Contact Us', to: '/contact' },
              ]}
            />
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              CONTACT ENRISE GLOBAL MARKETS
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              Dedicated Support, 24/5
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              Have a question about accounts, platforms, spreads, or partnerships? Connect
              directly with our global support desk.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-white max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-12 items-start max-[1024px]:grid-cols-1 max-[1024px]:gap-8">
            <Reveal>
              <div className="max-w-[720px] mb-10 text-left">
                <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
                  Direct Channels
                </h2>
                <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
                  Choose the department that best fits your request for rapid assistance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    01
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    Client Support
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    Account onboarding, funding, and platform guidance 24 hours a day,
                    Monday through Friday.
                  </p>
                  <a
                    href="mailto:info@enriseglobalmarkets.com"
                    className="mt-auto pt-4 text-[13px] font-semibold text-[#1664ff] no-underline inline-flex items-center gap-[5px] hover:underline"
                  >
                    info@enriseglobalmarkets.com
                  </a>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    02
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    Partnerships & MAM
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    Introducing Brokers, affiliate programs, and institutional multi-account
                    solutions.
                  </p>
                  <a
                    href="mailto:partners@enriseglobalmarkets.com"
                    className="mt-auto pt-4 text-[13px] font-semibold text-[#1664ff] no-underline inline-flex items-center gap-[5px] hover:underline"
                  >
                    partners@enriseglobalmarkets.com
                  </a>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    03
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    Trading Desk
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    Live order execution inquiries, API connectivity, and VPS hosting
                    assistance.
                  </p>
                </article>

                <article className="bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    04
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    Compliance
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    Regulatory verification, KYC documentation, and policy inquiries.
                  </p>
                </article>
              </div>
            </Reveal>

            <Reveal delay={80} className="bg-white border border-[#e2eaf6] rounded-[14px] py-[34px] px-8 shadow-[0_14px_34px_rgba(15,23,42,0.05)] text-left max-sm:py-6 max-sm:px-5">
              {submitted ? (
                <div className="py-7 px-6 rounded-xl bg-[#eefbf3] border border-[#bbf7d0] text-left [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:text-[#0b0f19] [&_p]:m-0 [&_p]:mb-[18px] [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-[#374151]">
                  <span className="inline-flex py-[5px] px-3 rounded-full bg-[#1664ff] text-white text-[11px] font-bold tracking-[0.04em] mb-3">
                    MESSAGE RECEIVED
                  </span>
                  <h3>Thank you, {formState.fullName || 'Trader'}</h3>
                  <p>
                    Your inquiry under <strong>{formState.topic}</strong> has been logged
                    for our support desk. We will reply to{' '}
                    <strong>{formState.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985] max-sm:flex-1"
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
                  <h2 className="m-0 mb-[6px] text-[22px] font-bold text-[#0b0f19]">
                    Send Us a Message
                  </h2>
                  <p className="m-0 mb-6 text-[13.5px] text-[#4b5563] leading-[1.5]">
                    Fill out the form below and an Enrise specialist will respond promptly.
                  </p>

                  <form
                    className="flex flex-col gap-4 [&_label]:text-[12.5px] [&_label]:font-semibold [&_label]:text-[#1f2937] [&_input]:w-full [&_input]:py-[11px] [&_input]:px-[13px] [&_input]:border [&_input]:border-[#dbe4f2] [&_input]:rounded-lg [&_input]:bg-white [&_input]:text-[13.5px] [&_input]:text-[#111827] [&_input]:outline-none [&_input]:transition-[border-color,box-shadow] [&_input]:duration-[160ms] [&_input]:focus:border-[#1664ff] [&_input]:focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)] [&_select]:w-full [&_select]:py-[11px] [&_select]:px-[13px] [&_select]:border [&_select]:border-[#dbe4f2] [&_select]:rounded-lg [&_select]:bg-white [&_select]:text-[13.5px] [&_select]:text-[#111827] [&_select]:outline-none [&_select]:transition-[border-color,box-shadow] [&_select]:duration-[160ms] [&_select]:focus:border-[#1664ff] [&_select]:focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)] [&_textarea]:w-full [&_textarea]:py-[11px] [&_textarea]:px-[13px] [&_textarea]:border [&_textarea]:border-[#dbe4f2] [&_textarea]:rounded-lg [&_textarea]:bg-white [&_textarea]:text-[13.5px] [&_textarea]:text-[#111827] [&_textarea]:outline-none [&_textarea]:transition-[border-color,box-shadow] [&_textarea]:duration-[160ms] [&_textarea]:focus:border-[#1664ff] [&_textarea]:focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)]"
                    onSubmit={handleSubmit}
                  >
                    <div className="grid grid-cols-2 gap-[14px] max-sm:grid-cols-1">
                      <div className="flex flex-col gap-[6px] text-left">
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

                      <div className="flex flex-col gap-[6px] text-left">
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

                    <div className="flex flex-col gap-[6px] text-left">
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

                    <div className="flex flex-col gap-[6px] text-left">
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

                    <button
                      type="submit"
                      className="w-full h-11 border-none rounded-lg bg-[var(--enrise-btn-green)] text-white text-[14px] font-bold cursor-pointer shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] transition-[background-color,transform] duration-[150ms] ease-out hover:bg-[var(--enrise-btn-green-hover)] active:scale-[0.99]"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="faqs" className="w-full py-[72px] px-8 bg-[#f7f9fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0f19]">
              Quick Answers
            </h2>
          </Reveal>

          <Reveal delay={60} className="flex flex-col gap-3">
            {CONTACT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="bg-white border border-[#e2eaf6] rounded-[10px] overflow-hidden text-left transition-colors duration-150 hover:border-[#cfd9ea]"
                >
                  <button
                    type="button"
                    className="w-full py-[18px] px-[22px] bg-transparent border-none flex items-center justify-between gap-4 text-[15px] font-semibold text-[#0b0f19] text-left cursor-pointer"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 text-[#475569] transition-transform duration-200 ease-out ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-[220ms] ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-0 px-[22px] pb-[18px] text-[13.5px] leading-[1.6] text-[#4b5563]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </Reveal>
        </div>
      </section>

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
