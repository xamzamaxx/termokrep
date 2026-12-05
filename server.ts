import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  buildTeplodomSystemInstruction,
  parseChatRequest,
  sanitizeAiChatResponse,
} from './src/utils/aiChatContract.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';
const FALLBACK_MODEL_NAME = 'gemini-3.1-flash-lite';

const CHAT_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Concise, helpful consultant reply in the active language.',
    },
    recommendedProductId: {
      type: Type.STRING,
      description:
        'Optional exact product id from the official catalog (e.g. tk-m-160, tk-a-200) when recommending a dowel.',
    },
    recommendedPackSize: {
      type: Type.INTEGER,
      description: 'Optional pack size: 50, 100, or 250.',
    },
    suggestedPacks: {
      type: Type.INTEGER,
      description: 'Optional positive integer number of packs to add to cart.',
    },
    quickReplies: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: '2 to 3 short follow-up prompt buttons in the reply language.',
    },
  },
  required: ['reply', 'quickReplies'],
};

const DEFAULT_FALLBACK_REPLIES = {
  ru: ['Газобетон 100 мм минвата', 'Скорость монтажа 1 сек', 'Адрес и доставка'],
  ky: ['Газобетон 100 мм минвата', '1 секундда орнотуу', 'Дарек жана жеткирүү'],
  en: ['Aerated concrete 100mm wool', '1-second gun speed', 'Address & delivery'],
} as const;

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 12_000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorStatus(error: unknown): number {
  if (error && typeof error === 'object') {
    const err = error as { status?: unknown; code?: unknown };
    if (typeof err.status === 'number') return err.status;
    if (typeof err.code === 'number') return err.code;
  }
  return 502;
}

async function generateWithRetry<T>(
  operation: () => Promise<T>,
  maxAttempts = 2
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      const status = getErrorStatus(err);
      const isRetryable = status === 500 || status === 503 || status === 504;
      if (!isRetryable || attempt === maxAttempts - 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  const RATE_LIMIT_WINDOW_MS = 60_000;
  const RATE_LIMIT_MAX_REQUESTS = 30;
  const ipHits = new Map<string, number[]>();

  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  app.post('/api/chat', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    const now = Date.now();
    const recent = (ipHits.get(clientIp) ?? []).filter(
      (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );
    if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
      ipHits.set(clientIp, recent);
      res.status(429).json({
        error: 'Too many chat requests. Please wait a moment.',
        code: 'RESOURCE_EXHAUSTED',
      });
      return;
    }
    recent.push(now);
    ipHits.set(clientIp, recent);
    if (ipHits.size > 1000) {
      ipHits.clear();
    }

    const parsed = parseChatRequest(req.body);
    if (!parsed.ok) {
      res.status(400).json({ error: parsed.error, code: 'INVALID_REQUEST' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const { message, history, locale } = parsed.data;
    const systemInstruction = buildTeplodomSystemInstruction(locale);
    const contents = [
      ...history.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    try {
      let response;
      try {
        response = await generateWithRetry(
          () =>
            ai.models.generateContent({
              model: MODEL_NAME,
              contents,
              config: {
                systemInstruction,
                responseMimeType: 'application/json',
                responseSchema: CHAT_RESPONSE_SCHEMA,
                thinkingConfig: {
                  thinkingLevel: ThinkingLevel.LOW,
                },
              },
            }),
          1
        );
      } catch (primaryError) {
        const primaryStatus = getErrorStatus(primaryError);
        if (
          primaryStatus === 503 ||
          primaryStatus === 502 ||
          primaryStatus === 500 ||
          primaryStatus === 504
        ) {
          response = await generateWithRetry(
            () =>
              ai.models.generateContent({
                model: FALLBACK_MODEL_NAME,
                contents,
                config: {
                  systemInstruction,
                  responseMimeType: 'application/json',
                  responseSchema: CHAT_RESPONSE_SCHEMA,
                },
              }),
            2
          );
        } else {
          throw primaryError;
        }
      }

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'Empty response returned by AI model.',
          code: 'EMPTY_RESPONSE',
        });
        return;
      }

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        parsedJson = { reply: rawText, quickReplies: [] };
      }

      const payload = sanitizeAiChatResponse(
        parsedJson,
        [...DEFAULT_FALLBACK_REPLIES[locale]]
      );

      if (!payload.reply) {
        res.status(502).json({
          error: 'AI model returned an empty reply.',
          code: 'EMPTY_REPLY',
        });
        return;
      }

      res.json(payload);
    } catch (error) {
      const status = getErrorStatus(error);
      const errName = error instanceof Error ? error.name : 'UnknownError';
      console.error(`[api/chat] Gemini request failed (status=${status}, name=${errName})`);
      if (status === 429) {
        res.status(429).json({
          error: 'AI quota exceeded. Please try again shortly.',
          code: 'RESOURCE_EXHAUSTED',
        });
        return;
      }
      if (status === 400 || status === 401 || status === 403) {
        res.status(status).json({
          error: 'AI service rejected the API key or request.',
          code: 'AUTH_ERROR',
        });
        return;
      }
      if (status === 404) {
        res.status(502).json({
          error: 'Requested AI model is unavailable.',
          code: 'MODEL_NOT_FOUND',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach AI assistant right now.',
        code: 'UPSTREAM_ERROR',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
