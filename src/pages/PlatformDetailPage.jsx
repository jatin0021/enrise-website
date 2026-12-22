import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import TradingDevicePreview from '../components/TradingDevicePreview'
import { CRM_PORTAL_URL, PLATFORMS_DATA } from '../data/enriseData'
import SmarterWaysToTrade from '../components/SmarterWaysToTrade'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'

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
    <div className="w-full flex flex-col">
      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-center max-[1024px]:grid-cols-1 max-[1024px]:gap-8">
          <div className="flex flex-col items-start text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Trading Platforms', to: '/platforms/mt5' },
                { label: platform.shortLabel, to: `/platforms/${activeKey}` },
              ]}
            />
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              {platform.eyebrow}
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              {platform.name}
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              {platform.subtitle}
            </p>

            <div
              className="flex items-center gap-2 flex-wrap mb-7"
              role="navigation"
              aria-label="Trading platforms"
            >
              {PLATFORM_ORDER.map((key) => (
                <Link
                  key={key}
                  to={`/platforms/${key}`}
                  className={`inline-flex items-center h-[38px] px-[18px] rounded-full border text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out ${
                    activeKey === key
                      ? 'bg-[var(--enrise-btn-green)] border-[var(--enrise-btn-green)] text-white hover:text-white'
                      : 'border-[#dbe4f2] bg-white text-[#1f2937] hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]'
                  }`}
                >
                  {PLATFORMS_DATA[key].shortLabel}
                </Link>
              ))}
            </div>

            <div className="inline-flex items-center gap-3 flex-wrap max-sm:w-full">
              <a
                href={CRM_PORTAL_URL}
                rel="noopener"
                className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985] max-sm:flex-1"
              >
                Launch With Live Account
              </a>
              <a
                href={CRM_PORTAL_URL}
                rel="noopener"
                className="inline-flex items-center justify-center h-[42px] px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap cursor-pointer transition-[background-color,border-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-red)] text-white border border-[var(--enrise-btn-red)] shadow-[0_4px_12px_var(--enrise-btn-red-shadow)] hover:bg-[var(--enrise-btn-red-hover)] hover:border-[var(--enrise-btn-red-hover)] active:scale-[0.985] max-sm:flex-1"
              >
                Test on Free Demo
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <TradingDevicePreview platformId={activeKey} />
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-[#f5f8fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="grid grid-cols-4 gap-[18px] tabular-nums max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {platform.specs.map((spec) => (
              <div
                key={spec.label}
                className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left"
              >
                <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                  {spec.value}
                </div>
                <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                  {spec.label}
                </div>
                <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                  {spec.sub}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-white max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              {platform.badge}
            </span>
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
              Core Capabilities
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              Available across: {platform.compatibility.join(' • ')}.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-5 max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {platform.features.map((feat, idx) => (
              <Reveal key={feat.code} delay={idx * 60}>
                <article className="h-full bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    {feat.code}
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {feat.title}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {feat.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-[#f7f9fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0f19]">
              Get Connected in Three Steps
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              Switch between desktop, browser, and mobile without interrupting open positions.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-5 max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {SETUP_STEPS.map((step, idx) => (
              <Reveal key={step.code} delay={idx * 60}>
                <article className="h-full bg-white border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    {step.code}
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {step.title}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {step.copy}
                  </p>
                </article>
              </Reveal>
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
