import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 8000,
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim(),
};

export function hasValidGeminiKey() {
  return Boolean(config.geminiApiKey && config.geminiApiKey.length > 10 && !config.geminiApiKey.startsWith('your_'));
}
