import { Link } from 'react-router-dom'
import rabbitIcon from '../../talking-rabbit-icon.jpeg'

export default function Landing() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[36px] border border-white/10 bg-[#0D121F] p-8 shadow-2xl shadow-black/20 lg:p-14">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex rounded-full border border-[#00C48C]/30 bg-[#00C48C]/10 px-3 py-1 text-sm font-medium text-[#67f0c3]">
              New: Generative AI Forecasting is Live
            </div>
            <h1 className="text-5xl font-semibold leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Data Speaks. <span className="bg-gradient-to-r from-[#00C48C] to-[#8B5CF6] bg-clip-text text-transparent">Rabbit Listens.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Stop digging through spreadsheets. Talking Rabbit uses advanced AI to turn your raw data into natural language insights and predictive business strategies.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/auth/register" className="rounded-full bg-[#00C48C] px-6 py-3 font-semibold text-[#03110c] transition hover:bg-[#00A877]">
                Get Started Free ➔
              </Link>
              <Link to="/dashboard" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5">
                ▶ Watch Demo
              </Link>
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#0E131F] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="rounded-[28px] border border-white/10 bg-[#111827] p-8">
              <div className="mx-auto flex h-56 w-full max-w-sm items-center justify-center rounded-[24px] bg-white p-6">
                <div className="overflow-hidden rounded-[24px] border border-black/10 bg-[#f4f4f5] p-6">
                  <img src={rabbitIcon} alt="Talking Rabbitt icon" className="h-32 w-32 rounded-[24px] object-cover" />
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                  <span className="text-sm text-slate-400">Live signal</span>
                  <span className="text-sm font-semibold text-[#00C48C]">+14.8%</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                  <div className="h-3 w-3 rounded-full bg-[#00C48C]" />
                  <div className="h-2 flex-1 rounded-full bg-slate-800">
                    <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-[#00C48C] to-[#8B5CF6]" />
                  </div>
                  <span className="text-sm text-slate-400">94% tune</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
                  <div className="h-3 w-3 rounded-full bg-[#D97706]" />
                  <div className="h-2 flex-1 rounded-full bg-slate-800">
                    <div className="h-2 w-2/3 rounded-full bg-[#D97706]" />
                  </div>
                  <span className="text-sm text-slate-400">Forecast</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-10 rounded-[28px] border border-white/10 bg-[#0D121F] px-8 py-8 text-center">
        <div className="mb-8 text-xs uppercase tracking-[0.35em] text-slate-500">TRUSTED BY DATA-DRIVEN ENTERPRISES WORLDWIDE</div>
        <div className="grid gap-4 md:grid-cols-5">
          {['ApexCorp', 'QuantumLogic', 'VertexData', 'NexusGlobal', 'EcoStream'].map((logo) => (
            <div key={logo} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              {logo}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
