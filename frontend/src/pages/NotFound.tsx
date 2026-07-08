import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-[#0D121F] p-12">
        <h1 className="text-6xl font-semibold text-white">404</h1>
        <p className="mt-4 text-lg text-slate-400">The page you are looking for does not exist.</p>
        <Link to="/dashboard" className="mt-8 inline-flex rounded-full bg-[#00C48C] px-6 py-3 text-sm font-semibold text-[#03110c] transition hover:bg-[#00A877]">Return to dashboard</Link>
      </div>
    </div>
  )
}
