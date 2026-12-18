import './TrustTicker.css'

const TRUST_ITEMS = [
  'Secure infrastructure',
  'Transparent policies',
  'Responsible risk management',
]

function CheckIcon() {
  return (
    <svg
      className="enrise-ticker__check"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="#1664FF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function TickerGroup({ keyPrefix }) {
  return (
    <div className="enrise-ticker__group">
      {TRUST_ITEMS.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="enrise-ticker__item">
          <CheckIcon />
          <span>{item}</span>
          <span className="enrise-ticker__divider" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function TrustTicker() {
  return (
    <div className="enrise-ticker" aria-label="Platform Trust Highlights">
      <div className="enrise-ticker__track">
        <TickerGroup keyPrefix="a" />
        <TickerGroup keyPrefix="b" />
        <TickerGroup keyPrefix="c" />
        <TickerGroup keyPrefix="d" />
      </div>
    </div>
  )
}
