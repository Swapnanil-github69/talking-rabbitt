import { useState } from 'react'
import { uploadDataset } from '../api'
import { useNavigate } from 'react-router-dom'

export default function Upload() {
  const navigate = useNavigate()
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleFile = (selected: File | null) => {
    setError('')
    setFile(selected)
  }

  const handleSubmit = async () => {
    if (!file) {
      setError('Choose a CSV or XLSX file first.')
      return
    }
    setStatus('loading')
    try {
      const result = await uploadDataset(file)
      setStatus('success')
      navigate(`/datasets/${result.id}`)
    } catch (err) {
      console.error(err)
      setError('Upload failed. Please try again.')
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-[#0D121F] p-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.35em] text-[#00C48C]">Upload CSV</div>
            <h1 className="mt-2 text-3xl font-semibold text-white">Upload your dataset and start insights</h1>
          </div>
          <button onClick={handleSubmit} className="rounded-full bg-[#00C48C] px-6 py-3 text-sm font-semibold text-[#03110c] transition hover:bg-[#00A877]" disabled={status === 'loading'}>
            {status === 'loading' ? 'Uploading...' : 'Upload now'}
          </button>
        </div>
        <div className="rounded-[24px] border border-dashed border-white/10 bg-[#05070B]/70 p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0D121F] text-2xl">⬆</div>
          <p className="text-sm text-slate-400">Drag & drop or browse to choose a CSV/XLSX file.</p>
          <input type="file" accept=".csv,.xlsx" className="mx-auto mt-6 block w-full max-w-md cursor-pointer rounded-2xl border border-white/10 bg-[#0E131F] px-4 py-3 text-sm text-white" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
        </div>
        {file && <div className="mt-4 text-sm text-slate-200">Selected file: {file.name}</div>}
        {error && <div className="mt-4 rounded-2xl bg-[#831010]/20 p-4 text-sm text-[#ff8a8a]">{error}</div>}
        {status === 'success' && <div className="mt-4 rounded-2xl bg-[#0A3C12]/20 p-4 text-sm text-[#95f2b4]">Upload complete. Redirecting to dataset details...</div>}
      </div>
    </div>
  )
}
