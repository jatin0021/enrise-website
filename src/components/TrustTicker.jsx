const TRUST_ITEMS = [
  'Secure infrastructure',
  'Transparent policies',
  'Responsible risk management',
]

function CheckIcon() {
  return (
    <svg
      className="shrink-0"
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
    <div className="flex items-center shrink-0">
      {TRUST_ITEMS.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center gap-2 pl-[26px] text-[13px] font-medium text-[#111827] whitespace-nowrap"
        >
          <CheckIcon />
          <span>{item}</span>
          <span
            className="inline-block w-px h-4 ml-[18px] bg-[#e5e7eb]"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  )
}

export default function TrustTicker() {
  return (
    <div
      className="group w-full h-[54px] bg-white border-t border-b border-[#edf1f7] overflow-hidden flex items-center"
      aria-label="Platform Trust Highlights"
    >
      <div className="flex items-center w-max animate-[enrise-marquee_28s_linear_infinite] group-hover:[animation-play-state:paused]">
        <TickerGroup keyPrefix="a" />
        <TickerGroup keyPrefix="b" />
        <TickerGroup keyPrefix="c" />
        <TickerGroup keyPrefix="d" />
      </div>
    </div>
  )
}
