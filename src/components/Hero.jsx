import heroBg from '../assets/hero-bg.webp'
import { CRM_PORTAL_URL } from '../data/enriseData'

function CandlestickIcon() {
  return (
    <svg
      className="shrink-0 text-[#1664ff]"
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
    <section
      id="home"
      className="relative w-full min-h-[clamp(640px,56vw,860px)] overflow-hidden bg-[linear-gradient(180deg,#ecf2f9_0%,#f5f8fc_48%,#ffffff_100%)] flex flex-col items-center max-[1024px]:min-h-[clamp(560px,74vw,720px)] max-sm:min-h-[540px]"
      aria-label="Hero"
    >
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={heroBg}
          alt=""
          width="1344"
          height="756"
          fetchPriority="high"
          decoding="sync"
          className="absolute left-1/2 bottom-0 -translate-x-1/2 w-full min-w-[1120px] max-w-none h-auto block object-cover object-bottom select-none max-[1024px]:min-w-[920px] max-sm:min-w-[680px]"
        />
        <div className="absolute top-0 left-0 right-0 h-[36%] bg-[linear-gradient(180deg,rgba(238,243,250,0.92)_0%,rgba(241,246,252,0.45)_55%,rgba(241,246,252,0)_100%)]" />
      </div>

      <div className="relative z-[1] w-full max-w-[1280px] mx-auto pt-[clamp(56px,6.2vw,94px)] px-6 pb-0 flex justify-center max-sm:pt-[46px] max-sm:px-[18px] max-sm:pb-0">
        <div className="max-w-[720px] text-center flex flex-col items-center">
          <p className="m-0 inline-flex items-center justify-center gap-[7px] text-[11px] font-bold tracking-[0.08em] leading-[1.2] text-[#1664ff] uppercase max-sm:text-[10px] max-sm:tracking-[0.07em]">
            <CandlestickIcon />
            <span>WELCOME TO ENRISE GLOBAL MARKETS</span>
          </p>

          <h1 className="mt-[14px] mb-[18px] mx-0 text-[clamp(38px,4.75vw,66px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#11151c] max-sm:mt-3 max-sm:mb-[14px] max-sm:text-[36px]">
            Trade Globally
            <br />
            Without Borders
          </h1>

          <p className="m-0 mb-7 max-w-[540px] text-[15px] font-medium leading-[1.55] text-[#4b5563] max-sm:text-[14px] max-sm:mb-[22px]">
            Trade global markets in a calm, secure, and powerful environment built{' '}
            <br className="max-sm:hidden" />
            for clarity, control, and lightning-fast execution.
          </p>

          <div className="inline-flex items-center justify-center gap-3 flex-wrap max-sm:w-full max-sm:max-w-[320px]">
            <a
              href={CRM_PORTAL_URL}
              rel="noopener"
              className="inline-flex items-center justify-center h-11 px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap transition-[background-color,border-color,box-shadow,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-green)] text-white border border-[var(--enrise-btn-green)] shadow-[0_4px_14px_var(--enrise-btn-green-shadow)] hover:bg-[var(--enrise-btn-green-hover)] hover:border-[var(--enrise-btn-green-hover)] active:scale-[0.985] max-sm:flex-1 max-sm:px-[18px]"
            >
              Open Account
            </a>
            <a
              href={CRM_PORTAL_URL}
              rel="noopener"
              className="inline-flex items-center justify-center h-11 px-6 rounded-lg text-[13.5px] font-semibold leading-none no-underline whitespace-nowrap transition-[background-color,border-color,box-shadow,transform] duration-[150ms] ease-out bg-[var(--enrise-btn-red)] text-white border border-[var(--enrise-btn-red)] shadow-[0_4px_14px_var(--enrise-btn-red-shadow)] hover:bg-[var(--enrise-btn-red-hover)] hover:border-[var(--enrise-btn-red-hover)] active:scale-[0.985] max-sm:flex-1 max-sm:px-[18px]"
            >
              Try a Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
