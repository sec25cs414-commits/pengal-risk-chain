import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerSupabase } from '@/lib/supabase/server';

const AuditSchema = z.object({
  actorName: z.string().min(1),
  actorRole: z.string().min(1),
  action: z.string().min(1),
  target: z.string().min(1),
  panchayatId: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = AuditSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid audit payload' }, { status: 400 });
    }

    const supabase = createServerSupabase();
    if (supabase) {
      await supabase.from('audit_logs').insert({
        actor_name: parsed.data.actorName,
        actor_role: parsed.data.actorRole,
        action: parsed.data.action,
        target: parsed.data.target,
        panchayat_id: parsed.data.panchayatId,
      });
    }

    return NextResponse.json({ ok: true, persistedTo: supabase ? 'supabase' : 'demo_state' });
  } catch {
    return NextResponse.json({ error: 'Failed to log audit event' }, { status: 400 });
  }
}
