import { Link } from 'react-router-dom'
import heroBg from '../assets/hero-bg.jpg'
import './Hero.css'

function CandlestickIcon() {
  return (
    <svg
      className="enrise-hero__eyebrow-icon"
      width="12"
      height="12"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 1.5V12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="2.6" y="3.8" width="2.8" height="6" rx="0.8" fill="currentColor" />
      <path
        d="M10 1.5V12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="8.6" y="5.2" width="2.8" height="4.8" rx="0.8" fill="currentColor" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="enrise-hero" aria-label="Hero">
      <div className="enrise-hero__backdrop" aria-hidden="true">
        <img
          src={heroBg}
          alt=""
          className="enrise-hero__bg-image"
        />
        <div className="enrise-hero__top-fade" />
      </div>

      <div className="enrise-hero__container">
        <div className="enrise-hero__content">
          <p className="enrise-hero__eyebrow">
            <CandlestickIcon />
            <span>WELCOME TO ENRISE GLOBAL MARKETS</span>
          </p>

          <h1 className="enrise-hero__title">
            Trade Globally
            <br />
            Without Borders
          </h1>

          <p className="enrise-hero__subtitle">
            Trade global markets in a calm, secure, and powerful environment built{' '}
            <br className="enrise-hero__subtitle-break" />
            for clarity, control, and lightning-fast execution.
          </p>

          <div className="enrise-hero__actions">
            <Link to="/open-account" className="enrise-hero__btn enrise-hero__btn--primary">
              Open Account
            </Link>
            <Link to="/try-demo" className="enrise-hero__btn enrise-hero__btn--secondary">
              Try a Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
