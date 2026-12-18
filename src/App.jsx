import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import WhyEnrisePage from './pages/WhyEnrisePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import MarketDetailPage from './pages/MarketDetailPage'
import PlatformDetailPage from './pages/PlatformDetailPage'
import AccountActionPage from './pages/AccountActionPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 w-full">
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
          <Route path="/try-demo" element={<AccountActionPage key="demo" mode="demo" />} />
          <Route path="/open-account" element={<AccountActionPage key="live" mode="live" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
