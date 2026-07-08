import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getDataset, getRecords } from '../api'

type Dataset = { _id: string; name: string; createdAt?: string; columns?: string[] }

type RecordsResponse = { rows: any[]; page: number; limit: number; total: number }

export default function DatasetDetails() {
  const { id } = useParams()
  const [dataset, setDataset] = useState<Dataset | null>(null)
  const [records, setRecords] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    void (async () => {
      const [datasetRes, recordsRes] = await Promise.all([getDataset(id), getRecords(id)])
      setDataset(datasetRes)
      setRecords(recordsRes.rows || [])
      setLoading(false)
    })()
  }, [id])

  if (!id) return <div className="text-center text-slate-400">Dataset ID missing.</div>
  if (loading) return <div className="text-center text-slate-400">Loading dataset details...</div>
  if (!dataset) return <div className="text-center text-slate-400">Dataset not found.</div>

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Dataset Details</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">{dataset.name}</h1>
          <p className="mt-2 text-sm text-slate-400">Columns: {dataset.columns?.join(', ') || 'None'}</p>
        </div>
        <Link to="/datasets" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/5">Back to datasets</Link>
      </div>
      <div className="rounded-[24px] border border-white/10 bg-[#0E131F] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Preview</p>
            <p className="text-sm text-slate-400">Showing the first {records.length} rows of your dataset.</p>
          </div>
          <Link to="/analytics" className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/5">Go to analytics</Link>
        </div>
        <div className="overflow-x-auto rounded-[20px] border border-white/10 bg-[#05070B] p-4">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead>
              <tr>
                {dataset.columns?.slice(0, 6).map((column) => (
                  <th key={column} className="border-b border-white/10 px-3 py-2 font-medium text-slate-400">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {records.slice(0, 5).map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-white/5">
                  {dataset.columns?.slice(0, 6).map((column) => (
                    <td key={column} className="border-b border-white/10 px-3 py-3">{row[column] ?? '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
