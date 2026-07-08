const OpenAI = require('openai');

function createGeminiClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is required for Gemini integration');
  }
  return new OpenAI({ apiKey });
}

async function askGemini(prompt, options = {}) {
  const client = createGeminiClient();
  const response = await client.responses.create({
    model: options.model || 'gemini-2.5-flash',
    input: prompt,
    max_output_tokens: options.maxTokens || 512,
  });
  const output = response.output?.[0]?.content?.[0]?.text || '';
  return output;
}

module.exports = { askGemini };
