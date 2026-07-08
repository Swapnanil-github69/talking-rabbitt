import { Link } from 'react-router-dom'

export default function Profile() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Profile</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Manage your account</h1>
        </div>
        <Link to="/settings" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10">Settings</Link>
      </div>
      <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[20px] border border-white/10 bg-[#05070B] p-6">
            <h2 className="text-xl font-semibold text-white">Aisha Patel</h2>
            <p className="mt-2 text-sm text-slate-400">VP Strategy · talking@rabbit.ai</p>
          </div>
          <div className="rounded-[20px] border border-white/10 bg-[#05070B] p-6">
            <h2 className="text-xl font-semibold text-white">Workspace role</h2>
            <p className="mt-2 text-sm text-slate-400">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  )
}
