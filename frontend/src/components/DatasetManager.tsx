import { useEffect, useState } from 'react';
import { listDatasets, uploadDataset, analyzeDataset, deleteDataset } from '../api';

type Dataset = { _id: string; name: string; createdAt?: string; columns?: string[] };

export default function DatasetManager() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  const refresh = async () => {
    const list = await listDatasets();
    setDatasets(list || []);
  };

  useEffect(() => { void refresh(); }, []);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      await uploadDataset(file);
      setFile(null);
      await refresh();
    } finally { setLoading(false); }
  };

  const handleAnalyze = async (id: string) => {
    setLoading(true);
    try {
      const res = await analyzeDataset(id);
      setAnalysis(res);
    } finally { setLoading(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete dataset?')) return;
    setLoading(true);
    try { await deleteDataset(id); await refresh(); } finally { setLoading(false); }
  };

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center gap-3">
        <input type="file" onChange={(e)=>setFile(e.target.files?.[0] ?? null)} />
        <button className="rounded-full bg-[#00C48C] px-3 py-1 text-black" onClick={handleUpload} disabled={!file||loading}>Upload</button>
        <button className="rounded-full border px-3 py-1" onClick={refresh} disabled={loading}>Refresh</button>
      </div>
      <div className="space-y-3">
        {datasets.map(d => (
          <div key={d._id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D121F] px-4 py-3">
            <div>
              <div className="font-semibold">{d.name}</div>
              <div className="text-sm text-slate-400">{d.columns?.slice(0,4).join(', ')}</div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-full border px-3 py-1" onClick={()=>handleAnalyze(d._id)} disabled={loading}>Analyze</button>
              <button className="rounded-full border px-3 py-1" onClick={()=>handleDelete(d._id)} disabled={loading}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {analysis && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E131F] p-4">
          <h4 className="mb-2 font-semibold">Analysis</h4>
          <pre className="text-xs">{JSON.stringify(analysis, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
