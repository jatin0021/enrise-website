import { Link } from 'react-router-dom'
import globeEmblem from '../assets/feel-difference-globe.jpg'
import './FeelTheDifference.css'

export default function FeelTheDifference() {
  return (
    <section
      className="enrise-feel-diff"
      aria-labelledby="feel-difference-heading"
    >
      <div className="enrise-feel-diff__container">
        <div className="enrise-feel-diff__content">
          <span className="enrise-feel-diff__pill">WHY ENRISE GLOBAL MARKETS</span>

          <h2 id="feel-difference-heading" className="enrise-feel-diff__title">
            Feel the
            <br />
            Difference
          </h2>

          <p className="enrise-feel-diff__copy">
            Because trading should feel controlled not chaotic. Calm design,
            transparent conditions, and trader-first thinking combine to create an
            environment where confident decisions come naturally.
          </p>

          <Link to="/why-enrise" className="enrise-feel-diff__cta">
            Explore Why Enrise
          </Link>
        </div>

        <div className="enrise-feel-diff__visual">
          <img
            src={globeEmblem}
            alt="Global market growth emblem with globe and rising gold chart"
            className="enrise-feel-diff__img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
