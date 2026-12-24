import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { HomePage } from '../features/home/HomePage'
import { SteelStrapsPage } from '../features/steel-straps/SteelStrapsPage'
import { FertilizersPage } from '../features/fertilizers-agri-inputs/FertilizersPage'
import { NutritionPage } from '../features/nutrition-healthcare/NutritionPage'
import { SeaAquaticFoodsPage } from '../features/sea-aquatic-foods/SeaAquaticFoodsPage'
import { HorticulturalProductsPage } from '../features/horticultural-products/HorticulturalProductsPage'
import { ProcessedFoodsPage } from '../features/processed-agri-foods/ProcessedFoodsPage'
import { NotFoundPage } from '../features/not-found/NotFoundPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
      return () => cancelAnimationFrame(frame)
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
        <Route path="/steel-straps" element={<SteelStrapsPage />} />
        <Route path="/fertilizers-agri-inputs" element={<FertilizersPage />} />
        <Route path="/nutrition-healthcare" element={<NutritionPage />} />
        <Route path="/sea-aquatic-foods" element={<SeaAquaticFoodsPage />} />
        <Route path="/horticultural-products" element={<HorticulturalProductsPage />} />
        <Route path="/processed-agri-foods" element={<ProcessedFoodsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
