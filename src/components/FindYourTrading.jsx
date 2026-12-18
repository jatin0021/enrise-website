import { Link } from 'react-router-dom'
import darkCoinsFan from '../assets/dark-coins-fan.jpg'
import './FindYourTrading.css'

export default function FindYourTrading() {
  return (
    <section
      className="enrise-find-trading"
      aria-labelledby="find-trading-heading"
    >
      <div className="enrise-find-trading__content">
        <h2 id="find-trading-heading" className="enrise-find-trading__title">
          Find Your
          <br />
          Trading Enrise
        </h2>

        <p className="enrise-find-trading__subtitle">
          Start trading with clarity, confidence, and control.
        </p>

        <div className="enrise-find-trading__actions">
          <Link
            to="/open-account"
            className="enrise-find-trading__btn enrise-find-trading__btn--primary"
          >
            Open Account
          </Link>
          <Link
            to="/try-demo"
            className="enrise-find-trading__btn enrise-find-trading__btn--secondary"
          >
            Try a Demo
          </Link>
        </div>
      </div>

      <div className="enrise-find-trading__visual">
        <img
          src={darkCoinsFan}
          alt="Metallic dark trading instrument coins"
          className="enrise-find-trading__coins"
          loading="lazy"
        />
      </div>
    </section>
  )
}
