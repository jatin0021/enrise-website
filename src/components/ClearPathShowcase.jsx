import monitorScene from '../assets/monitor-scene.jpg'
import bentoTiles from '../assets/bento-tiles.jpg'
import { BrandLogoIcon } from './BrandLogo'
import './ClearPathShowcase.css'

function MiniChevron() {
  return (
    <svg
      className="enrise-mini-chevron"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ClearPathShowcase() {
  return (
    <section
      className="enrise-clear-path"
      aria-label="A Clear Path to Global Markets"
    >
      <div className="enrise-clear-path__stage">
        <img
          src={monitorScene}
          alt="Desktop display showcasing ENRISE Global Markets platform"
          className="enrise-clear-path__monitor-img"
          loading="lazy"
        />

        <div className="enrise-monitor-screen">
          <div className="enrise-mini-nav">
            <div className="enrise-mini-brand">
              <BrandLogoIcon className="enrise-mini-brand__icon" alt="ENRISE CAPITAL" />
            </div>

            <div className="enrise-mini-links">
              <span className="enrise-mini-link">Home</span>
              <span className="enrise-mini-link enrise-mini-link--active">
                Why Enrise
              </span>
              <span className="enrise-mini-link">
                About <MiniChevron />
              </span>
              <span className="enrise-mini-link">
                Markets <MiniChevron />
              </span>
              <span className="enrise-mini-link">
                Trading Platforms <MiniChevron />
              </span>
            </div>

            <div className="enrise-mini-actions">
              <span className="enrise-mini-btn enrise-mini-btn--demo">
                Try Demo
              </span>
              <span className="enrise-mini-btn enrise-mini-btn--open">
                Open Account
              </span>
            </div>
          </div>

          <div className="enrise-monitor-body">
            <h2 className="enrise-monitor-title">
              A Clear Path
              <br />
              to Global Markets
            </h2>

            <p className="enrise-monitor-subtitle">
              Access a wide range of trading instruments through a single,
              streamlined environment designed for focus and control.
            </p>

            <div className="enrise-monitor-visual">
              <img
                src={bentoTiles}
                alt="Modular trading instrument tiles"
                className="enrise-monitor-tiles"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
