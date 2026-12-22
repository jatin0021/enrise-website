import forexImg from '../assets/markets/forex.webp'
import indicesImg from '../assets/markets/indices.webp'
import commoditiesImg from '../assets/markets/commodities.webp'
import etfsImg from '../assets/markets/etfs.webp'
import stocksImg from '../assets/markets/stocks.webp'
import cryptoImg from '../assets/markets/crypto.webp'

export const SITE_URL = 'https://enrisecapital.com'
export const CRM_PORTAL_URL = 'https://portal.enrisecapital.com/'

export const SOCIAL_PROFILES = {
  facebook: '',
  youtube: '',
  x: '',
  whatsapp: '',
  telegram: '',
}

export const CONTACT_FAQS = [
  {
    q: 'How quickly can I open and verify an Enrise trading account?',
    a: 'Demo accounts are provisioned immediately in under 60 seconds. Live accounts typically complete digital identity verification within a few minutes once documents are submitted.',
  },
  {
    q: 'What is the minimum deposit required to start trading?',
    a: 'You can open a Standard account starting from $100 or a Raw ECN account from $200, with flexible base currency options.',
  },
  {
    q: 'Which trading platforms does Enrise Global Markets support?',
    a: 'All accounts connect seamlessly with MetaTrader 5 (MT5), MetaTrader 4 (MT4), Enrise WebTrader, and our iOS & Android Mobile App.',
  },
  {
    q: 'How do I reach the Trading & Partnerships Desk?',
    a: 'Use the inquiry form on this page or email info@enriseglobalmarkets.com for client support, IB/affiliate partnerships, or institutional onboarding.',
  },
]

