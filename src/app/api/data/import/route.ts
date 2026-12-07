import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase } from '@/lib/supabase/server';

const ImportBodySchema = z.object({
  rows: z.array(
    z
      .object({
        panchayatId: z.string().min(1),
        year: z.number().int(),
        indicatorId: z.string().min(1),
        num: z.number().int().min(0),
        den: z.number().int().positive(),
      })
      .refine((r) => r.num <= r.den, { message: 'Numerator exceeds denominator' })
  ),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ImportBodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed (numerator must be <= denominator)' },
        { status: 400 }
      );
    }

    const supabase = createServerSupabase();
    if (supabase) {
      const payload = parsed.data.rows.map((r) => ({
        panchayat_id: r.panchayatId,
        year: r.year,
        indicator_id: r.indicatorId,
        numerator: r.num,
        denominator: r.den,
      }));
      await supabase
        .from('panchayat_indicators')
        .upsert(payload, { onConflict: 'panchayat_id,year,indicator_id' });
    }

    return NextResponse.json({
      ok: true,
      imported: parsed.data.rows.length,
      persistedTo: supabase ? 'supabase' : 'demo_state',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid CSV import payload' }, { status: 400 });
  }
}
