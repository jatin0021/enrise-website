import globeEmblem from '../assets/feel-difference-globe.webp'
import { CRM_PORTAL_URL } from '../data/enriseData'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'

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
    <div className="w-full flex flex-col">
      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-center max-[1024px]:grid-cols-1 max-[1024px]:gap-8">
          <div className="flex flex-col items-start text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Why Enrise', to: '/why-enrise' },
              ]}
            />
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              WHY ENRISE GLOBAL MARKETS
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              Built for Calm,
              <br />
              Decisive Trading
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              Enrise combines institutional liquidity, disciplined risk safeguards, and a
              clutter-free trading environment so every strategy operates with clarity
              and control.
            </p>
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

          <div className="flex items-center justify-center">
            <div className="w-full max-w-[440px] bg-white border border-[#e6edf8] rounded-[14px] p-7 shadow-[0_14px_36px_rgba(20,60,130,0.07)] flex items-center justify-center">
              <img
                src={globeEmblem}
                alt="ENRISE global execution and performance emblem"
                width="820"
                height="820"
                decoding="async"
                className="w-full max-w-[310px] h-auto block object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-[#f5f8fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="grid grid-cols-4 gap-[18px] tabular-nums max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            <div className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left">
              <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                350+
              </div>
              <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                Global Instruments
              </div>
              <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                FX, indices, metals, ETFs, shares & crypto
              </div>
            </div>
            <div className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left">
              <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                &lt; 20ms
              </div>
              <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                Median Execution
              </div>
              <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                Equinix LD4 & NY4 fiber cross-connects
              </div>
            </div>
            <div className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left">
              <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                0.0 pips
              </div>
              <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                Raw Spreads From
              </div>
              <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                Direct Tier-1 institutional order books
              </div>
            </div>
            <div className="bg-white border border-[#e6edf8] rounded-[10px] py-6 px-[22px] text-left">
              <div className="text-[clamp(24px,2.4vw,32px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#1664ff] mb-[6px]">
                24/5
              </div>
              <div className="text-[13.5px] font-semibold text-[#111827] mb-1">
                Dedicated Support
              </div>
              <div className="text-[12.5px] font-normal text-[#64748b] leading-[1.45]">
                Multilingual specialists & account desks
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-white max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              INFRASTRUCTURE ADVANTAGE
            </span>
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
              Four Pillars Behind Every Order
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              Every detail of the Enrise ecosystem is engineered to remove friction,
              protect client capital, and deliver consistent pricing across market cycles.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
            {PILLARS.map((item, idx) => (
              <Reveal key={item.code} delay={(idx % 2) * 50}>
                <article className="h-full bg-[#f5f8fc] border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#eaf1ff] text-[#1664ff] flex items-center justify-center mb-5 text-[15px] font-bold tabular-nums">
                    {item.code}
                  </div>
                  <h3 className="m-0 mb-2 text-[18px] font-bold leading-[1.3] text-[#0b0f19]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[13.5px] font-normal leading-[1.6] text-[#4b5563]">
                    {item.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="account-conditions" className="w-full py-[72px] px-8 bg-[#f7f9fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              ACCOUNT CONDITIONS
            </span>
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0f19]">
              Compare Trading Accounts
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              Select the fee and spread profile aligned with your execution frequency.
            </p>
          </Reveal>

          <Reveal delay={60} className="w-full overflow-x-auto bg-white border border-[#e2eaf6] rounded-xl shadow-[0_4px_18px_rgba(15,23,42,0.03)]">
            <table className="w-full min-w-[680px] border-collapse text-left tabular-nums [&_th]:py-[15px] [&_th]:px-5 [&_th]:text-[11.5px] [&_th]:font-bold [&_th]:tracking-[0.05em] [&_th]:uppercase [&_th]:text-[#475569] [&_th]:bg-[#f6f9fe] [&_th]:border-b [&_th]:border-[#e2eaf6] [&_td]:py-4 [&_td]:px-5 [&_td]:text-[13.5px] [&_td]:font-medium [&_td]:text-[#111827] [&_td]:border-b [&_td]:border-[#f1f5f9] [&_tr:last-child_td]:border-b-0 [&_tbody_tr]:transition-colors [&_tbody_tr]:duration-150 [&_tbody_tr:hover]:bg-[#f9fbff]">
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
                    <td className="!font-bold !text-[#0b0f19]">{row.feature}</td>
                    <td>{row.standard}</td>
                    <td>
                      <span className="inline-flex py-1 px-[10px] rounded-full bg-[#eaf1ff] text-[#1664ff] text-[12px] font-semibold">
                        {row.raw}
                      </span>
                    </td>
                    <td>{row.institutional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
