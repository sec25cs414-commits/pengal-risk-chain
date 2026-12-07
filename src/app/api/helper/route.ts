import { NextResponse } from 'next/server';
import { SYNTHETIC_FAMILIES } from '@/data/mockData';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const workerId = searchParams.get('workerId');
  const panchayatId = searchParams.get('panchayatId');

  if (!workerId) {
    return NextResponse.json({ error: 'workerId query parameter is required' }, { status: 400 });
  }

  const supabase = createServerSupabase();
  if (supabase) {
    let query = supabase.from('families').select('*').eq('assigned_worker_id', workerId);
    if (panchayatId) query = query.eq('panchayat_id', panchayatId);
    const { data, error } = await query;
    if (!error && data) {
      return NextResponse.json({ families: data, source: 'supabase' });
    }
  }

  // Strictly scoped demo fallback
  const filtered = SYNTHETIC_FAMILIES.filter(
    (f) => f.assignedWorkerId === workerId && (!panchayatId || f.panchayatId === panchayatId)
  );
  return NextResponse.json({ families: filtered, source: 'demo' });
}
