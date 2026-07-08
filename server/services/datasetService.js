const Dataset = require('../models/Dataset');
const { parseBuffer, profileDataset, generateInsights } = require('../utils/parseDataset');

async function createDataset({ buffer, originalname }) {
  const parsed = parseBuffer(buffer, originalname);
  const { records, columns, fileType } = parsed;
  const profile = profileDataset(records, columns);
  const insights = generateInsights(records, columns);

  const dataset = new Dataset({
    name: originalname,
    originalName: originalname,
    fileType,
    columns,
    records,
    metadata: {
      rowCount: profile.rowCount,
      columnCount: profile.columnCount,
      sampleColumns: columns.slice(0, 10),
      fileType,
    },
    summary: profile,
    qualityScore: profile.datasetQuality,
    rowCount: profile.rowCount,
    columnCount: profile.columnCount,
  });

  await dataset.save();
  return { dataset, insights };
}

async function listDatasets() {
  return Dataset.find().select('name originalName columns createdAt rowCount columnCount qualityScore').sort({ createdAt: -1 }).lean();
}

async function getDatasetById(id) {
  return Dataset.findById(id).lean();
}

async function getDatasetRecords(id, page = 1, limit = 100) {
  const dataset = await Dataset.findById(id).lean();
  if (!dataset) return null;
  const start = (page - 1) * limit;
  const rows = (dataset.records || []).slice(start, start + limit);
  return { page, limit, total: dataset.records.length, rows };
}

async function updateDataset(id, updates) {
  const dataset = await Dataset.findByIdAndUpdate(id, updates, { new: true }).lean();
  return dataset;
}

async function deleteDataset(id) {
  return Dataset.findByIdAndDelete(id).lean();
}

async function getDatasetSummary(id) {
  const dataset = await Dataset.findById(id).lean();
  if (!dataset) return null;
  return {
    id: dataset._id,
    name: dataset.name,
    originalName: dataset.originalName,
    createdAt: dataset.createdAt,
    updatedAt: dataset.updatedAt,
    fileType: dataset.fileType,
    rowCount: dataset.rowCount,
    columnCount: dataset.columnCount,
    qualityScore: dataset.qualityScore,
    columns: dataset.columns,
    metadata: dataset.metadata,
    summary: dataset.summary,
  };
}

async function getDatasetAnalytics(id) {
  const dataset = await Dataset.findById(id).lean();
  if (!dataset) return null;
  const summary = dataset.summary || profileDataset(dataset.records || [], dataset.columns || []);
  const insights = generateInsights(dataset.records || [], dataset.columns || []);
  const chartRecommendations = dataset.columns ? dataset.columns.slice(0, 4).map((name) => ({ column: name, chartType: summary.dataTypes?.[name] === 'date' ? 'line' : summary.dataTypes?.[name] === 'number' ? 'bar' : 'pie' })) : [];
  return {
    summary,
    insights,
    chartRecommendations,
  };
}

async function getRecordSample(id, count = 5) {
  const dataset = await Dataset.findById(id).lean();
  if (!dataset) return null;
  return (dataset.records || []).slice(0, count);
}

module.exports = {
  createDataset,
  listDatasets,
  getDatasetById,
  getDatasetRecords,
  updateDataset,
  deleteDataset,
  getDatasetSummary,
  getDatasetAnalytics,
  getRecordSample,
};
