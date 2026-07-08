import { Link } from 'react-router-dom'

export default function Analytics() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Analytics</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Visualize trends and performance</h1>
        </div>
        <Link to="/datasets" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">View datasets</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {['Revenue', 'Growth', 'ROI'].map((metric) => (
          <div key={metric} className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
            <h2 className="text-xl font-semibold text-white">{metric}</h2>
            <p className="mt-3 text-sm text-slate-400">Placeholder chart and insights for {metric.toLowerCase()} performance.</p>
          </div>
        ))}
      </div>
    </div>
  )
}
