import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <div className="rounded-[36px] border border-white/10 bg-[#0D121F] p-8 shadow-2xl shadow-black/20">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Start Free</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Create your AI-native analytics workspace</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
          <label className="mb-2 block text-sm text-slate-400">Full name</label>
          <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="Mina Patel" />
          <label className="mt-5 mb-2 block text-sm text-slate-400">Work email</label>
          <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="mina@acme.com" />
          <label className="mt-5 mb-2 block text-sm text-slate-400">Company</label>
          <input className="w-full rounded-2xl border border-white/10 bg-[#05070B] px-4 py-3 text-white outline-none" placeholder="Northstar Labs" />
          <Link to="/dashboard" className="mt-6 inline-flex rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c] transition hover:bg-[#00A877]">Create account</Link>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7 text-slate-300">
          <h3 className="text-xl font-semibold text-white">What gets installed</h3>
          <p className="mt-3 leading-7">Connect your data sources, activate predictive workflows, and give your team a single natural-language command surface.</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>• Unified ingestion pipeline</li>
            <li>• Forecasting and scenario planning</li>
            <li>• Embedded collaboration tools</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
