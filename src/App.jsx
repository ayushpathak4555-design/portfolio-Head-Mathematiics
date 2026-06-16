import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { LightboxProvider } from './components/Lightbox'
import HomePage from './pages/HomePage'
import ResearchPage from './pages/ResearchPage'
import PortfolioPage from './pages/PortfolioPage'

export default function App() {
  // Inject <link rel="preload"> for LCP image so browser discovers it ASAP
  useEffect(() => {
    const supportsWebP = document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp')
    const href = supportsWebP ? '/pksri.webp' : '/pksri.png'
    if (!document.querySelector(`link[rel="preload"][href="${href}"]`)) {
      const link = document.createElement('link')
      link.rel = 'preload'
      link.as = 'image'
      link.href = href
      if (supportsWebP) link.type = 'image/webp'
      link.fetchPriority = 'high'
      document.head.prepend(link)
    }
  }, [])
  return (
    <LightboxProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:section" element={<PortfolioPage />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </LightboxProvider>
  )
}
