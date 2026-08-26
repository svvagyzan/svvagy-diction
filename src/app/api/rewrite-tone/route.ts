import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req: NextRequest) {
  try {
    const { text, tone, accent } = await req.json();

    if (!text || !tone) {
      return NextResponse.json(
        { error: 'Parameter teks dan tone wajib disertakan.' },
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

    const prompt = `Rewrite the following text into a "${tone}" tone and style, strictly adhering to standard "${accent || 'en-US'}" dialect spelling and vocabulary rules.

Original Text:
"${text}"

Respond EXCLUSIVELY with a valid JSON object matching this exact structure:
{
  "rewrittenText": "The transformed and rewritten text in the target tone"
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
      correctedText: parsedData.rewrittenText || text,
      rewrittenText: parsedData.rewrittenText || text,
      tone,
      accent: accent || 'en-US',
      timestamp: Date.now(),
    });
  } catch (error: any) {
    console.error('Error in /api/rewrite-tone route:', error);
    return NextResponse.json(
      { error: error?.message || 'Gagal merestrukturisasi gaya bahasa.' },
      { status: 500 }
    );
  }
}