import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SeoHead from './components/SeoHead'
import HomePage from './pages/HomePage'

const WhyEnrisePage = lazy(() => import('./pages/WhyEnrisePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const MarketDetailPage = lazy(() => import('./pages/MarketDetailPage'))
const PlatformDetailPage = lazy(() => import('./pages/PlatformDetailPage'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <SeoHead />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 w-full">
        <Suspense fallback={<div className="min-h-[60vh] w-full bg-white" aria-busy="true" />}>
          <div key={pathname} className="enrise-page-enter">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/why-enrise" element={<WhyEnrisePage />} />
              <Route path="/about" element={<AboutPage key="company" variant="company" />} />
              <Route path="/about/regulation" element={<AboutPage key="regulation" variant="regulation" />} />
              <Route path="/about/global-presence" element={<AboutPage key="presence" variant="presence" />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/markets" element={<MarketDetailPage />} />
              <Route path="/markets/:marketId" element={<MarketDetailPage />} />
              <Route path="/platforms" element={<PlatformDetailPage />} />
              <Route path="/platforms/:platformId" element={<PlatformDetailPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
