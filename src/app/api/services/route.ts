import { NextResponse } from 'next/server';
import { PANCHAYATS, getDemoServicesForGp } from '@/data/mockData';
import { NearbyServiceItem } from '@/types';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const panchayatId = searchParams.get('panchayatId') || PANCHAYATS[0].id;
  const lat = searchParams.get('lat') || '12.903';
  const lng = searchParams.get('lng') || '79.461';
  const q = (searchParams.get('q') || '').trim().toLowerCase();

  const gp = PANCHAYATS.find((p) => p.id === panchayatId) || PANCHAYATS[0];
  const mapsKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!mapsKey) {
    const demo = getDemoServicesForGp(gp).filter((s) =>
      q ? s.name.toLowerCase().includes(q) || s.category.includes(q) : true
    );
    return NextResponse.json({ services: demo, source: 'demo_directory' });
  }

  try {
    const queries: Array<{ cat: NearbyServiceItem['category']; keyword: string }> = [
      { cat: 'anganwadi', keyword: q || 'Anganwadi centre' },
      { cat: 'hospital', keyword: q || 'Primary Health Centre hospital' },
      { cat: 'osc', keyword: q || 'Sakhi One Stop Centre women' },
    ];

    const results: NearbyServiceItem[] = [];
    for (const item of queries) {
      const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=15000&keyword=${encodeURIComponent(item.keyword)}&key=${mapsKey}`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const first = (data.results || [])[0];
      if (first) {
        results.push({
          id: first.place_id || `${item.cat}-1`,
          category: item.cat,
          name: first.name,
          address: first.vicinity || 'Nearby location',
          distanceKm: 2.5,
          source: 'google_places',
        });
      }
    }

    if (results.length === 0) {
      return NextResponse.json({ services: getDemoServicesForGp(gp), source: 'demo_directory' });
    }
    return NextResponse.json({ services: results, source: 'google_places' });
  } catch {
    return NextResponse.json({ services: getDemoServicesForGp(gp), source: 'demo_directory' });
  }
}
