import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">About</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">About Talking Rabbitt</h1>
        </div>
        <Link to="/help" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">Help</Link>
      </div>
      <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
        <p className="text-slate-400">Talking Rabbitt is an AI-powered BI platform for business intelligence, analytics, and insights.</p>
      </div>
    </div>
  )
}
