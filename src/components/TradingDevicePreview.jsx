import { useState } from 'react'
import monitorScene from '../assets/monitor-scene.webp'
import { BrandLogoIcon } from './BrandLogo'

const CHART_SERIES = {
  '15M': {
    candles: [
      { x: 16, o: 112, c: 102, h: 96, l: 118, up: true },
      { x: 34, o: 102, c: 108, h: 98, l: 114, up: false },
      { x: 52, o: 108, c: 94, h: 88, l: 112, up: true },
      { x: 70, o: 94, c: 84, h: 78, l: 99, up: true },
      { x: 88, o: 84, c: 92, h: 80, l: 98, up: false },
      { x: 106, o: 92, c: 76, h: 70, l: 96, up: true },
      { x: 124, o: 76, c: 68, h: 61, l: 82, up: true },
      { x: 142, o: 68, c: 75, h: 63, l: 81, up: false },
      { x: 160, o: 75, c: 58, h: 52, l: 79, up: true },
      { x: 178, o: 58, c: 48, h: 41, l: 64, up: true },
      { x: 196, o: 48, c: 55, h: 44, l: 60, up: false },
      { x: 214, o: 55, c: 38, h: 32, l: 59, up: true },
      { x: 232, o: 38, c: 30, h: 24, l: 44, up: true },
    ],
    line: 'M16 106 C50 98, 86 86, 124 72 C162 60, 196 48, 232 30',
    area: 'M16 106 C50 98, 86 86, 124 72 C162 60, 196 48, 232 30 L232 134 L16 134 Z',
  },
  '1H': {
    candles: [
      { x: 16, o: 118, c: 106, h: 100, l: 124, up: true },
      { x: 34, o: 106, c: 96, h: 90, l: 112, up: true },
      { x: 52, o: 96, c: 104, h: 92, l: 110, up: false },
      { x: 70, o: 104, c: 88, h: 82, l: 108, up: true },
      { x: 88, o: 88, c: 74, h: 68, l: 93, up: true },
      { x: 106, o: 74, c: 82, h: 70, l: 88, up: false },
      { x: 124, o: 82, c: 64, h: 58, l: 86, up: true },
      { x: 142, o: 64, c: 54, h: 48, l: 69, up: true },
      { x: 160, o: 54, c: 61, h: 50, l: 66, up: false },
      { x: 178, o: 61, c: 44, h: 38, l: 65, up: true },
      { x: 196, o: 44, c: 34, h: 28, l: 49, up: true },
      { x: 214, o: 34, c: 41, h: 30, l: 46, up: false },
      { x: 232, o: 41, c: 25, h: 18, l: 45, up: true },
    ],
    line: 'M16 110 C54 96, 90 80, 124 68 C160 54, 198 38, 232 25',
    area: 'M16 110 C54 96, 90 80, 124 68 C160 54, 198 38, 232 25 L232 134 L16 134 Z',
  },
  '4H': {
    candles: [
      { x: 16, o: 96, c: 108, h: 90, l: 115, up: false },
      { x: 34, o: 108, c: 94, h: 88, l: 112, up: true },
      { x: 52, o: 94, c: 82, h: 76, l: 99, up: true },
      { x: 70, o: 82, c: 89, h: 77, l: 95, up: false },
      { x: 88, o: 89, c: 72, h: 66, l: 93, up: true },
      { x: 106, o: 72, c: 60, h: 54, l: 77, up: true },
      { x: 124, o: 60, c: 68, h: 56, l: 74, up: false },
      { x: 142, o: 68, c: 50, h: 44, l: 72, up: true },
      { x: 160, o: 50, c: 42, h: 36, l: 55, up: true },
      { x: 178, o: 42, c: 51, h: 38, l: 57, up: false },
      { x: 196, o: 51, c: 36, h: 30, l: 54, up: true },
      { x: 214, o: 36, c: 28, h: 22, l: 42, up: true },
      { x: 232, o: 28, c: 22, h: 16, l: 34, up: true },
    ],
    line: 'M16 102 C54 88, 92 74, 128 60 C166 46, 198 34, 232 22',
    area: 'M16 102 C54 88, 92 74, 128 60 C166 46, 198 34, 232 22 L232 134 L16 134 Z',
  },
  '1D': {
    candles: [
      { x: 16, o: 116, c: 102, h: 96, l: 121, up: true },
      { x: 34, o: 102, c: 88, h: 82, l: 108, up: true },
      { x: 52, o: 88, c: 96, h: 84, l: 102, up: false },
      { x: 70, o: 96, c: 80, h: 74, l: 100, up: true },
      { x: 88, o: 80, c: 70, h: 63, l: 86, up: true },
      { x: 106, o: 70, c: 78, h: 66, l: 84, up: false },
      { x: 124, o: 78, c: 60, h: 53, l: 82, up: true },
      { x: 142, o: 60, c: 48, h: 41, l: 66, up: true },
      { x: 160, o: 48, c: 56, h: 44, l: 61, up: false },
      { x: 178, o: 56, c: 40, h: 33, l: 60, up: true },
      { x: 196, o: 40, c: 31, h: 24, l: 45, up: true },
      { x: 214, o: 31, c: 24, h: 18, l: 36, up: true },
      { x: 232, o: 24, c: 19, h: 14, l: 29, up: true },
    ],
    line: 'M16 108 C52 92, 92 76, 130 62 C168 46, 200 30, 232 19',
    area: 'M16 108 C52 92, 92 76, 130 62 C168 46, 200 30, 232 19 L232 134 L16 134 Z',
  },
}

