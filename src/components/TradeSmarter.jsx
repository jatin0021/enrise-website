import Reveal from './Reveal'

export default function TradeSmarter() {
  return (
    <section
      id="why-enrise"
      className="w-full bg-[#f5f8fc] px-6 pt-[72px] pb-[86px] max-md:px-5 max-md:pt-9 max-md:pb-[72px]"
      aria-labelledby="trade-smarter-heading"
    >
      <Reveal className="w-full max-w-[820px] mx-auto text-left">
        <h2
          id="trade-smarter-heading"
          className="m-0 mb-[26px] text-[clamp(32px,3.35vw,48px)] font-medium leading-[1.15] tracking-[-0.02em] text-[#1664ff] max-md:mb-[18px]"
        >
          Trade Smarter. Achieve More.
        </h2>

        <p className="m-0 text-[clamp(15.5px,1.32vw,19px)] font-normal leading-[1.68] text-[#1e2430] max-md:leading-[1.62]">
          At Enrise Global Markets, we provide a secure and technology-driven trading
          environment built to meet the demands of today&apos;s global financial markets.
          With fast execution, reliable infrastructure, and institutional-grade liquidity, our
          platform equips traders with the confidence and tools needed to seize every
          market opportunity. Whether you&apos;re new to trading or an experienced
          professional, Enrise delivers a seamless trading experience designed for long-term
          success.
        </p>
      </Reveal>
    </section>
  )
}
