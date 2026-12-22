import monitorScene from '../assets/monitor-scene.webp'
import bentoTiles from '../assets/bento-tiles.webp'
import { BrandLogoIcon } from './BrandLogo'
import Reveal from './Reveal'

function MiniChevron() {
  return (
    <svg
      className="w-[0.95cqw] h-[0.95cqw]"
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
      className="w-full bg-[linear-gradient(180deg,#b8d3f2_0%,#c8def6_55%,#d6e6f8_100%)] overflow-hidden"
      aria-label="A Clear Path to Global Markets"
    >
      <Reveal className="relative w-full aspect-video mx-auto overflow-hidden">
        <img
          src={monitorScene}
          alt="Desktop display showcasing ENRISE Global Markets platform"
          width="1200"
          height="675"
          decoding="async"
          className="w-full h-full block object-cover select-none pointer-events-none"
          loading="lazy"
        />

        <div className="absolute top-[17.55%] left-[24.28%] w-[51.44%] h-[52.35%] bg-[#f9fafc] rounded-[2px] overflow-hidden flex flex-col [container-type:inline-size]">
          <div className="w-full h-[7.4cqw] px-[3.2cqw] bg-white border-b border-[#eef1f5] flex items-center justify-between gap-[1.5cqw] shrink-0">
            <div className="inline-flex items-center gap-[0.8cqw] shrink-0">
              <BrandLogoIcon className="h-[3.1cqw] w-auto object-contain block" alt="ENRISE CAPITAL" />
            </div>

            <div className="flex items-center gap-[1.9cqw]">
              <span className="inline-flex items-center gap-[0.3cqw] text-[1.08cqw] font-medium text-[#111827] whitespace-nowrap">
                Home
              </span>
              <span className="inline-flex items-center gap-[0.3cqw] text-[1.08cqw] font-medium text-[#1664ff] whitespace-nowrap">
                Why Enrise
              </span>
              <span className="inline-flex items-center gap-[0.3cqw] text-[1.08cqw] font-medium text-[#111827] whitespace-nowrap">
                About <MiniChevron />
              </span>
              <span className="inline-flex items-center gap-[0.3cqw] text-[1.08cqw] font-medium text-[#111827] whitespace-nowrap">
                Markets <MiniChevron />
              </span>
              <span className="inline-flex items-center gap-[0.3cqw] text-[1.08cqw] font-medium text-[#111827] whitespace-nowrap">
                Trading Platforms <MiniChevron />
              </span>
            </div>

            <div className="flex items-center gap-[0.8cqw] shrink-0">
              <span className="inline-flex items-center justify-center h-[2.9cqw] px-[1.4cqw] rounded-[0.55cqw] text-[1cqw] font-semibold leading-none whitespace-nowrap bg-[var(--enrise-btn-red)] text-white border border-[var(--enrise-btn-red)]">
                Try Demo
              </span>
              <span className="inline-flex items-center justify-center h-[2.9cqw] px-[1.4cqw] rounded-[0.55cqw] text-[1cqw] font-semibold leading-none whitespace-nowrap bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)]">
                Open Account
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 pt-[4.8cqw] px-[4cqw] pb-0 flex flex-col items-center text-center relative overflow-hidden">
            <h2 className="m-0 mb-[1.6cqw] text-[4.55cqw] font-extrabold leading-[1.07] tracking-[-0.025em] text-[#0f141c]">
              A Clear Path
              <br />
              to Global Markets
            </h2>

            <p className="m-0 max-w-[44cqw] text-[1.24cqw] font-normal leading-[1.55] text-[#4b5563]">
              Access a wide range of trading instruments through a single,
              streamlined environment designed for focus and control.
            </p>

            <div className="flex-1 w-full min-h-0 flex items-end justify-center mt-[1.2cqw]">
              <img
                src={bentoTiles}
                alt="Modular trading instrument tiles"
                width="960"
                height="540"
                decoding="async"
                className="w-[68%] max-h-full object-contain object-bottom mix-blend-multiply translate-y-[10%] select-none"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
