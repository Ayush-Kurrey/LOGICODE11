import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini AI client server-side securely
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // AI Tutor API endpoint
  app.post('/api/ai-tutor', async (req, res) => {
    try {
      const { prompt, context, level } = req.body;
      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const systemInstruction = `You are LogiCode AI, a friendly, encouraging, and expert coding tutor for students learning Web Foundations, Python, Data Science, JavaScript, CSS, Git, and Prompt Engineering. 
      Keep explanations clear, concise, and pedagogical. Include clean code examples when helpful. 
      Student context: Level is ${level || 'beginner'}. Course context: ${context || 'General coding'}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt.trim(),
        config: {
          systemInstruction,
        },
      });

      res.json({ answer: response.text || 'No response generated.' });
    } catch (error: any) {
      console.error('AI Tutor error:', error);
      const status = typeof error?.status === 'number' ? error.status : 500;
      res.status(status).json({ error: error?.message || 'Failed to generate AI response' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production' || !fs.existsSync(path.resolve(__dirname, 'vite.config.ts'));

  if (!isProd) {
    // Create Vite server in middleware mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`LogiCode server running on http://localhost:${port}`);
  });
}

startServer();
