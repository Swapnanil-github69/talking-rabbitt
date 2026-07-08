import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#05070B] text-white flex items-center justify-center px-4 py-6 sm:px-6">
      <div className="w-full max-w-3xl">
        <Outlet />
      </div>
    </div>
  )
}
