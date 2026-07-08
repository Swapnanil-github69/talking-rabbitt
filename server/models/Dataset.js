const mongoose = require('mongoose');
const { Schema } = mongoose;

const DatasetSchema = new Schema({
  name: { type: String, required: true },
  originalName: { type: String },
  columns: [String],
  records: { type: [Schema.Types.Mixed], default: [] },
  metadata: {
    type: Schema.Types.Mixed,
    default: {},
  },
  summary: {
    type: Schema.Types.Mixed,
    default: {},
  },
  qualityScore: { type: Number, default: 0 },
  fileType: { type: String },
  rowCount: { type: Number, default: 0 },
  columnCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

DatasetSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Dataset', DatasetSchema);