export const MARKETS_DATA = {
  forex: {
    id: 'forex',
    title: 'Forex Trading',
    shortLabel: 'Forex',
    eyebrow: 'GLOBAL CURRENCY MARKETS',
    subtitle:
      'Trade major, minor, and exotic currency pairs with deep institutional liquidity, tight raw spreads from 0.0 pips, and 24/5 lightning-fast execution.',
    image: forexImg,
    alt: '3D forex candlestick columns and gold coins',
    stats: [
      { value: '0.0 pips', label: 'Raw Spreads From', sub: 'On major FX pairs' },
      { value: '60+', label: 'Currency Pairs', sub: 'Majors, minors & exotics' },
      { value: '1:500', label: 'Max Leverage', sub: 'Flexible margin options' },
      { value: '< 20ms', label: 'Execution Speed', sub: 'Tier-1 liquidity routing' },
    ],
    highlights: [
      {
        code: '01',
        title: 'Deep Multi-Bank Liquidity',
        copy: 'Aggregated pricing streams reduce slippage even during high-impact macroeconomic releases.',
      },
      {
        code: '02',
        title: '24/5 Global Coverage',
        copy: 'Trade seamlessly across London, New York, Tokyo, and Sydney sessions with zero requotes.',
      },
      {
        code: '03',
        title: 'Transparent Commissions',
        copy: 'Choose between zero-commission Standard accounts or ultra-tight Raw ECN pricing.',
      },
    ],
    instruments: [
      { symbol: 'EUR/USD', name: 'Euro vs US Dollar', bid: '1.0842', ask: '1.0843', spread: '0.1', leverage: '1:500', hours: '24/5' },
      { symbol: 'GBP/USD', name: 'British Pound vs US Dollar', bid: '1.2715', ask: '1.2717', spread: '0.2', leverage: '1:500', hours: '24/5' },
      { symbol: 'USD/JPY', name: 'US Dollar vs Japanese Yen', bid: '154.62', ask: '154.64', spread: '0.2', leverage: '1:500', hours: '24/5' },
      { symbol: 'AUD/USD', name: 'Australian Dollar vs US Dollar', bid: '0.6584', ask: '0.6586', spread: '0.2', leverage: '1:500', hours: '24/5' },
      { symbol: 'EUR/GBP', name: 'Euro vs British Pound', bid: '0.8525', ask: '0.8528', spread: '0.3', leverage: '1:500', hours: '24/5' },
      { symbol: 'USD/CHF', name: 'US Dollar vs Swiss Franc', bid: '0.8841', ask: '0.8844', spread: '0.3', leverage: '1:500', hours: '24/5' },
    ],
  },
  indices: {
    id: 'indices',
    title: 'Global Indices',
    shortLabel: 'Indices',
    eyebrow: 'EQUITY BENCHMARKS',
    subtitle:
      'Gain instant exposure to leading global stock benchmarks including the S&P 500, NASDAQ 100, FTSE 100, and DAX 40 through a single unified account.',
    image: indicesImg,
    alt: '3D gold and silver stock index pillars on a blue platform',
    stats: [
      { value: '20+', label: 'Global Indices', sub: 'US, Europe & Asia-Pacific' },
      { value: '0.4 pts', label: 'Tight Spreads', sub: 'On key US benchmarks' },
      { value: '$0', label: 'Commission', sub: 'All-inclusive index pricing' },
      { value: '23/5', label: 'Extended Hours', sub: 'Pre & post-market access' },
    ],
    highlights: [
      {
        code: '01',
        title: 'Broad Market Diversification',
        copy: 'Capture entire economic sectors or national markets in a single CFD position.',
      },
      {
        code: '02',
        title: 'Long & Short Flexibility',
        copy: 'React decisively to both bullish rallies and market pullbacks without ownership constraints.',
      },
      {
        code: '03',
        title: 'Fractional Sizing',
        copy: 'Scale exposure precisely from 0.1 lots upward to match your risk management model.',
      },
    ],
    instruments: [
      { symbol: 'US500', name: 'S&P 500 Index CFD', bid: '5982.4', ask: '5982.8', spread: '0.4', leverage: '1:200', hours: '23/5' },
      { symbol: 'NAS100', name: 'US Tech 100 Index CFD', bid: '21145.0', ask: '21146.0', spread: '1.0', leverage: '1:200', hours: '23/5' },
      { symbol: 'US30', name: 'Wall Street 30 Index CFD', bid: '43890.5', ask: '43892.0', spread: '1.5', leverage: '1:200', hours: '23/5' },
      { symbol: 'DE40', name: 'Germany 40 Index CFD', bid: '19842.0', ask: '19843.2', spread: '1.2', leverage: '1:200', hours: '23/5' },
      { symbol: 'UK100', name: 'FTSE 100 Index CFD', bid: '8274.5', ask: '8275.5', spread: '1.0', leverage: '1:200', hours: '23/5' },
      { symbol: 'JP225', name: 'Nikkei 225 Index CFD', bid: '39120.0', ask: '39128.0', spread: '8.0', leverage: '1:100', hours: '23/5' },
    ],
  },
  commodities: {
    id: 'commodities',
    title: 'Commodities',
    shortLabel: 'Commodities',
    eyebrow: 'METALS, ENERGY & AGRICULTURE',
    subtitle:
      'Trade precious metals, crude oil, natural gas, and soft commodities with transparent pricing to diversify and hedge against macro volatility.',
    image: commoditiesImg,
    alt: '3D oil barrels and yellow descending commodity chart',
    stats: [
      { value: '0.12', label: 'Gold Spreads', sub: 'Competitive XAU/USD pricing' },
      { value: '15+', label: 'Commodities', sub: 'Metals, energy & softs' },
      { value: '1:200', label: 'Metal Leverage', sub: 'Flexible margin sizing' },
      { value: 'No Rollover', label: 'Spot Contracts', sub: 'Seamless continuous quotes' },
    ],
    highlights: [
      {
        code: '01',
        title: 'Precious Metals Liquidity',
        copy: 'Trade Gold and Silver against major currencies with institutional-grade depth.',
      },
      {
        code: '02',
        title: 'Global Energy Benchmarks',
        copy: 'Access WTI Crude, Brent Crude, and Natural Gas with crisp execution and clear swaps.',
      },
      {
        code: '03',
        title: 'Inflation Hedge Tools',
        copy: 'Balance equity and currency portfolios using hard asset correlations.',
      },
    ],
    instruments: [
      { symbol: 'XAU/USD', name: 'Spot Gold vs US Dollar', bid: '2642.15', ask: '2642.33', spread: '0.18', leverage: '1:200', hours: '23/5' },
      { symbol: 'XAG/USD', name: 'Spot Silver vs US Dollar', bid: '31.142', ask: '31.160', spread: '0.018', leverage: '1:200', hours: '23/5' },
      { symbol: 'USOIL', name: 'WTI Crude Oil CFD', bid: '71.42', ask: '71.45', spread: '0.03', leverage: '1:100', hours: '23/5' },
      { symbol: 'UKOIL', name: 'Brent Crude Oil CFD', bid: '75.18', ask: '75.22', spread: '0.04', leverage: '1:100', hours: '23/5' },
      { symbol: 'NATGAS', name: 'Henry Hub Natural Gas', bid: '2.945', ask: '2.952', spread: '0.007', leverage: '1:50', hours: '23/5' },
      { symbol: 'COPPER', name: 'High Grade Copper CFD', bid: '4.182', ask: '4.189', spread: '0.007', leverage: '1:50', hours: '23/5' },
    ],
  },
  shares: {
    id: 'shares',
    title: 'Global Shares & Stocks',
    shortLabel: 'Shares',
    eyebrow: 'EQUITY CFDS',
    subtitle:
      'Trade CFDs on leading US, European, and global technology and blue-chip companies with fractional sizing and real-time corporate action adjustments.',
    image: stocksImg,
    alt: '3D blue and gold company share pillars on an isometric platform',
    stats: [
      { value: '200+', label: 'Global Stocks', sub: 'NYSE, NASDAQ & EU leaders' },
      { value: '1:20', label: 'Equity Leverage', sub: 'Capital-efficient sizing' },
      { value: '0.01 lot', label: 'Fractional Access', sub: 'Tailored position control' },
      { value: 'Direct', label: 'Market Feeds', sub: 'Live exchange pricing' },
    ],
    highlights: [
      {
        code: '01',
        title: 'Earnings Season Ready',
        copy: 'Trade quarterly volatility across mega-cap tech, finance, and consumer leaders.',
      },
      {
        code: '02',
        title: 'Two-Way Opportunity',
        copy: 'Go long on growth leaders or hedge existing portfolios with short stock CFDs.',
      },
      {
        code: '03',
        title: 'Dividend Adjustments',
        copy: 'Transparent cash adjustments applied cleanly on ex-dividend dates.',
      },
    ],
    instruments: [
      { symbol: 'AAPL', name: 'Apple Inc.', bid: '228.45', ask: '228.52', spread: '0.07', leverage: '1:20', hours: 'US Market' },
      { symbol: 'NVDA', name: 'NVIDIA Corporation', bid: '141.20', ask: '141.28', spread: '0.08', leverage: '1:20', hours: 'US Market' },
      { symbol: 'TSLA', name: 'Tesla Inc.', bid: '342.10', ask: '342.24', spread: '0.14', leverage: '1:20', hours: 'US Market' },
      { symbol: 'MSFT', name: 'Microsoft Corporation', bid: '426.80', ask: '426.92', spread: '0.12', leverage: '1:20', hours: 'US Market' },
      { symbol: 'AMZN', name: 'Amazon.com Inc.', bid: '212.30', ask: '212.39', spread: '0.09', leverage: '1:20', hours: 'US Market' },
      { symbol: 'META', name: 'Meta Platforms Inc.', bid: '592.40', ask: '592.58', spread: '0.18', leverage: '1:20', hours: 'US Market' },
    ],
  },
  crypto: {
    id: 'crypto',
    title: 'Cryptocurrencies',
    shortLabel: 'Crypto',
    eyebrow: 'DIGITAL ASSET CFDS',
    subtitle:
      'Access major digital asset pairs including Bitcoin, Ethereum, and Solana 24/7 with institutional custody standards, zero wallet complexity, and fast execution.',
    image: cryptoImg,
    alt: '3D spiral of blue and gold cryptocurrency coins led by Bitcoin',
    stats: [
      { value: '24/7', label: 'Continuous Trading', sub: 'Weekend markets included' },
      { value: '25+', label: 'Crypto Pairs', sub: 'BTC, ETH, SOL, XRP & more' },
      { value: 'Zero', label: 'Wallet Hassle', sub: 'No private-key risk' },
      { value: '1:50', label: 'Crypto Leverage', sub: 'Disciplined margin tiers' },
    ],
    highlights: [
      {
        code: '01',
        title: 'No Exchange Counterparty Risk',
        copy: 'Trade price movements directly from your regulated multi-asset Enrise account.',
      },
      {
        code: '02',
        title: 'Always-On Weekend Access',
        copy: 'Respond immediately to global digital asset news any day of the week.',
      },
      {
        code: '03',
        title: 'Unified Margin & Analytics',
        copy: 'Apply MT5/WebTrader indicators and risk controls alongside FX and indices.',
      },
    ],
    instruments: [
      { symbol: 'BTC/USD', name: 'Bitcoin vs US Dollar', bid: '96420.0', ask: '96448.0', spread: '28.0', leverage: '1:50', hours: '24/7' },
      { symbol: 'ETH/USD', name: 'Ethereum vs US Dollar', bid: '3342.5', ask: '3344.2', spread: '1.7', leverage: '1:50', hours: '24/7' },
      { symbol: 'SOL/USD', name: 'Solana vs US Dollar', bid: '214.80', ask: '215.10', spread: '0.30', leverage: '1:25', hours: '24/7' },
      { symbol: 'XRP/USD', name: 'Ripple vs US Dollar', bid: '1.4250', ask: '1.4275', spread: '0.0025', leverage: '1:25', hours: '24/7' },
      { symbol: 'BNB/USD', name: 'BNB vs US Dollar', bid: '642.10', ask: '642.90', spread: '0.80', leverage: '1:25', hours: '24/7' },
      { symbol: 'LTC/USD', name: 'Litecoin vs US Dollar', bid: '94.30', ask: '94.55', spread: '0.25', leverage: '1:25', hours: '24/7' },
    ],
  },
  etfs: {
    id: 'etfs',
    title: 'Exchange-Traded Funds',
    shortLabel: 'ETFs',
    eyebrow: 'SECTOR & THEMATIC FUNDS',
    subtitle:
      'Gain diversified exposure to global themes, bonds, technology sectors, and emerging markets through liquid ETF CFDs with one-click portfolio allocation.',
    image: etfsImg,
    alt: '3D cobalt-blue pie chart with detached silver slice',
    stats: [
      { value: '45+', label: 'Global ETFs', sub: 'Equity, bond & sector funds' },
      { value: '1:20', label: 'ETF Leverage', sub: 'Structured margin efficiency' },
      { value: '1 Click', label: 'Diversification', sub: 'Basket exposure per trade' },
      { value: '0%', label: 'Custody Fee', sub: 'Clean CFD account structure' },
    ],
    highlights: [
      {
        code: '01',
        title: 'Thematic Precision',
        copy: 'Invest in semiconductors, clean energy, sovereign bonds, or broad US equities.',
      },
      {
        code: '02',
        title: 'Lower Single-Stock Risk',
        copy: 'Smooth out idiosyncratic company shocks across curated baskets of assets.',
      },
      {
        code: '03',
        title: 'Seamless Cross-Asset Hedging',
        copy: 'Combine ETFs with FX and commodities inside one unified margin balance.',
      },
    ],
    instruments: [
      { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', bid: '596.20', ask: '596.32', spread: '0.12', leverage: '1:20', hours: 'US Market' },
      { symbol: 'QQQ', name: 'Invesco QQQ Trust', bid: '512.40', ask: '512.54', spread: '0.14', leverage: '1:20', hours: 'US Market' },
      { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', bid: '294.10', ask: '294.24', spread: '0.14', leverage: '1:20', hours: 'US Market' },
      { symbol: 'GLD', name: 'SPDR Gold Shares ETF', bid: '243.80', ask: '243.92', spread: '0.12', leverage: '1:20', hours: 'US Market' },
      { symbol: 'TLT', name: 'iShares 20+ Year Treasury Bond', bid: '92.15', ask: '92.22', spread: '0.07', leverage: '1:20', hours: 'US Market' },
      { symbol: 'XLK', name: 'Technology Select Sector SPDR', bid: '234.60', ask: '234.74', spread: '0.14', leverage: '1:20', hours: 'US Market' },
    ],
  },
}

export const PLATFORMS_DATA = {
  mt5: {
    id: 'mt5',
    name: 'MetaTrader 5 (MT5)',
    shortLabel: 'MetaTrader 5',
    eyebrow: 'NEXT-GEN MULTI-ASSET TERMINAL',
    subtitle:
      'Institutional-grade multi-asset trading featuring 21 timeframes, 38 built-in indicators, Depth of Market (DOM), economic calendar, and MQL5 algorithmic execution.',
    badge: 'Flagship Terminal',
    specs: [
      { value: '21', label: 'Timeframes', sub: 'Minute to monthly precision' },
      { value: '38+', label: 'Indicators', sub: 'Plus 44 analytical objects' },
      { value: '6 Types', label: 'Pending Orders', sub: 'Including Stop Limit' },
      { value: 'MQL5', label: 'Algo Engine', sub: 'Multi-threaded strategy tester' },
    ],
    features: [
      {
        code: '01',
        title: 'Multi-Asset Architecture',
        copy: 'Trade Forex, Indices, Commodities, ETFs, Shares, and Crypto from one unified MT5 login.',
      },
      {
        code: '02',
        title: 'Depth of Market & Hedging',
        copy: 'Inspect live order book liquidity and manage simultaneous long/short positions cleanly.',
      },
      {
        code: '03',
        title: 'Automated Expert Advisors',
        copy: 'Backtest and deploy high-frequency MQL5 trading bots with ultra-low VPS latency.',
      },
    ],
    compatibility: ['Windows Desktop', 'macOS Universal', 'iOS & iPadOS', 'Android', 'Web Browser'],
  },
  mt4: {
    id: 'mt4',
    name: 'MetaTrader 4 (MT4)',
    shortLabel: 'MetaTrader 4',
    eyebrow: 'INDUSTRY STANDARD FOREX TERMINAL',
    subtitle:
      'The world’s most trusted trading terminal for Forex and CFDs—lightweight, responsive, and compatible with thousands of custom indicators and MQL4 Expert Advisors.',
    badge: 'Classic Standard',
    specs: [
      { value: '9', label: 'Timeframes', sub: 'Clean focused charting' },
      { value: '30+', label: 'Indicators', sub: 'Thousands of custom scripts' },
      { value: '1-Click', label: 'Order Execution', sub: 'Instant chart trading' },
      { value: 'MQL4', label: 'EA Ecosystem', sub: 'Mature automation library' },
    ],
    features: [
      {
        code: '01',
        title: 'Ultra-Lightweight Footprint',
        copy: 'Fast startup and low memory consumption even when monitoring dozens of live charts.',
      },
      {
        code: '02',
        title: 'Custom MQL4 Indicators',
        copy: 'Import existing templates, signal alerts, and automated scripts in seconds.',
      },
      {
        code: '03',
        title: 'Built-In Price Alerts',
        copy: 'Trigger desktop notifications, email alerts, and mobile pushes at exact price levels.',
      },
    ],
    compatibility: ['Windows Desktop', 'macOS App', 'iOS & Android', 'Web Terminal'],
  },
  webtrader: {
    id: 'webtrader',
    name: 'Enrise WebTrader',
    shortLabel: 'WebTrader',
    eyebrow: 'ZERO-INSTALL BROWSER TERMINAL',
    subtitle:
      'Launch full-featured institutional charting, real-time quotes, and one-click order execution directly inside Chrome, Safari, Edge, or Firefox with zero downloads.',
    badge: 'Instant Browser Access',
    specs: [
      { value: '0 MB', label: 'Download Required', sub: 'Runs natively in browser' },
      { value: 'TLS 1.3', label: 'Encrypted Session', sub: 'Bank-grade browser security' },
      { value: '100+', label: 'Chart Tools', sub: 'Synchronized cloud layouts' },
      { value: 'Real-Time', label: 'Cloud Sync', sub: 'Seamless desktop & mobile' },
    ],
    features: [
      {
        code: '01',
        title: 'Trade From Any Workstation',
        copy: 'Log in securely from Windows, Mac, Linux, or Chromebook without administrative installs.',
      },
      {
        code: '02',
        title: 'Interactive Charting Workspace',
        copy: 'Drag Stop-Loss and Take-Profit levels directly on live price charts.',
      },
      {
        code: '03',
        title: 'One-Click Risk Controls',
        copy: 'Inspect margin utilization, free margin, and live P&L at a glance.',
      },
    ],
    compatibility: ['Google Chrome', 'Apple Safari', 'Microsoft Edge', 'Mozilla Firefox'],
  },
  mobile: {
    id: 'mobile',
    name: 'Enrise Mobile App',
    shortLabel: 'Mobile App',
    eyebrow: 'IOS & ANDROID TRADING',
    subtitle:
      'Monitor global markets, fund your account, manage open positions, and execute trades on the move with an uncluttered mobile interface built for speed.',
    badge: 'iOS & Android',
    specs: [
      { value: 'Biometric', label: 'Face ID & Touch ID', sub: 'Fast secure sign-in' },
      { value: 'Instant', label: 'Price Alerts', sub: 'Real-time push notifications' },
      { value: 'Full', label: 'Account Control', sub: 'Deposits, withdrawals & trades' },
      { value: '24/7', label: 'Market Watch', sub: 'Custom synchronized watchlists' },
    ],
    features: [
      {
        code: '01',
        title: 'Clean Mobile Charting',
        copy: 'Pinch-to-zoom candlesticks, apply key oscillators, and place bracket orders in two taps.',
      },
      {
        code: '02',
        title: 'Integrated Funding Portal',
        copy: 'Manage deposits, internal transfers, and account types without leaving the app.',
      },
      {
        code: '03',
        title: 'Real-Time Execution Alerts',
        copy: 'Stay informed on order fills, margin thresholds, and scheduled economic events.',
      },
    ],
    compatibility: ['iPhone (iOS 15+)', 'iPadOS', 'Android 10+'],
  },
}
