const express = require('express');
const { queryDataset } = require('../controllers/queryController');

const router = express.Router();

router.post('/', queryDataset);

module.exports = router;
