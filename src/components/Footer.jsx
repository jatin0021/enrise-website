import { Link } from 'react-router-dom'
import './Footer.css'

const FOOTER_COLUMNS = [
  {
    heading: 'ENRISE',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Why Enrise', to: '/why-enrise' },
      { label: 'Partnerships', to: '/about/global-presence' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQs', to: '/contact' },
    ],
  },
  {
    heading: 'MARKETS',
    links: [
      { label: 'Forex', to: '/markets/forex' },
      { label: 'Indices', to: '/markets/indices' },
      { label: 'Cryptocurrencies', to: '/markets/crypto' },
      { label: 'Commodities', to: '/markets/commodities' },
      { label: 'Stocks', to: '/markets/shares' },
      { label: 'ETFs', to: '/markets/etfs' },
    ],
  },
  {
    heading: 'TRADING & PLATFORMS',
    links: [
      { label: 'Trading Solutions', to: '/platforms/mt5' },
      { label: 'Copy Trading', to: '/platforms/mt5' },
      { label: 'PAAM Trading', to: '/platforms/mt4' },
      { label: 'MAM Trading', to: '/platforms/mt4' },
      { label: 'Bot Trading', to: '/platforms/webtrader' },
      { label: 'Account Types', to: '/open-account' },
      { label: 'Trading Conditions', to: '/why-enrise' },
    ],
  },
  {
    heading: 'SUPPORT & EDUCATION',
    links: [
      { label: 'Education', to: '/why-enrise' },
      { label: 'Events & Webinars', to: '/about/global-presence' },
      { label: 'E-Books', to: '/try-demo' },
      { label: 'Guides', to: '/platforms/webtrader' },
      { label: 'Blogs', to: '/about' },
    ],
  },
  {
    heading: 'LEGAL',
    links: [
      { label: 'Risk Disclosure', to: '/about/regulation' },
      { label: 'Privacy Policy', to: '/about/regulation' },
      { label: 'Terms and Conditions', to: '/about/regulation' },
      { label: 'Beware of Fraud', to: '/about/regulation' },
      { label: 'Complaints Handling Procedure', to: '/contact' },
    ],
  },
]

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21V12.8H16.2L16.6 9.6H13.5V7.5C13.5 6.6 13.8 5.9 15.1 5.9H16.8V3.1C16.5 3.1 15.5 3 14.3 3C11.9 3 10.2 4.5 10.2 7.2V9.6H7.5V12.8H10.2V21H13.5Z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.2 8.2C21 7.3 20.3 6.6 19.4 6.4C17.8 6 12 6 12 6C12 6 6.2 6 4.6 6.4C3.7 6.6 3 7.3 2.8 8.2C2.4 9.8 2.4 12 2.4 12C2.4 12 2.4 14.2 2.8 15.8C3 16.7 3.7 17.4 4.6 17.6C6.2 18 12 18 12 18C12 18 17.8 18 19.4 17.6C20.3 17.4 21 16.7 21.2 15.8C21.6 14.2 21.6 12 21.6 12C21.6 12 21.6 9.8 21.2 8.2ZM10.1 14.6V9.4L14.8 12L10.1 14.6Z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C7.03 3 3 6.94 3 11.8C3 13.48 3.49 15.05 4.33 16.38L3.12 20.88L7.76 19.68C9.03 20.39 10.47 20.8 12 20.8C16.97 20.8 21 16.86 21 12C21 7.14 16.97 3 12 3ZM16.8 15.46C16.6 16.02 15.66 16.52 15.17 16.59C14.74 16.65 14.2 16.68 13.61 16.49C13.24 16.37 12.76 16.21 12.16 15.95C9.61 14.85 7.95 12.26 7.82 12.09C7.69 11.92 6.78 10.71 6.78 9.46C6.78 8.21 7.43 7.6 7.66 7.35C7.89 7.1 8.16 7.04 8.33 7.04C8.5 7.04 8.67 7.04 8.82 7.05C8.98 7.06 9.19 6.99 9.4 7.49C9.61 8 10.12 9.25 10.19 9.38C10.26 9.51 10.3 9.67 10.21 9.84C10.12 10.01 10.08 10.12 9.95 10.27C9.82 10.42 9.67 10.61 9.56 10.72C9.43 10.85 9.29 10.99 9.45 11.26C9.61 11.53 10.15 12.41 10.96 13.13C12 14.06 12.88 14.35 13.15 14.48C13.42 14.61 13.58 14.59 13.74 14.41C13.9 14.23 14.42 13.61 14.6 13.34C14.78 13.07 14.96 13.11 15.21 13.2C15.46 13.29 16.79 13.94 17.06 14.08C17.33 14.22 17.51 14.28 17.58 14.4C17.65 14.52 17.65 15.08 16.8 15.46Z" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.66 4.44L3.48 11.07C2.31 11.54 2.32 12.19 3.27 12.48L7.68 13.86L17.88 7.42C18.36 7.13 18.8 7.29 18.44 7.61L10.18 15.06L9.88 19.56C10.32 19.56 10.52 19.36 10.77 19.12L12.91 17.04L17.36 20.33C18.18 20.78 18.77 20.55 18.97 19.57L21.89 5.81C22.19 4.61 21.43 4.07 20.66 4.44Z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#facebook', icon: FacebookIcon },
  { label: 'YouTube', href: '#youtube', icon: YouTubeIcon },
  { label: 'X', href: '#x', icon: XIcon },
  { label: 'WhatsApp', href: '#whatsapp', icon: WhatsAppIcon },
  { label: 'Telegram', href: '#telegram', icon: TelegramIcon },
]

