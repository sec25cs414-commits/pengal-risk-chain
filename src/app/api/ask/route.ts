import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import { TAMIL_SAFE_QA_FALLBACK } from '@/data/mockData';

const AskBodySchema = z.object({
  question: z.string().min(2).max(500),
});

function pickSafeFallback(question: string): string {
  const lower = question.toLowerCase();
  if (lower.includes('pension') || lower.includes('ஓய்வூதியம்') || lower.includes('widow')) {
    return TAMIL_SAFE_QA_FALLBACK[0].aTa;
  }
  if (lower.includes('pregnan') || lower.includes('anc') || lower.includes('கர்ப்பிணி')) {
    return TAMIL_SAFE_QA_FALLBACK[1].aTa;
  }
  if (lower.includes('school') || lower.includes('class') || lower.includes('பள்ளி') || lower.includes('9')) {
    return TAMIL_SAFE_QA_FALLBACK[2].aTa;
  }
  if (lower.includes('weight') || lower.includes('child') || lower.includes('எடை') || lower.includes('குழந்தை')) {
    return TAMIL_SAFE_QA_FALLBACK[3].aTa;
  }
  if (lower.includes('shg') || lower.includes('loan') || lower.includes('கடன்') || lower.includes('சுயஉதவி')) {
    return TAMIL_SAFE_QA_FALLBACK[4].aTa;
  }
  return 'உங்கள் கேள்விக்குத் தேவையான திட்ட வழிகாட்டுதலுக்கு அருகிலுள்ள அங்கன்வாடி அல்லது ASHA பணியாளரைச் சந்திக்கவும். உங்கள் ஆதார் மற்றும் வங்கிப் புத்தகத்துடன் ஊராட்சி இ-சேவை மையத்திலும் உதவி பெறலாம்.';
}

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = AskBodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid question input' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        answerTa: pickSafeFallback(parsed.data.question),
        source: 'fallback',
      });
    }

    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-latest',
      max_tokens: 220,
      system:
        'You help rural Tamil Nadu women and girls access Gram Panchayat welfare schemes. ' +
        'Reply ONLY in simple, respectful Tamil in at most 3 short sentences. ' +
        'NEVER invent scheme eligibility rules, rupee amounts, or dates. ' +
        'Always end by directing her to her ASHA or Anganwadi worker.',
      messages: [{ role: 'user', content: parsed.data.question }],
    });

    const textBlock = message.content.find((b) => b.type === 'text');
    const answerTa = textBlock && 'text' in textBlock ? textBlock.text.trim() : pickSafeFallback(parsed.data.question);

    return NextResponse.json({
      answerTa,
      source: 'claude',
    });
  } catch {
    return NextResponse.json({
      answerTa: pickSafeFallback(''),
      source: 'fallback',
      fallbackNotice: 'Claude API request failed — showing safe Tamil fallback directing to ASHA / Anganwadi worker.',
    });
  }
}
