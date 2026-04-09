import { useEffect } from 'react'
import './styles/global.css'
import Nav from './components/Nav'
import ProductsHero from './components/ProductsHero'
import TechStack from './components/TechStack'
import HorizontalProducts from './components/HorizontalProducts'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const applyZoom = () => {
      const w = window.innerWidth
      let z
      let heightFactor = 1
      if (w <= 1100)      z = 0.44
      else if (w <= 1280) z = 0.48
      else if (w <= 1440) z = 0.52
      else if (w <= 1536) { z = 0.775; heightFactor = 0.45 }
      else if (w <= 1600) z = 0.55
      else                z = 0.886
      const actualZoom = z * 0.72
      document.documentElement.style.zoom = actualZoom
      document.documentElement.style.setProperty('--hero-height', `calc(100vh / ${actualZoom} * ${heightFactor})`)
    }
    applyZoom()
    window.addEventListener('resize', applyZoom)
    return () => window.removeEventListener('resize', applyZoom)
  }, [])

  return (
    <div style={{ background: '#FFFFFF' }}>
      <Nav />
      <ProductsHero />
      <TechStack />
      <HorizontalProducts />
      <CTA />
      <Footer />
    </div>
  )
}
