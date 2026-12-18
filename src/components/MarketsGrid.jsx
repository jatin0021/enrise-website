import { Link } from 'react-router-dom'
import forexImg from '../assets/markets/forex.jpg'
import indicesImg from '../assets/markets/indices.jpg'
import commoditiesImg from '../assets/markets/commodities.jpg'
import etfsImg from '../assets/markets/etfs.jpg'
import stocksImg from '../assets/markets/stocks.jpg'
import cryptoImg from '../assets/markets/crypto.jpg'
import './MarketsGrid.css'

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
    <section id="markets" className="enrise-markets" aria-label="Global Markets">
      <div className="enrise-markets__grid">
        {MARKET_CARDS.map((card) => (
          <article key={card.id} id={card.id} className="enrise-market-card">
            <div className="enrise-market-card__content">
              <h3 className="enrise-market-card__title">{card.title}</h3>
              <p className="enrise-market-card__desc">{card.description}</p>
              <Link
                to={`/markets/${card.id === 'stocks' ? 'shares' : card.id}`}
                className="enrise-market-card__cta"
              >
                Get Started
              </Link>
            </div>

            <div className="enrise-market-card__media">
              <img
                src={card.image}
                alt={card.alt}
                className="enrise-market-card__img"
                loading="lazy"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
