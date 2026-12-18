import { BrandLogoIcon } from './BrandLogo'
import './BrandShowcase.css'

export default function BrandShowcase() {
  return (
    <section className="enrise-brand-showcase" aria-label="ENRISE CAPITAL">
      <div className="enrise-brand-showcase__card">
        <div className="enrise-brand-showcase__lockup">
          <BrandLogoIcon
            className="enrise-brand-showcase__icon"
            alt="ENRISE CAPITAL"
          />
        </div>
      </div>
    </section>
  )
}
