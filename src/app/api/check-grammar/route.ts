import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const { text, accent } = await req.json();

    if (!text || typeof text !== 'string' || !text.trim()) {
      return NextResponse.json(
        { error: 'Teks wajib diisi untuk dianalisis.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY tidak ditemukan di .env.local server.' },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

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

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    const parsedData = JSON.parse(jsonText);

    return NextResponse.json({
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
    });
  } catch (error: any) {
    console.error('Error in /api/check-grammar route:', error);
    return NextResponse.json(
      { error: error?.message || 'Terjadi kesalahan saat menghubungi API Gemini.' },
      { status: 500 }
    );
  }
}