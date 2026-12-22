import { Link } from 'react-router-dom'
import globeEmblem from '../assets/feel-difference-globe.webp'
import Reveal from './Reveal'

export default function FeelTheDifference() {
  return (
    <section
      className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f9f6fa_45%,#f5f8fc_100%)] px-8 py-[86px] max-[900px]:px-5 max-[900px]:py-16"
      aria-labelledby="feel-difference-heading"
    >
      <div className="w-full max-w-[1280px] mx-auto grid grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-12 items-center max-[900px]:grid-cols-1 max-[900px]:gap-9">
        <Reveal className="flex flex-col items-start text-left">
          <span className="inline-flex items-center px-[14px] py-[6px] mb-[18px] bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] rounded-full text-[10.5px] font-bold leading-none tracking-[0.06em] uppercase">
            WHY ENRISE GLOBAL MARKETS
          </span>

          <h2
            id="feel-difference-heading"
            className="m-0 mb-[18px] text-[clamp(36px,4.1vw,56px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#0b0f19]"
          >
            Feel the
            <br />
            Difference
          </h2>

          <p className="m-0 mb-[26px] max-w-[440px] text-[13.5px] font-normal leading-[1.56] text-[#374151]">
            Because trading should feel controlled not chaotic. Calm design,
            transparent conditions, and trader-first thinking combine to create an
            environment where confident decisions come naturally.
          </p>

          <Link
            to="/why-enrise"
            className="inline-flex items-center justify-center h-10 px-[22px] bg-[var(--enrise-btn-green)] text-white rounded-[6px] text-[13px] font-semibold leading-none no-underline whitespace-nowrap shadow-[0_4px_12px_var(--enrise-btn-green-shadow)] transition-[background-color,transform] duration-[150ms] ease-out hover:bg-[var(--enrise-btn-green-hover)] active:scale-[0.985]"
          >
            Explore Why Enrise
          </Link>
        </Reveal>

        <Reveal delay={80} className="flex items-center justify-center">
          <img
            src={globeEmblem}
            alt="Global market growth emblem with globe and rising gold chart"
            width="820"
            height="820"
            decoding="async"
            className="w-full max-w-[410px] h-auto block mix-blend-multiply select-none max-[900px]:max-w-[320px]"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  )
}
