import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

// Increase payload limit for base64 image uploads
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ limit: '25mb', extended: true }));

// Lazy init Gemini AI instance
function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in secrets/environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// AdSense Verification File Route
app.get('/ads.txt', (req, res) => {
  res.type('text/plain');
  res.send('google.com, pub-1757154317313070, DIRECT, f08c47fec0942fa0\n');
});

// SEO: robots.txt for Search Crawlers & Google AdSense Bot
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Allow: /ads.txt
Allow: /api/health

User-agent: Mediapartners-Google
Allow: /

Sitemap: https://ais-dev-kqubzpt3suh4e3wwkx7pdz-742482366118.asia-east1.run.app/sitemap.xml
`);
});

// SEO: sitemap.xml for Google Search Console
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  const now = new Date().toISOString();
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemapindices.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <url>
    <loc>https://ais-dev-kqubzpt3suh4e3wwkx7pdz-742482366118.asia-east1.run.app/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`);
});

// AI Photorealistic Mockup Generation Route
app.post('/api/generate-mockup', async (req, res) => {
  try {
    const { logoBase64, productType, colorName, colorHex, promptPrefix, placementNotes, modelName } = req.body;

    if (!logoBase64) {
      return res.status(400).json({ success: false, error: 'Logo image is required' });
    }

    const ai = getGenAIClient();
    const model = modelName || 'gemini-3.1-flash-lite-image';

    // Parse base64 header if present
    let rawBase64 = logoBase64;
    let mimeType = 'image/png';

    if (logoBase64.includes(';base64,')) {
      const parts = logoBase64.split(';base64,');
      mimeType = parts[0].replace('data:', '') || 'image/png';
      rawBase64 = parts[1];
    }

    const promptText = `High-end professional studio commercial product photography of merchandise.
Product: ${productType || 'Apparel'} in ${colorName || 'custom color'} (${colorHex || ''}).
Base prompt: ${promptPrefix || 'A crisp studio shot of custom merchandise'}.
Specific placement instruction: Seamlessly apply the provided artwork/logo onto the product at ${placementNotes || 'center chest'}.
Requirements: Realistic fabric folds, soft shadows, natural cloth weave/surface texture visible through artwork, photographic depth of field, sharp studio lighting, commercial quality advertising photo.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: rawBase64,
              mimeType: mimeType,
            },
          },
          {
            text: promptText,
          },
        ],
      },
    });

    let generatedImageUrl: string | null = null;
    let generatedText: string | null = null;

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || 'image/png';
          generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          generatedText = part.text;
        }
      }
    }

    if (!generatedImageUrl) {
      return res.status(500).json({
        success: false,
        error: 'Model did not return an image part. Text output: ' + (generatedText || 'None'),
      });
    }

    return res.json({
      success: true,
      imageUrl: generatedImageUrl,
      promptUsed: promptText,
    });
  } catch (err: any) {
    console.error('Error generating AI mockup:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate AI mockup shot',
    });
  }
});

// AI Logo Analysis & Tech Pack Advice Route
app.post('/api/analyze-logo', async (req, res) => {
  try {
    const { logoBase64, brandName } = req.body;

    if (!logoBase64) {
      return res.status(400).json({ success: false, error: 'Logo is required' });
    }

    const ai = getGenAIClient();

    let rawBase64 = logoBase64;
    let mimeType = 'image/png';

    if (logoBase64.includes(';base64,')) {
      const parts = logoBase64.split(';base64,');
      mimeType = parts[0].replace('data:', '') || 'image/png';
      rawBase64 = parts[1];
    }

    const promptText = `Analyze this brand logo artwork for physical custom merchandise manufacturing (Screen printing, DTG, Embroidery, Laser Engraving).
Brand Name: ${brandName || 'Custom Brand'}
Provide a JSON response with:
1. "sloganIdeas": array of 3 catchy merchandise slogans based on this logo style.
2. "printRecommendations": array of 3 technical printing tips (e.g., minimum thread line weight for embroidery, DTG color matching advice).
3. "paletteSuggestions": array of 3 garment color hex codes that complement this logo.
4. "brandVibe": short 1-sentence description of the visual brand aesthetic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: rawBase64,
              mimeType: mimeType,
            },
          },
          { text: promptText },
        ],
      },
      config: {
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    let parsedData = {};
    try {
      parsedData = JSON.parse(jsonText);
    } catch {
      parsedData = { rawText: jsonText };
    }

    return res.json({
      success: true,
      analysis: parsedData,
    });
  } catch (err: any) {
    console.error('Error analyzing logo:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to analyze logo',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
