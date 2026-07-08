const Dataset = require('../models/Dataset');
const { queryDatasetWithAI } = require('../services/aiService');

async function queryDataset(req, res) {
  const { datasetId, question } = req.body;
  if (!datasetId || !question) {
    return res.status(400).json({ error: 'datasetId and question required' });
  }

  try {
    const dataset = await Dataset.findById(datasetId).lean();
    if (!dataset) return res.status(404).json({ error: 'Dataset not found' });

    if (!process.env.OPENAI_API_KEY) {
      return res.json({
        answer: 'AI integration is not configured. Set OPENAI_API_KEY in your environment to enable this feature.',
        datasetSummary: {
          name: dataset.name,
          rowCount: dataset.rowCount,
          columnCount: dataset.columnCount,
          columns: dataset.columns,
        },
      });
    }

    const answer = await queryDatasetWithAI(dataset, question);
    return res.json({ answer });
  } catch (error) {
    console.error('Query error', error);
    return res.status(500).json({ error: 'Unable to process query' });
  }
}

module.exports = { queryDataset };
