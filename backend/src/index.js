import app from './app.js';
import { config, hasValidGeminiKey } from './config.js';

app.listen(config.port, () => {
  console.log(
    `MarketMate AI backend running on http://localhost:${config.port} (aiMode: ${hasValidGeminiKey() ? 'gemini' : 'fallback'})`
  );
});
