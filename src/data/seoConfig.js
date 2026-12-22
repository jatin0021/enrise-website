import {
  CONTACT_FAQS,
  CRM_PORTAL_URL,
  MARKETS_DATA,
  PLATFORMS_DATA,
  SITE_URL,
  SOCIAL_PROFILES,
} from './enriseData'

const SITE_NAME = 'Enrise Capital'
const LEGAL_NAME = 'Enrise Global Markets Ltd'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

function buildOrganizationSchema() {
  const sameAs = Object.values(SOCIAL_PROFILES).filter(Boolean)
  const org = {
    '@type': ['Organization', 'FinancialService'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: LEGAL_NAME,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/enrise-logo.png`,
      width: 192,
      height: 192,
    },
    image: DEFAULT_IMAGE,
    email: 'info@enriseglobalmarkets.com',
    description:
      'Multi-asset global brokerage offering Forex, Indices, Commodities, ETFs, Shares, and Cryptocurrencies via MT5, MT4, WebTrader, and Mobile.',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'info@enriseglobalmarkets.com',
        availableLanguage: ['English'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'partners@enriseglobalmarkets.com',
        availableLanguage: ['English'],
      },
    ],
    potentialAction: {
      '@type': 'Action',
      name: 'Client Portal',
      target: CRM_PORTAL_URL,
    },
  }

  if (sameAs.length > 0) {
    org.sameAs = sameAs
  }

  return org
}

function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: `${SITE_URL}${item.to}`,
    })),
  }
}

export function getSeoForRoute(pathname) {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  if (cleanPath === '/') {
    return {
      title: 'Enrise Capital | Global Multi-Asset Trading & Markets',
      description:
        'Trade Forex, Indices, Commodities, ETFs, Global Shares, and Cryptocurrencies on MT5, MT4, WebTrader, and Mobile with sub-20ms execution and spreads from 0.0 pips.',
      keywords:
        'Enrise Capital, Enrise Global Markets, Forex trading, Indices, Commodities, ETFs, Shares, Crypto CFDs, MetaTrader 5, MetaTrader 4, WebTrader',
      canonical: `${SITE_URL}/`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs: null,
      schemas: [
        buildOrganizationSchema(),
        buildWebSiteSchema(),
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: 'Enrise Capital | Global Multi-Asset Trading & Markets',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#organization` },
        },
      ],
    }
  }

  if (cleanPath === '/why-enrise') {
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'Why Enrise', to: '/why-enrise' },
    ]
    return {
      title: 'Why Enrise Capital | Sub-20ms Execution & Raw Spreads',
      description:
        'Compare Standard, Raw ECN, and Institutional accounts at Enrise Global Markets. Sub-20ms Equinix LD4/NY4 execution, segregated funds, and 350+ global instruments.',
      keywords:
        'Why Enrise, Raw ECN spreads, Equinix LD4 NY4, segregated client funds, trading conditions, negative balance protection',
      canonical: `${SITE_URL}/why-enrise`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/why-enrise`,
          name: 'Why Enrise Capital | Sub-20ms Execution & Raw Spreads',
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
      ],
    }
  }

  if (cleanPath === '/about') {
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'About Enrise', to: '/about' },
    ]
    return {
      title: 'About Enrise Capital | Institutional Multi-Asset Brokerage',
      description:
        'Learn about Enrise Global Markets: our trader-first philosophy, redundant institutional liquidity infrastructure, and multi-terminal ecosystem.',
      keywords: 'About Enrise Capital, Enrise Global Markets, multi-asset broker, trading infrastructure',
      canonical: `${SITE_URL}/about`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'AboutPage',
          url: `${SITE_URL}/about`,
          name: 'About Enrise Capital',
          mainEntity: { '@id': `${SITE_URL}/#organization` },
        },
      ],
    }
  }

  if (cleanPath === '/about/regulation') {
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Regulation & Security', to: '/about/regulation' },
    ]
    return {
      title: 'Regulation & Client Fund Security | Enrise Capital',
      description:
        'Explore Enrise Global Markets client safeguards: 100% segregated client accounts, negative balance protection, TLS 1.3 encryption, and 2FA security.',
      keywords: 'Enrise regulation, segregated client funds, negative balance protection, 2FA trading security',
      canonical: `${SITE_URL}/about/regulation`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/about/regulation`,
          name: 'Regulation & Client Fund Security | Enrise Capital',
        },
      ],
    }
  }

  if (cleanPath === '/about/global-presence') {
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Global Presence', to: '/about/global-presence' },
    ]
    return {
      title: 'Global Presence & Equinix Servers | Enrise Capital',
      description:
        'Co-located trading servers across London (LD4), New York (NY4), Tokyo (TY3), and Singapore (SG1) delivering low-latency global market access.',
      keywords: 'Equinix LD4, Equinix NY4, Tokyo TY3, Singapore SG1, low latency trading servers',
      canonical: `${SITE_URL}/about/global-presence`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'WebPage',
          url: `${SITE_URL}/about/global-presence`,
          name: 'Global Presence & Equinix Servers | Enrise Capital',
        },
      ],
    }
  }

  if (cleanPath === '/contact') {
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'Contact Us', to: '/contact' },
    ]
    return {
      title: 'Contact Enrise Capital | 24/5 Trading & Support Desk',
      description:
        'Reach Enrise Global Markets 24/5 client support, partnerships & MAM desk, trading desk, and compliance team, or browse frequently asked questions.',
      keywords: 'Contact Enrise Capital, trading desk support, IB partnerships, Enrise FAQ',
      canonical: `${SITE_URL}/contact`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'ContactPage',
          url: `${SITE_URL}/contact`,
          name: 'Contact Enrise Capital',
        },
        {
          '@type': 'FAQPage',
          mainEntity: CONTACT_FAQS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    }
  }

  if (cleanPath === '/markets' || cleanPath.startsWith('/markets/')) {
    const slug = cleanPath === '/markets' ? 'forex' : cleanPath.replace('/markets/', '')
    const marketKey = MARKETS_DATA[slug] ? slug : 'forex'
    const market = MARKETS_DATA[marketKey]
    const canonicalPath = cleanPath === '/markets' ? '/markets/forex' : `/markets/${marketKey}`
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'Markets', to: '/markets/forex' },
      { label: market.shortLabel, to: `/markets/${marketKey}` },
    ]
    return {
      title: `${market.title} | Enrise Capital Markets`,
      description: market.subtitle,
      keywords: `${market.title}, ${market.shortLabel} CFDs, ${market.instruments.map((i) => i.symbol).join(', ')}, Enrise Capital`,
      canonical: `${SITE_URL}${canonicalPath}`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'CollectionPage',
          url: `${SITE_URL}${canonicalPath}`,
          name: `${market.title} | Enrise Capital`,
          description: market.subtitle,
          mainEntity: {
            '@type': 'FinancialProduct',
            name: `${market.title} CFDs`,
            description: market.subtitle,
            provider: { '@id': `${SITE_URL}/#organization` },
          },
        },
      ],
    }
  }

  if (cleanPath === '/platforms' || cleanPath.startsWith('/platforms/')) {
    const slug = cleanPath === '/platforms' ? 'mt5' : cleanPath.replace('/platforms/', '')
    const platformKey = PLATFORMS_DATA[slug] ? slug : 'mt5'
    const platform = PLATFORMS_DATA[platformKey]
    const canonicalPath = cleanPath === '/platforms' ? '/platforms/mt5' : `/platforms/${platformKey}`
    const breadcrumbs = [
      { label: 'Home', to: '/' },
      { label: 'Trading Platforms', to: '/platforms/mt5' },
      { label: platform.shortLabel, to: `/platforms/${platformKey}` },
    ]
    return {
      title: `${platform.name} | Enrise Capital Trading Platforms`,
      description: platform.subtitle,
      keywords: `${platform.name}, ${platform.compatibility.join(', ')}, Enrise trading terminal`,
      canonical: `${SITE_URL}${canonicalPath}`,
      ogImage: DEFAULT_IMAGE,
      breadcrumbs,
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        {
          '@type': 'SoftwareApplication',
          name: platform.name,
          applicationCategory: 'FinanceApplication',
          operatingSystem: platform.compatibility.join(', '),
          description: platform.subtitle,
          provider: { '@id': `${SITE_URL}/#organization` },
        },
      ],
    }
  }

  return getSeoForRoute('/')
}
