import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const responseCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000;

function getApiKeys(): string[] {
  const envKeys = process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || '';
  return envKeys.split(',').map((k) => k.trim()).filter(Boolean);
}

const FALLBACK_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];

export async function POST(req: NextRequest) {
  try {
    const { text, tone, accent } = await req.json();

    if (!text || !tone) {
      return NextResponse.json(
        { error: 'Parameter teks dan tone wajib disertakan.' },
        { status: 400 }
      );
    }

    const cacheKey = `tone:${tone}:${accent || 'en-US'}:${text.trim()}`;
    const cached = responseCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return NextResponse.json(cached.data);
    }

    const apiKeys = getApiKeys();
    if (apiKeys.length === 0) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEYS belum dikonfigurasi di Vercel.' },
        { status: 500 }
      );
    }

    const prompt = `Rewrite the following text into a "${tone}" tone and style, strictly adhering to standard "${accent || 'en-US'}" dialect spelling and vocabulary rules.

Original Text:
"${text}"

Respond EXCLUSIVELY with a valid JSON object matching this exact structure:
{
  "rewrittenText": "The transformed and rewritten text in the target tone"
}`;

    const shuffledKeys = [...apiKeys].sort(() => Math.random() - 0.5);
    let lastError: any = null;
    let responseText = '';

    outerLoop: for (const apiKey of shuffledKeys) {
      const ai = new GoogleGenAI({ apiKey });

      for (const modelName of FALLBACK_MODELS) {
        try {
          const result = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: { responseMimeType: 'application/json' },
          });

          if (result && result.text) {
            responseText = result.text;
            lastError = null;
            break outerLoop;
          }
        } catch (err: any) {
          lastError = err;
        }
      }
    }

    if (!responseText) {
      throw lastError || new Error('Semua pemanggilan API gagal.');
    }

    const parsedData = JSON.parse(responseText);

    const responseData = {
      originalText: text,
      correctedText: parsedData.rewrittenText || text,
      rewrittenText: parsedData.rewrittenText || text,
      tone,
      accent: accent || 'en-US',
      timestamp: Date.now(),
    };

    responseCache.set(cacheKey, { data: responseData, timestamp: Date.now() });

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Error in /api/rewrite-tone route:', error);
    return NextResponse.json(
      { error: 'Gagal merestrukturisasi gaya bahasa.' },
      { status: 500 }
    );
  }
}