import darkCoinsFan from '../assets/dark-coins-fan.webp'
import { CRM_PORTAL_URL } from '../data/enriseData'
import Reveal from './Reveal'

export default function FindYourTrading() {
  return (
    <section
      className="relative w-full bg-[linear-gradient(180deg,#0e408d_0%,#092d67_30%,#041531_64%,#020710_100%)] pt-[84px] overflow-hidden flex flex-col items-center max-md:pt-16"
      aria-labelledby="find-trading-heading"
    >
      <Reveal className="relative z-[2] max-w-[680px] px-6 text-center flex flex-col items-center">
        <h2
          id="find-trading-heading"
          className="m-0 mb-[14px] text-[clamp(34px,3.8vw,52px)] font-bold leading-[1.09] tracking-[-0.025em] text-white"
        >
          Find Your
          <br />
          Trading Enrise
        </h2>

        <p className="m-0 mb-[26px] text-[13.5px] font-normal leading-[1.5] text-[#cbd5e1]">
          Start trading with clarity, confidence, and control.
        </p>

        <div className="inline-flex items-center justify-center gap-[10px] flex-wrap">
          <a
            href={CRM_PORTAL_URL}
            rel="noopener"
            className="inline-flex items-center justify-center h-10 px-[22px] rounded-[6px] text-[13px] font-semibold leading-none no-underline whitespace-nowrap transition-[background-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white shadow-[0_4px_14px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] active:scale-[0.985]"
          >
            Open Account
          </a>
          <a
            href={CRM_PORTAL_URL}
            rel="noopener"
            className="inline-flex items-center justify-center h-10 px-[22px] rounded-[6px] text-[13px] font-semibold leading-none no-underline whitespace-nowrap transition-[background-color,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-red)] text-white shadow-[0_4px_14px_var(--enrise-btn-red-shadow)] hover:bg-[var(--enrise-btn-red-hover)] active:scale-[0.985]"
          >
            Try a Demo
          </a>
        </div>
      </Reveal>

      <Reveal delay={80} className="relative z-[1] w-full max-w-[960px] -mt-4 flex justify-center overflow-hidden [-webkit-mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_20%,#000000_38%,#000000_100%)] [mask-image:linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_20%,#000000_38%,#000000_100%)] max-md:mt-2">
        <img
          src={darkCoinsFan}
          alt="Metallic dark trading instrument coins"
          width="960"
          height="540"
          decoding="async"
          className="w-full h-auto block mix-blend-lighten translate-y-[11%] select-none max-md:w-[118%] max-md:max-w-none max-md:translate-y-[10%]"
          loading="lazy"
        />
      </Reveal>
    </section>
  )
}
