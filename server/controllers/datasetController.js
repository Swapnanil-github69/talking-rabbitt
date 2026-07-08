const { validateFile } = require('../utils/validateUpload');
const datasetService = require('../services/datasetService');

async function uploadDataset(req, res) {
  try {
    validateFile(req.file);
    const { dataset, insights } = await datasetService.createDataset({
      buffer: req.file.buffer,
      originalname: req.file.originalname,
    });
    return res.status(201).json({ id: dataset._id, dataset, insights });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}

async function listDatasets(req, res) {
  try {
    const datasets = await datasetService.listDatasets();
    return res.status(200).json(datasets);
  } catch (error) {
    return res.status(500).json({ error: 'Unable to fetch datasets' });
  }
}

async function getDataset(req, res) {
  try {
    const dataset = await datasetService.getDatasetById(req.params.id);
    if (!dataset) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json(dataset);
  } catch (error) {
    return res.status(500).json({ error: 'Unable to fetch dataset' });
  }
}

async function deleteDataset(req, res) {
  try {
    const deleted = await datasetService.deleteDataset(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json({ message: 'Dataset deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Unable to delete dataset' });
  }
}

async function getDatasetSummary(req, res) {
  try {
    const summary = await datasetService.getDatasetSummary(req.params.id);
    if (!summary) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json({ summary });
  } catch (error) {
    return res.status(500).json({ error: 'Unable to generate summary' });
  }
}

async function getDatasetAnalytics(req, res) {
  try {
    const analytics = await datasetService.getDatasetAnalytics(req.params.id);
    if (!analytics) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json({ analytics });
  } catch (error) {
    return res.status(500).json({ error: 'Unable to generate analytics' });
  }
}

async function analyzeDataset(req, res) {
  try {
    const analytics = await datasetService.getDatasetAnalytics(req.params.id);
    if (!analytics) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json(analytics);
  } catch (error) {
    return res.status(500).json({ error: 'Unable to perform analysis' });
  }
}

async function getDatasetRecords(req, res) {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 100;
    const records = await datasetService.getDatasetRecords(req.params.id, page, limit);
    if (!records) return res.status(404).json({ error: 'Dataset not found' });
    return res.status(200).json(records);
  } catch (error) {
    return res.status(500).json({ error: 'Unable to fetch dataset records' });
  }
}

module.exports = {
  uploadDataset,
  listDatasets,
  getDataset,
  deleteDataset,
  getDatasetSummary,
  getDatasetAnalytics,
  analyzeDataset,
  getDatasetRecords,
};
