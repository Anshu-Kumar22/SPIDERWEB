import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'

const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'))
const Societies = lazy(() => import('@/pages/Societies/Societies'))
const Events = lazy(() => import('@/pages/Events/Events'))
const AI = lazy(() => import('@/pages/AI/AI'))

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <motion.div
      className="w-16 h-16 rounded-full border-4 border-neon-cyan border-t-transparent"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  </div>
)

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/societies" element={<Societies />} />
        <Route path="/events" element={<Events />} />
        <Route path="/ai" element={<AI />} />
      </Routes>
    </Suspense>
  )
}