export default function Footer() {
  return (
    <footer className="enrise-footer" aria-label="Footer">
      <div className="enrise-footer__container">
        <div className="enrise-footer__top">
          <div className="enrise-footer__columns">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="enrise-footer__col">
                <h3 className="enrise-footer__col-heading">{col.heading}</h3>
                <ul className="enrise-footer__list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="enrise-footer__link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="enrise-footer__social-col">
            <p className="enrise-footer__social-heading">
              Follow For
              <br />
              The Latest Updates.
            </p>
            <div className="enrise-footer__social-list">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    className="enrise-footer__social-btn"
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <hr className="enrise-footer__divider" />

        <div className="enrise-footer__disclosures">
          <div className="enrise-footer__disclosure-block">
            <h4 className="enrise-footer__disclosure-title">COMPANY &amp; REGULATION</h4>
            <p>
              Enrise Global Markets Ltd is regulated by the [Regulatory Authority] of
              [Jurisdiction] and operates under an Investment Dealer / Brokerage License
              (No. [License Number]).
            </p>
            <p>
              The company&apos;s registered office is located at [Registered Office Address].
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a
                href="mailto:info@enriseglobalmarkets.com"
                className="enrise-footer__email"
              >
                info@enriseglobalmarkets.com
              </a>
            </p>
            <p>
              Enrise Global Markets Financial Consultancy L.L.C, a [Country]-based entity,
              is regulated by the [Local Regulatory Authority] under license number [License
              Number] for the activity of Introduction and Promotion.
            </p>
            <p>
              It acts as an affiliate partner of Enrise Global Markets Ltd and its
              associated entities.
            </p>
          </div>

          <div className="enrise-footer__disclosure-block enrise-footer__disclosure-block--risk">
            <h4 className="enrise-footer__disclosure-title">RISK WARNING</h4>
            <p>
              Trading in Foreign Exchange (Forex, FX) and Contracts for Difference (CFDs)
              on currencies, commodities, indices, and equities involves a high level of
              risk and may not be suitable for all investors. These products are traded on
              margin and involve leverage, which can significantly increase both profits
              and losses.
            </p>
            <p>
              As a result, you may lose more than your initial investment, and market
              volatility can lead to rapid changes in account balances. Before trading with
              Enrise Global Markets Ltd, you should carefully assess your investment
              objectives, financial situation, level of experience, and risk tolerance.
            </p>
            <p>
              Trading leveraged products carries substantial risk, including the potential
              loss of all invested capital. Only trade if you fully understand how margin
              trading works, the impact of market volatility, and the risks involved.
            </p>
          </div>

          <div className="enrise-footer__disclosure-block">
            <h4 className="enrise-footer__disclosure-title">PROFESSIONAL ADVICE</h4>
            <p>
              We strongly recommend seeking independent financial or professional advice if
              you are unsure whether these trading activities are suitable for your
              circumstances.
            </p>
            <p>
              You should not trade leveraged products unless you are fully prepared to
              accept the associated risks.
            </p>
            <p>For more information, please refer to our Risk Disclosure Notice.</p>
          </div>

          <div className="enrise-footer__disclosure-block">
            <h4 className="enrise-footer__disclosure-title">REGIONAL RESTRICTIONS</h4>
            <p>Our services are not available to residents of the following regions:</p>
            <p>
              United States of America, Canada, Japan, China, North Korea, Iran, and any
              other jurisdictions where such services would be contrary to local laws,
              regulations, or international sanctions.
            </p>
          </div>
        </div>

        <div className="enrise-footer__watermark" aria-hidden="true">
          ENRISE
        </div>
      </div>

      <div className="enrise-footer__bottom">
        <p className="enrise-footer__copyright">
          <strong>COPYRIGHT © 2026 ENRISE GLOBAL MARKETS.</strong>{' '}
          <span>ALL RIGHTS RESERVED.</span>
        </p>
      </div>
    </footer>
  )
}
