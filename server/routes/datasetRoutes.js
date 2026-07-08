const express = require('express');
const datasetController = require('../controllers/datasetController');

const router = express.Router();

router.get('/', datasetController.listDatasets);
router.get('/:id', datasetController.getDataset);
router.delete('/:id', datasetController.deleteDataset);
router.get('/:id/summary', datasetController.getDatasetSummary);
router.get('/:id/analytics', datasetController.getDatasetAnalytics);
router.post('/:id/analyze', datasetController.analyzeDataset);
router.get('/:id/records', datasetController.getDatasetRecords);

module.exports = router;
