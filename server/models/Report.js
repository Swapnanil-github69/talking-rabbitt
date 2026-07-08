const mongoose = require('mongoose');
const { Schema } = mongoose;

const ReportSchema = new Schema({
  datasetId: { type: Schema.Types.ObjectId, ref: 'Dataset', required: true },
  title: { type: String, required: true },
  content: { type: Schema.Types.Mixed, required: true },
  generatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Report', ReportSchema);
