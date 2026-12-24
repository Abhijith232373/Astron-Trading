import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { HomePage } from '../features/home/HomePage'
import { SeaAquaticFoodsPage } from '../features/sea-aquatic-foods/SeaAquaticFoodsPage'
import { HorticulturalProductsPage } from '../features/horticultural-products/HorticulturalProductsPage'
import { NotFoundPage } from '../features/not-found/NotFoundPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export function AppRoutes() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sea-aquatic-foods" element={<SeaAquaticFoodsPage />} />
        <Route path="/horticultural-products" element={<HorticulturalProductsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
