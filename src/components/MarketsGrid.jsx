import { Link } from 'react-router-dom'
import forexImg from '../assets/markets/forex.jpg'
import indicesImg from '../assets/markets/indices.jpg'
import commoditiesImg from '../assets/markets/commodities.jpg'
import etfsImg from '../assets/markets/etfs.jpg'
import stocksImg from '../assets/markets/stocks.jpg'
import cryptoImg from '../assets/markets/crypto.jpg'

const MARKET_CARDS = [
  {
    id: 'forex',
    title: 'Forex',
    description:
      'Trade major, minor, and exotic currency pairs in real time. Take advantage of global market movements, 24 hours a day.',
    image: forexImg,
    alt: '3D forex candlestick columns and gold coins',
  },
  {
    id: 'indices',
    title: 'Indices',
    description:
      'Access top global stock indices from one platform. Trade entire markets with a single position.',
    image: indicesImg,
    alt: '3D gold and silver stock index pillars on a blue platform',
  },
  {
    id: 'commodities',
    title: 'Commodities',
    description:
      'Trade gold, oil, and agricultural commodities with ease. Protect your portfolio against inflation and market volatility.',
    image: commoditiesImg,
    alt: '3D oil barrels and yellow descending commodity chart',
  },
  {
    id: 'etfs',
    title: 'ETFs',
    description:
      'Trade diversified exchange-traded funds in one click. Get broad market exposure with lower risk.',
    image: etfsImg,
    alt: '3D cobalt-blue pie chart with detached silver slice',
  },
  {
    id: 'stocks',
    title: 'Stocks',
    description:
      'Invest in shares of leading global companies. Build your portfolio with real market opportunities.',
    image: stocksImg,
    alt: '3D blue and gold company share pillars on an isometric platform',
  },
  {
    id: 'crypto',
    title: 'Crypto',
    description:
      "Buy and sell leading cryptocurrencies instantly. Stay ahead in the world's fastest-growing digital markets.",
    image: cryptoImg,
    alt: '3D spiral of blue and gold cryptocurrency coins led by Bitcoin',
  },
]

export default function MarketsGrid() {
  return (
    <section
      id="markets"
      className="w-full bg-[#f5f8fc] px-6 pb-[88px] max-sm:px-4 max-sm:pb-14"
      aria-label="Global Markets"
    >
      <div className="w-full max-w-[1360px] mx-auto grid grid-cols-2 gap-5 max-[1024px]:grid-cols-1 max-sm:gap-4">
        {MARKET_CARDS.map((card) => (
          <article
            key={card.id}
            id={card.id}
            className="group bg-white border border-[#e6ebf3] rounded-[10px] min-h-[316px] pt-[38px] pr-[26px] pb-[38px] pl-11 flex items-center justify-between gap-[18px] overflow-hidden transition-shadow duration-[220ms] ease-in-out hover:shadow-[0_12px_28px_rgba(20,60,130,0.06)] max-[1024px]:min-h-[280px] max-sm:flex-col max-sm:items-start max-sm:pt-7 max-sm:px-[22px] max-sm:pb-6 max-sm:min-h-0"
          >
            <div className="w-[245px] max-w-[48%] shrink-0 flex flex-col items-start text-left max-[1024px]:w-[280px] max-[1024px]:max-w-[52%] max-sm:w-full max-sm:max-w-full">
              <h3 className="m-0 mb-3 text-[clamp(24px,2.2vw,31px)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111827]">
                {card.title}
              </h3>
              <p className="m-0 mb-6 text-[13.5px] font-normal leading-[1.56] text-[#374151]">
                {card.description}
              </p>
              <Link
                to={`/markets/${card.id === 'stocks' ? 'shares' : card.id}`}
                className="inline-flex items-center justify-center h-10 px-[26px] bg-[var(--enrise-btn-green)] text-white rounded-[6px] text-[13px] font-semibold leading-none no-underline whitespace-nowrap shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] transition-[background-color,transform] duration-[180ms] ease-in-out hover:bg-[var(--enrise-btn-green-hover)] hover:-translate-y-px"
              >
                Get Started
              </Link>
            </div>

            <div className="flex-1 min-w-0 h-[248px] flex items-center justify-center max-sm:w-full max-sm:h-[210px] max-sm:mt-2">
              <img
                src={card.image}
                alt={card.alt}
                className="w-full h-full max-w-[280px] max-h-[248px] object-contain mix-blend-multiply transition-transform duration-[280ms] ease-in-out select-none group-hover:scale-[1.03] max-sm:max-w-[240px] max-sm:max-h-[210px]"
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
