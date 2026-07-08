const { askGemini } = require('../ai/geminiClient');

function buildPrompt(dataset, question) {
  const summary = dataset.summary || {};
  const rowCount = dataset.rowCount || (dataset.records || []).length;
  const sampleRows = (dataset.records || []).slice(0, 5);
  return `You are a data analyst. A user has uploaded a dataset named "${dataset.name}" with ${rowCount} rows and ${dataset.columns?.length || 0} columns.

Dataset summary:
${JSON.stringify(summary, null, 2)}

Sample rows:
${JSON.stringify(sampleRows, null, 2)}

Question: ${question}

Provide a concise, actionable answer and highlight any relevant insights from the data.`;
}

async function queryDatasetWithAI(dataset, question) {
  const prompt = buildPrompt(dataset, question);
  const answer = await askGemini(prompt, { maxTokens: 512 });
  return answer;
}

module.exports = { queryDatasetWithAI };
