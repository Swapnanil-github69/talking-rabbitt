import { Link } from 'react-router-dom'

export default function Settings() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Settings</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">System configuration and preferences</h1>
        </div>
        <Link to="/profile" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">Profile</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
          <h2 className="text-xl font-semibold text-white">General</h2>
          <p className="mt-3 text-sm text-slate-400">Configure your default analytics model and workspace behavior.</p>
        </div>
        <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
          <h2 className="text-xl font-semibold text-white">Security</h2>
          <p className="mt-3 text-sm text-slate-400">Manage access controls, session timeout, and audit settings.</p>
        </div>
      </div>
    </div>
  )
}
