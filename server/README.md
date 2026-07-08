Server for Talking Rabbitt

Quick start

1. Install dependencies

```bash
cd server
npm install
```

2. Copy `.env.example` to `.env` and set `MONGO_URI` (local MongoDB or Atlas).

3. Run in development

```bash
npm run dev
```

API endpoints

- `POST /api/upload` multipart form file field `file` (CSV or XLSX)
- `GET /api/datasets` list uploaded datasets
- `GET /api/datasets/:id/summary` simple numeric summary
- `POST /api/query` JSON `{ datasetId, question }` placeholder conversational endpoint
