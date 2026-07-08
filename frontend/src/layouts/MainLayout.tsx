import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white">
      <Navbar />
      <main className="min-h-[calc(100vh-88px)] px-4 py-6 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
