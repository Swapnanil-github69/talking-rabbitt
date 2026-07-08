import { Link } from 'react-router-dom'
import DatasetManager from '../components/DatasetManager'

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[32px] border border-white/10 bg-[#0D121F] p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Command Center</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Agentic AI workflow for your latest data signal</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/upload" className="rounded-full bg-[#00C48C] px-5 py-3 font-semibold text-[#03110c] transition hover:bg-[#00A877]">Upload CSV</Link>
            <Link to="/datasets" className="rounded-full border border-white/10 px-5 py-3 text-white transition hover:bg-white/5">Uploaded Datasets</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Live ingestion</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Revenue pulse</h2>
            </div>
            <Link to="/upload" className="rounded-full border border-[#00C48C]/20 bg-[#00C48C]/10 px-4 py-2 text-sm text-[#67f0c3]">Run workflow</Link>
          </div>
          <div className="mt-8 flex w-full flex-col items-center justify-center rounded-[24px] border border-dashed border-[#00C48C]/40 bg-[#05070B]/70 px-6 py-10 text-center transition hover:border-[#00C48C]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C48C] text-2xl text-[#03110c]">⬆</div>
            <div className="mt-4 text-lg font-semibold text-white">sales-forecast.csv</div>
            <div className="mt-2 text-sm text-slate-400">Upload your data to launch the agentic ingestion sequence.</div>
          </div>
          <div className="mt-6 rounded-[20px] border border-white/10 bg-[#05070B] p-5">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Stage</span>
              <span>Waiting</span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-slate-800">
              <div className="h-2 w-0 rounded-full bg-gradient-to-r from-[#00C48C] to-[#8B5CF6]" />
            </div>
          </div>
          <DatasetManager />
        </div>

        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">AI copilot</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Chat with AI</h2>
            </div>
            <Link to="/chat" className="rounded-full border border-[#00C48C]/20 bg-[#00C48C]/10 px-3 py-2 text-sm text-[#67f0c3]">Open chat</Link>
          </div>
          <div className="mt-6 space-y-4 rounded-[24px] border border-white/10 bg-[#05070B] p-4">
            <div className="rounded-[20px] border border-white/10 bg-[#0D121F] p-4 text-sm text-slate-400">Ask why sales dropped or request forecast trends to render a live insight panel.</div>
            <div className="rounded-[20px] border border-white/10 bg-[#0D121F] p-4 text-sm text-slate-400">Create a new prompt in AI chat to get conversational insights.</div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Link to="/analytics" className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">Analytics</Link>
            <Link to="/reports" className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">Reports</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
