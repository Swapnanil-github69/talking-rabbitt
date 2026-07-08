import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D121F]/90 py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-500 sm:px-6 lg:px-8 lg:flex-row lg:justify-between">
        <div>© 2026 Talking Rabbitt. All rights reserved.</div>
        <div className="flex flex-wrap gap-4">
          <Link to="/about" className="transition hover:text-white">About</Link>
          <Link to="/help" className="transition hover:text-white">Help</Link>
          <Link to="/privacy" className="transition hover:text-white">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}
