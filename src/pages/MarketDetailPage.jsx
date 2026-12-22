import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CRM_PORTAL_URL, MARKETS_DATA } from '../data/enriseData'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import TrustTicker from '../components/TrustTicker'
import FindYourTrading from '../components/FindYourTrading'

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
    <div className="w-full flex flex-col">
      <section className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f8fafd_42%,#ffffff_100%)] pt-[clamp(48px,6vw,84px)] px-8 pb-[clamp(44px,5vw,72px)] border-b border-[#edf1f7] max-sm:py-9 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-center max-[1024px]:grid-cols-1 max-[1024px]:gap-8">
          <div className="flex flex-col items-start text-left">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Markets', to: '/markets/forex' },
                { label: market.shortLabel, to: `/markets/${activeKey}` },
              ]}
            />
            <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
              {market.eyebrow}
            </span>
            <h1 className="m-0 mb-4 text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.07] tracking-[-0.028em] text-[#0b0f19]">
              {market.title}
            </h1>
            <p className="m-0 mb-[26px] max-w-[560px] text-[clamp(14.5px,1.2vw,16px)] font-normal leading-[1.6] text-[#4b5563]">
              {market.subtitle}
            </p>

            <div
              className="flex items-center gap-2 flex-wrap mb-7"
              role="navigation"
              aria-label="Market categories"
            >
              {MARKET_ORDER.map((key) => (
                <Link
                  key={key}
                  to={`/markets/${key}`}
                  onClick={() => setSearch('')}
                  className={`inline-flex items-center h-[38px] px-[18px] rounded-full border text-[13px] font-semibold no-underline cursor-pointer transition-colors duration-[150ms] ease-out ${
                    activeKey === key
                      ? 'bg-[var(--enrise-btn-green)] border-[var(--enrise-btn-green)] text-white hover:text-white'
                      : 'border-[#dbe4f2] bg-white text-[#1f2937] hover:border-[var(--enrise-btn-green)] hover:text-[var(--enrise-btn-green)]'
                  }`}
                >
                  {MARKETS_DATA[key].shortLabel}
                </Link>
              ))}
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

          <div className="flex items-center justify-center">
            <div className="w-full max-w-[440px] bg-white border border-[#e6edf8] rounded-[14px] p-7 shadow-[0_14px_36px_rgba(20,60,130,0.07)] flex items-center justify-center">
              <img
                src={market.image}
                alt={market.alt}
                width="640"
                height="640"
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
            {market.stats.map((stat) => (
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
          <Reveal className="flex items-center justify-between gap-4 flex-wrap mb-5">
            <div className="max-w-[720px] mb-0 text-left">
              <span className="inline-flex items-center gap-[6px] py-[6px] px-[14px] mb-4 bg-[#eaf1ff] text-[#1664ff] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
                POPULAR {market.shortLabel.toUpperCase()} INSTRUMENTS
              </span>
              <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#1664ff]">
                Market Specifications
              </h2>
            </div>

            <input
              type="search"
              className="w-full max-w-[320px] h-[42px] px-[14px] border border-[#d7e1ef] rounded-lg bg-white text-[13.5px] text-[#111827] outline-none transition-[border-color,box-shadow] duration-[160ms] ease-in-out focus:border-[#1664ff] focus:shadow-[0_0_0_3px_rgba(22,100,255,0.12)]"
              placeholder={`Search ${market.shortLabel} symbols...`}
              aria-label={`Search ${market.shortLabel} instruments`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Reveal>

          <Reveal delay={60} className="w-full overflow-x-auto bg-white border border-[#e2eaf6] rounded-xl shadow-[0_4px_18px_rgba(15,23,42,0.03)]">
            <table className="w-full min-w-[680px] border-collapse text-left tabular-nums [&_th]:py-[15px] [&_th]:px-5 [&_th]:text-[11.5px] [&_th]:font-bold [&_th]:tracking-[0.05em] [&_th]:uppercase [&_th]:text-[#475569] [&_th]:bg-[#f6f9fe] [&_th]:border-b [&_th]:border-[#e2eaf6] [&_td]:py-4 [&_td]:px-5 [&_td]:text-[13.5px] [&_td]:font-medium [&_td]:text-[#111827] [&_td]:border-b [&_td]:border-[#f1f5f9] [&_tr:last-child_td]:border-b-0 [&_tbody_tr]:transition-colors [&_tbody_tr]:duration-150 [&_tbody_tr:hover]:bg-[#f9fbff]">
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
                        <span className="font-bold text-[#0b0f19]">{row.symbol}</span>
                        <span className="block text-[12px] font-normal text-[#64748b] mt-[2px]">
                          {row.name}
                        </span>
                      </td>
                      <td>{row.bid}</td>
                      <td>{row.ask}</td>
                      <td>
                        <span className="inline-flex py-1 px-[10px] rounded-full bg-[#eaf1ff] text-[#1664ff] text-[12px] font-semibold">
                          {row.spread}
                        </span>
                      </td>
                      <td>{row.leverage}</td>
                      <td>{row.hours}</td>
                      <td>
                        <a
                          href={CRM_PORTAL_URL}
                          rel="noopener"
                          className="inline-flex items-center justify-center h-8 px-[14px] rounded-[6px] bg-[var(--enrise-btn-green)] text-white text-[12px] font-semibold no-underline transition-[background-color,transform] duration-[150ms] ease-out hover:bg-[var(--enrise-btn-green-hover)] active:scale-[0.985]"
                        >
                          Trade
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center text-[#64748b]">
                      No instruments match &ldquo;{search}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="w-full py-[72px] px-8 bg-[#f7f9fc] max-sm:py-12 max-sm:px-5">
        <div className="w-full max-w-[1280px] mx-auto">
          <Reveal className="max-w-[720px] mb-10 text-left">
            <h2 className="m-0 mb-3 text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0b0f19]">
              Why Trade {market.shortLabel} With Enrise
            </h2>
            <p className="m-0 text-[15px] font-normal leading-[1.6] text-[#4b5563]">
              Engineered for clean pricing, rapid fills, and disciplined risk management.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-5 max-[1024px]:grid-cols-2 max-sm:grid-cols-1">
            {market.highlights.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 60}>
                <article className="h-full bg-white border border-[#e6edf8] rounded-xl py-7 px-[26px] text-left flex flex-col transition-[border-color,box-shadow] duration-[180ms] ease-out hover:border-[#cbdbf6] hover:shadow-[0_12px_26px_rgba(21,101,216,0.06)]">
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

      <TrustTicker />
      <FindYourTrading />
    </div>
  )
}
