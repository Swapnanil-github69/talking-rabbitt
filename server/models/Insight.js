const mongoose = require('mongoose');
const { Schema } = mongoose;

const InsightSchema = new Schema({
  datasetId: { type: Schema.Types.ObjectId, ref: 'Dataset', required: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  payload: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Insight', InsightSchema);
