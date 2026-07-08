const XLSX = require('xlsx');
const { parse } = require('csv-parse/sync');

function coerceValue(value) {
  if (value === null || value === undefined || value === '') return null;
  const str = String(value).trim();
  if (str === '') return null;
  const cleaned = str.replace(/\$/g, '').replace(/,/g, '');
  if (/^[-+]?[0-9]+(\.[0-9]+)?$/.test(cleaned)) return Number(cleaned);
  const date = new Date(str);
  if (!Number.isNaN(date.getTime())) return date;
  if (/^\d{1,3}%$/.test(str)) return Number(str.replace('%', '')) / 100;
  return str;
}

function detectType(values) {
  const nonNull = values.filter((v) => v !== null && v !== undefined);
  if (!nonNull.length) return 'unknown';
  const dateCount = nonNull.filter((v) => v instanceof Date).length;
  const numberCount = nonNull.filter((v) => typeof v === 'number' && !Number.isNaN(v)).length;
  const boolCount = nonNull.filter((v) => typeof v === 'boolean').length;
  const stringCount = nonNull.filter((v) => typeof v === 'string').length;
  if (dateCount / nonNull.length > 0.7) return 'date';
  if (numberCount / nonNull.length > 0.7) return 'number';
  if (boolCount / nonNull.length > 0.7) return 'boolean';
  if (stringCount / nonNull.length > 0.7) return 'string';
  return 'mixed';
}

function normalizeHeaders(headers) {
  return headers.map((h) => String(h || '').trim()).map((h) => h.replace(/\s+/g, ' ').replace(/[^a-zA-Z0-9 _-]/g, ''));
}

function parseBuffer(buffer, originalname) {
  const lower = originalname.toLowerCase();
  let records = [];
  let columns = [];
  let fileType = 'unknown';

  if (lower.endsWith('.csv')) {
    fileType = 'csv';
    const text = buffer.toString('utf8');
    records = parse(text, { columns: true, skip_empty_lines: true, bom: true });
  } else if (lower.endsWith('.xls') || lower.endsWith('.xlsx')) {
    fileType = lower.endsWith('.xls') ? 'xls' : 'xlsx';
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    records = XLSX.utils.sheet_to_json(sheet, { defval: null });
  } else {
    throw new Error('Unsupported file type');
  }

  if (!Array.isArray(records)) {
    throw new Error('Unable to parse file');
  }

  columns = records.length ? Object.keys(records[0]).map((key) => String(key)) : [];
  columns = normalizeHeaders(columns);

  records = records.map((record) => {
    const normalized = {};
    columns.forEach((col) => {
      normalized[col] = coerceValue(record[col]);
    });
    return normalized;
  });

  return { records, columns, fileType };
}

function getColumnStats(records, columns) {
  const stats = {};
  const totalRows = records.length;
  const sample = records.slice(0, 1000);

  for (const column of columns) {
    const values = sample.map((row) => row[column]);
    const nonNull = values.filter((v) => v !== null && v !== undefined);
    const type = detectType(nonNull);
    const missing = values.length - nonNull.length;
    const unique = new Set(nonNull.map((v) => (v instanceof Date ? v.toISOString() : String(v)))).size;
    const duplicates = values.length - unique - missing;
    const numeric = values.filter((v) => typeof v === 'number' && !Number.isNaN(v));
    const date = values.filter((v) => v instanceof Date);
    const categories = values.filter((v) => typeof v === 'string');
    const currency = values.filter((v) => typeof v === 'string' && /^\$[0-9,]+(\.[0-9]{2})?$/.test(v)).length;
    const percentage = values.filter((v) => typeof v === 'string' && /^[0-9]+(\.[0-9]+)?%$/.test(v)).length;

    stats[column] = {
      type,
      missing,
      unique,
      duplicateRows: Math.max(0, duplicates),
      sampleValues: nonNull.slice(0, 5),
      numericCount: numeric.length,
      dateCount: date.length,
      categoryCount: categories.length,
      isCurrency: currency / Math.max(1, nonNull.length) > 0.6,
      isPercentage: percentage / Math.max(1, nonNull.length) > 0.6,
      min: numeric.length ? Math.min(...numeric) : null,
      max: numeric.length ? Math.max(...numeric) : null,
      avg: numeric.length ? numeric.reduce((a, b) => a + b, 0) / numeric.length : null,
      median: numeric.length ? numeric.sort((a, b) => a - b)[Math.floor(numeric.length / 2)] : null,
      mode: (() => {
        if (!numeric.length && !categories.length) return null;
        const counter = new Map();
        nonNull.forEach((value) => {
          const key = value instanceof Date ? value.toISOString() : String(value);
          counter.set(key, (counter.get(key) || 0) + 1);
        });
        let best = null;
        let bestCount = 0;
        for (const [key, count] of counter.entries()) {
          if (count > bestCount) { bestCount = count; best = key; }
        }
        return best;
      })(),
    };
  }
  return stats;
}

function profileDataset(records, columns) {
  const rowCount = records.length;
  const columnCount = columns.length;
  const memoryUsage = JSON.stringify(records).length;
  const datasetQuality = Math.max(0, 100 - Math.round((memoryUsage / Math.max(1, rowCount * columnCount)) * 0.8));

  const columnStats = getColumnStats(records, columns);
  const missingValues = columns.reduce((acc, col) => acc + (columnStats[col].missing || 0), 0);
  const duplicateRecords = records.length - new Set(records.map((row) => JSON.stringify(row))).size;

  return {
    rowCount,
    columnCount,
    columns,
    dataTypes: Object.fromEntries(columns.map((col) => [col, columnStats[col].type])),
    missingValues,
    duplicateRecords,
    uniqueValues: Object.fromEntries(columns.map((col) => [col, columnStats[col].unique])),
    memoryUsage,
    datasetQuality,
    potentialIssues: columns.filter((col) => columnStats[col].missing > Math.max(1, rowCount * 0.05)).map((col) => `${col} has high missing values`),
    columnStats,
  };
}

function generateInsights(records, columns) {
  const insights = [];
  const stats = getColumnStats(records, columns);
  const numericColumns = columns.filter((col) => stats[col].type === 'number');
  if (numericColumns.length) {
    const highestGrowth = numericColumns.sort((a, b) => (stats[b].avg || 0) - (stats[a].avg || 0))[0];
    insights.push({
      type: 'top_metric',
      title: `Top performing numeric column is ${highestGrowth}`,
      summary: `The column ${highestGrowth} has the highest average value among numeric fields.`,
    });
  }
  const dateColumns = columns.filter((col) => stats[col].type === 'date');
  if (dateColumns.length) {
    insights.push({
      type: 'time_series',
      title: `Detected date column ${dateColumns[0]}`,
      summary: `This dataset contains a date-style column (${dateColumns[0]}) suitable for time series analysis.`,
    });
  }
  const categoricalColumns = columns.filter((col) => stats[col].type === 'string' && stats[col].unique <= 50);
  if (categoricalColumns.length) {
    insights.push({
      type: 'category_distribution',
      title: `Common categorical field ${categoricalColumns[0]}`,
      summary: `The column ${categoricalColumns[0]} appears categorical and can be used for distribution and segmentation charts.`,
    });
  }
  return insights;
}

module.exports = { parseBuffer, profileDataset, generateInsights };
