import { ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Sidebar from '../Sidebar/Sidebar'
import Navbar from '../Navbar/Navbar'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="lg:pl-[280px] pb-20 lg:pb-0">
        <div className="p-4 lg:p-8">
          <Navbar />
          <AnimatePresence mode="wait">
            <main key={location.pathname}>{children}</main>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
