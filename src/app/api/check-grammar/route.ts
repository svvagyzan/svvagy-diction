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
    const { text, accent } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json(
        { error: 'Teks wajib diisi untuk dianalisis.' },
        { status: 400 }
      );
    }

    const cacheKey = `grammar:${accent || 'en-US'}:${text.trim()}`;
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

    const prompt = `You are an expert grammar and linguistic editor specializing in standard "${accent || 'en-US'}" regional dialect.
Analyze the following text for spelling, grammar, punctuation, dialect consistency, and style issues.

Original Text:
"${text}"

Respond EXCLUSIVELY with a valid JSON object matching this exact structure:
{
  "correctedText": "The fully corrected text",
  "issues": [
    {
      "id": "issue-1",
      "original": "misspelled word or wrong phrase",
      "suggestion": "corrected word",
      "type": "spelling",
      "explanation": "Clear explanation of why this was corrected according to standard ${accent || 'en-US'} rules."
    }
  ],
  "summary": {
    "overallAssessment": "Brief assessment",
    "readabilityScore": 85,
    "gradeLevel": "Grade 10",
    "detectedTone": "Formal",
    "clarityRating": "High",
    "totalIssuesCount": 1
  }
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
          console.warn(`Key ${apiKey.substring(0, 8)}... Error status ${err?.status || 'Unknown'}: ${err?.message}. Mencoba key berikutnya...`);
          lastError = err;
          if (err?.status === 401 || err?.status === 403) {
            break;
          }
        }
      }
    }

    if (!responseText) {
      throw lastError || new Error('Semua API Key gagal merespons.');
    }

    const parsedData = JSON.parse(responseText);

    const responseData = {
      originalText: text,
      correctedText: parsedData.correctedText || text,
      issues: parsedData.issues || [],
      summary: parsedData.summary || {
        overallAssessment: 'Pemeriksaan selesai.',
        readabilityScore: 80,
        gradeLevel: 'Umum',
        detectedTone: 'Netral',
        clarityRating: 'High',
        totalIssuesCount: (parsedData.issues || []).length,
      },
      accent: accent || 'en-US',
      timestamp: Date.now(),
    };

    responseCache.set(cacheKey, { data: responseData, timestamp: Date.now() });

    return NextResponse.json(responseData);
  } catch (error: any) {
    console.error('Final Error in /api/check-grammar:', error);
    return NextResponse.json(
      { error: 'Gagal memproses teks. Silakan periksa status API Key di Vercel.' },
      { status: 500 }
    );
  }
}