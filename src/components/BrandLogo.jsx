import enriseCapitalLogo from '../assets/enrise-capital-logo.png'

export function BrandLogoIcon({ className = '', alt = '' }) {
  return (
    <img
      src={enriseCapitalLogo}
      alt={alt}
      className={className}
    />
  )
}