const PLATFORM_PAIRS = {
  mt5: { symbol: 'XAU/USD', price: '2,642.33', change: '+1.18%', bid: '2,642.15', ask: '2,642.33' },
  mt4: { symbol: 'EUR/USD', price: '1.08420', change: '+0.48%', bid: '1.08415', ask: '1.08420' },
  webtrader: { symbol: 'NAS100', price: '21,146.0', change: '+0.94%', bid: '21,145.0', ask: '21,146.0' },
  mobile: { symbol: 'BTC/USD', price: '96,448.0', change: '+2.36%', bid: '96,420.0', ask: '96,448.0' },
}

const WATCHLIST = [
  { sym: 'EUR/USD', val: '1.0842', chg: '+0.48%' },
  { sym: 'XAU/USD', val: '2,642.3', chg: '+1.18%' },
  { sym: 'NAS100', val: '21,146', chg: '+0.94%' },
  { sym: 'BTC/USD', val: '96,448', chg: '+2.36%' },
]

function TradingGraphSvg({ timeframe, compact = false }) {
  const series = CHART_SERIES[timeframe] || CHART_SERIES['1H']
  const gradId = compact ? 'enriseChartAreaMobile' : 'enriseChartAreaDesktop'

  return (
    <svg
      className="w-full h-full block"
      viewBox="0 0 250 142"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1664FF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#1664FF" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Horizontal gridlines */}
      {[26, 54, 82, 110].map((y) => (
        <line
          key={y}
          x1="8"
          y1={y}
          x2="244"
          y2={y}
          stroke="#E5ECF6"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
      ))}

      {/* Area fill + Trend Line */}
      <path d={series.area} fill={`url(#${gradId})`} />
      <path
        d={series.line}
        fill="none"
        stroke="#1664FF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Volume Bars along bottom */}
      {series.candles.map((c, idx) => {
        const volHeight = 6 + ((idx * 7) % 14)
        return (
          <rect
            key={`vol-${c.x}`}
            x={c.x - 3.5}
            y={134 - volHeight}
            width="7"
            height={volHeight}
            rx="1"
            fill={c.up ? '#BFDBFE' : '#E2E8F0'}
            opacity="0.75"
          />
        )
      })}

      {/* Candlesticks */}
      {series.candles.map((c) => {
        const top = Math.min(c.o, c.c)
        const height = Math.max(4, Math.abs(c.c - c.o))
        const color = c.up ? '#1664FF' : '#EF4444'
        return (
          <g key={`c-${c.x}`}>
            <line
              x1={c.x}
              y1={c.h}
              x2={c.x}
              y2={c.l}
              stroke={color}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <rect
              x={c.x - 3.5}
              y={top}
              width="7"
              height={height}
              rx="1.2"
              fill={color}
            />
          </g>
        )
      })}

      {/* Current price marker */}
      <circle cx="232" cy={series.candles[series.candles.length - 1].c} r="3.2" fill="#1664FF" />
      <circle
        cx="232"
        cy={series.candles[series.candles.length - 1].c}
        r="6"
        fill="#1664FF"
        opacity="0.2"
      />
    </svg>
  )
}

