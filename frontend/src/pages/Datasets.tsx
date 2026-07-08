import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listDatasets } from '../api'

type Dataset = { _id: string; name: string; createdAt?: string; columns?: string[] }

export default function Datasets() {
  const [datasets, setDatasets] = useState<Dataset[]>([])

  useEffect(() => {
    void (async () => {
      const list = await listDatasets()
      setDatasets(list || [])
    })()
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Uploaded Datasets</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Your dataset library</h1>
        </div>
        <Link to="/upload" className="rounded-full bg-[#00C48C] px-5 py-3 text-sm font-semibold text-[#03110c] transition hover:bg-[#00A877]">Upload New Dataset</Link>
      </div>
      <div className="space-y-4">
        {datasets.length ? datasets.map((dataset) => (
          <div key={dataset._id} className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">{dataset.name}</h2>
                <p className="mt-2 text-sm text-slate-400">{dataset.columns?.slice(0, 4).join(', ')}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to={`/datasets/${dataset._id}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/5">View Details</Link>
                <button className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/5">Analyze</button>
              </div>
            </div>
          </div>
        )) : (
          <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6 text-slate-400">No datasets yet. Upload one to see it here.</div>
        )}
      </div>
    </div>
  )
}
