const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export async function listDatasets() {
  const res = await fetch(`${BASE}/api/datasets`);
  return res.json();
}

export async function uploadDataset(file: File) {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(`${BASE}/api/upload`, { method: 'POST', body: fd });
  return res.json();
}

export async function getDataset(id: string) {
  const res = await fetch(`${BASE}/api/datasets/${id}`);
  return res.json();
}

export async function getRecords(id: string, page = 1, limit = 100) {
  const res = await fetch(`${BASE}/api/datasets/${id}/records?page=${page}&limit=${limit}`);
  return res.json();
}

export async function analyzeDataset(id: string) {
  const res = await fetch(`${BASE}/api/datasets/${id}/analyze`, { method: 'POST' });
  return res.json();
}

export async function deleteDataset(id: string) {
  const res = await fetch(`${BASE}/api/datasets/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function queryDataset(datasetId: string, question: string) {
  const res = await fetch(`${BASE}/api/query`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ datasetId, question }) });
  return res.json();
}
