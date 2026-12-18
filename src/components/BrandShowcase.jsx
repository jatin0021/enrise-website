import { BrandLogoIcon } from './BrandLogo'

export default function BrandShowcase() {
  return (
    <section
      className="w-full bg-[linear-gradient(180deg,#fef2f2_0%,#f7f4f9_26%,#f5f8fc_100%)] px-6 py-14 max-sm:px-4 max-sm:pt-9 max-sm:pb-12"
      aria-label="ENRISE CAPITAL"
    >
      <div className="w-full max-w-[1360px] min-h-[clamp(260px,34vw,460px)] mx-auto px-6 py-12 bg-white border border-[#e6ebf3] rounded-[10px] flex items-center justify-center max-sm:min-h-[240px] max-sm:px-4 max-sm:py-9">
        <div className="inline-flex items-center gap-[clamp(14px,1.8vw,24px)]">
          <BrandLogoIcon
            className="w-[clamp(140px,16vw,220px)] h-auto block object-contain shrink-0"
            alt="ENRISE CAPITAL"
          />
        </div>
      </div>
    </section>
  )
}
