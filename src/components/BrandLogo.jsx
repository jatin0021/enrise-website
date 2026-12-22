import enriseCapitalLogo from '../assets/enrise-capital-logo.webp'

export function BrandLogoIcon({ className = '', alt = '', decoding = 'async' }) {
  return (
    <img
      src={enriseCapitalLogo}
      alt={alt}
      width="440"
      height="590"
      decoding={decoding}
      className={className}
    />
  )
}