export default function TradingDevicePreview({ platformId = 'mt5' }) {
  const [timeframe, setTimeframe] = useState('1H')
  const pair = PLATFORM_PAIRS[platformId] || PLATFORM_PAIRS.mt5

  if (platformId === 'mobile') {
    return (
      <div className="w-full flex items-center justify-center py-2 px-0">
        <div className="relative w-full max-w-[288px] bg-[linear-gradient(145deg,#1f2937_0%,#0b0f19_100%)] rounded-[38px] p-3 shadow-[0_24px_48px_rgba(15,23,42,0.18),inset_0_0_0_2px_rgba(255,255,255,0.12)]">
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 w-[78px] h-[18px] bg-[#0b0f19] rounded-full z-[3]"
            aria-hidden="true"
          />
          <div className="bg-[#f8fafd] rounded-[28px] pt-[14px] px-4 pb-4 flex flex-col gap-3 overflow-hidden">
            <div className="flex items-center justify-between text-[10.5px] font-bold text-[#111827] pt-0 px-1 pb-1">
              <span>9:41</span>
              <span className="opacity-0">ENRISE</span>
              <span>5G</span>
            </div>

            <div className="flex items-start justify-between text-left pt-[2px]">
              <div>
                <div className="text-[16px] font-extrabold text-[#0b0f19] leading-[1.15]">
                  {pair.symbol}
                </div>
                <div className="text-[10.5px] font-medium text-[#64748b] mt-[2px]">
                  Live Market Feed
                </div>
              </div>
              <div className="text-right">
                <div className="text-[16px] font-extrabold text-[#1664ff] leading-[1.15]">
                  {pair.price}
                </div>
                <span className="inline-block mt-[2px] py-[2px] px-[7px] rounded-full bg-[#e6f4ea] text-[#137333] text-[10px] font-bold">
                  {pair.change}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-[6px] bg-[#edf2fa] p-[3px] rounded-lg">
              {Object.keys(CHART_SERIES).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  className={`border-none py-[5px] px-0 rounded-[6px] text-[11px] font-semibold cursor-pointer ${
                    timeframe === tf
                      ? 'bg-white text-[var(--enrise-btn-green)] shadow-[0_1px_3px_rgba(15,23,42,0.08)]'
                      : 'bg-transparent text-[#64748b]'
                  }`}
                  onClick={() => setTimeframe(tf)}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="h-[156px] bg-white border border-[#e6edf7] rounded-xl pt-[10px] px-2 pb-[6px]">
              <TradingGraphSvg timeframe={timeframe} compact />
            </div>

            <div className="grid grid-cols-3 gap-2 bg-white border border-[#e6edf7] rounded-[10px] py-[9px] px-[10px] text-center tabular-nums [&_span]:block [&_span]:text-[10px] [&_span]:text-[#64748b] [&_span]:font-medium [&_strong]:block [&_strong]:text-[11.5px] [&_strong]:text-[#0b0f19] [&_strong]:font-bold [&_strong]:mt-[2px]">
              <div>
                <span>Spread</span>
                <strong>0.0</strong>
              </div>
              <div>
                <span>High</span>
                <strong>96,880</strong>
              </div>
              <div>
                <span>Low</span>
                <strong>94,120</strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[10px] py-[9px] px-2 flex flex-col items-center leading-[1.2] bg-[var(--enrise-btn-red)] border border-[var(--enrise-btn-red)] text-white [&_span]:text-[10px] [&_span]:font-bold [&_strong]:text-[12px] [&_strong]:font-bold [&_strong]:mt-[2px]">
                <span>SELL</span>
                <strong>{pair.bid}</strong>
              </div>
              <div className="rounded-[10px] py-[9px] px-2 flex flex-col items-center leading-[1.2] bg-[var(--enrise-btn-green)] border border-[var(--enrise-btn-green)] text-white [&_span]:text-[10px] [&_span]:font-bold [&_strong]:text-[12px] [&_strong]:font-bold [&_strong]:mt-[2px]">
                <span>BUY</span>
                <strong>{pair.ask}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full max-w-[560px] aspect-video rounded-xl overflow-hidden shadow-[0_16px_38px_rgba(20,60,130,0.1)]">
      <img
        src={monitorScene}
        alt="Desktop trading terminal with live candlestick graph"
        width="1200"
        height="675"
        loading="lazy"
        decoding="async"
        className="w-full h-full block object-cover select-none pointer-events-none"
      />

      <div className="absolute top-[17.55%] left-[24.28%] w-[51.44%] h-[52.35%] bg-[#f8fafd] rounded-[2px] overflow-hidden flex flex-col [container-type:inline-size]">
        {/* Top Terminal Bar */}
        <div className="h-[11cqw] px-[2.6cqw] bg-white border-b border-[#e6edf7] flex items-center justify-between gap-[1.5cqw] shrink-0">
          <div className="inline-flex items-center gap-[1cqw] text-[2.3cqw] font-extrabold text-[#0b0f19] tracking-[0.02em]">
            <BrandLogoIcon
              className="h-[4cqw] w-auto object-contain block"
              alt="ENRISE CAPITAL"
            />
          </div>

          <div className="inline-flex items-center gap-[1.4cqw] text-[2.2cqw]">
            <strong className="font-bold text-[#0b0f19]">{pair.symbol}</strong>
            <span className="font-semibold text-[#1664ff]">{pair.price}</span>
            <span className="py-[0.4cqw] px-[1.1cqw] rounded-full bg-[#e6f4ea] text-[#137333] text-[1.8cqw] font-bold">
              {pair.change}
            </span>
          </div>

          <div className="inline-flex items-center gap-[0.6cqw]">
            {Object.keys(CHART_SERIES).map((tf) => (
              <button
                key={tf}
                type="button"
                className={`border-none py-[0.6cqw] px-[1.1cqw] rounded-[0.7cqw] text-[1.8cqw] font-semibold cursor-pointer ${
                  timeframe === tf
                    ? 'bg-[var(--enrise-btn-green-soft)] text-[var(--enrise-btn-green)]'
                    : 'bg-transparent text-[#64748b]'
                }`}
                onClick={() => setTimeframe(tf)}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Main Terminal Workspace: Chart + Watchlist/Order Ticket */}
        <div className="flex-1 min-h-0 grid grid-cols-[1.65fr_0.95fr] gap-[1.6cqw] p-[1.8cqw]">
          <div className="relative bg-white border border-[#e6edf7] rounded-[1.2cqw] pt-[3.4cqw] px-[1.2cqw] pb-[1cqw] flex flex-col min-h-0">
            <div className="absolute top-[1.2cqw] left-[1.8cqw] flex gap-[1.6cqw] text-[1.7cqw] font-semibold text-[#64748b]">
              <span>EMA(20)</span>
              <span>Volume</span>
              <span>{timeframe}</span>
            </div>
            <TradingGraphSvg timeframe={timeframe} />
          </div>

          <aside className="bg-white border border-[#e6edf7] rounded-[1.2cqw] p-[1.6cqw] flex flex-col justify-between min-h-0">
            <div className="text-[1.9cqw] font-bold text-[#0b0f19] text-left mb-[1cqw]">
              Market Watch
            </div>
            <div className="flex flex-col gap-[1cqw]">
              {WATCHLIST.map((item) => (
                <div
                  key={item.sym}
                  className="grid grid-cols-[1.2fr_1fr_auto] items-center gap-[0.8cqw] text-[1.65cqw] text-left [&_span]:font-semibold [&_span]:text-[#1f2937] [&_strong]:font-semibold [&_strong]:text-[#0b0f19] [&_em]:not-italic [&_em]:font-semibold [&_em]:text-[#137333]"
                >
                  <span>{item.sym}</span>
                  <strong>{item.val}</strong>
                  <em>{item.chg}</em>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-[1cqw] mt-[1.2cqw]">
              <div className="py-[1.1cqw] px-[0.8cqw] rounded-[0.9cqw] flex flex-col items-center leading-[1.2] bg-[var(--enrise-btn-red)] border border-[var(--enrise-btn-red)] text-white [&_span]:text-[1.45cqw] [&_span]:font-bold [&_strong]:text-[1.75cqw] [&_strong]:font-bold">
                <span>SELL</span>
                <strong>{pair.bid}</strong>
              </div>
              <div className="py-[1.1cqw] px-[0.8cqw] rounded-[0.9cqw] flex flex-col items-center leading-[1.2] bg-[var(--enrise-btn-green)] border border-[var(--enrise-btn-green)] text-white [&_span]:text-[1.45cqw] [&_span]:font-bold [&_strong]:text-[1.75cqw] [&_strong]:font-bold">
                <span>BUY</span>
                <strong>{pair.ask}</strong>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
