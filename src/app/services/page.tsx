'use client';

import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Search, Building } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { NearbyServiceItem } from '@/types';
import { getDemoServicesForGp } from '@/data/mockData';

export default function NearbyServicesPage() {
  const { panchayats, selectedPanchayatId, setSelectedPanchayatId, currentPanchayat, lang } =
    useApp();
  const isTa = lang === 'ta';
  const [services, setServices] = useState<NearbyServiceItem[]>(() =>
    getDemoServicesForGp(currentPanchayat)
  );
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const loadServices = async (searchText = query) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        panchayatId: currentPanchayat.id,
        lat: String(currentPanchayat.lat),
        lng: String(currentPanchayat.lng),
        q: searchText,
      });
      const res = await fetch(`/api/services?${params.toString()}`);
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setServices(data.services || []);
    } catch {
      setServices(getDemoServicesForGp(currentPanchayat));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices('');
  }, [currentPanchayat.id]);

  const catBadge: Record<NearbyServiceItem['category'], string> = {
    anganwadi: 'bg-teal-100 text-teal-900 border-teal-300',
    hospital: 'bg-amber-100 text-amber-900 border-amber-300',
    osc: 'bg-red-100 text-red-900 border-red-300',
  };

  const catLabel: Record<NearbyServiceItem['category'], string> = {
    anganwadi: 'Anganwadi Centre',
    hospital: 'Hospital / PHC',
    osc: 'Sakhi One Stop Centre',
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-extrabold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-teal-600" />
              <span>{isTa ? 'அருகிலுள்ள சேவை மையங்கள்' : 'Nearby Support Services'}</span>
            </h1>
            <p className="text-xs text-slate-500">
              Anganwadi centres, Primary Health Centres / Hospitals, and Sakhi One Stop Centres.
            </p>
          </div>
          <select
            value={selectedPanchayatId}
            onChange={(e) => setSelectedPanchayatId(e.target.value)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-bold"
          >
            {panchayats.map((gp) => (
              <option key={gp.id} value={gp.id}>
                {isTa ? gp.nameTa : gp.nameEn}
              </option>
            ))}
          </select>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadServices(query);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Anganwadi, hospital, One Stop Centre..."
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-bold inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </form>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 p-8 text-center text-sm text-slate-500">
          Searching nearby centres...
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 p-8 text-center text-sm text-slate-500">
          No matching centres found. Clear search to view village defaults.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {services.map((srv) => (
            <article
              key={srv.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5"
            >
              <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${catBadge[srv.category]}`}>
                {catLabel[srv.category]}
              </span>
              <h2 className="text-sm font-extrabold flex items-start gap-1.5">
                <Building className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{srv.name}</span>
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">{srv.address}</p>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold text-teal-700 dark:text-teal-300">
                  ~{srv.distanceKm} km away
                </span>
                {srv.phone && (
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Phone className="w-3.5 h-3.5" />
                    {srv.phone}
                  </span>
                )}
              </div>
              <div className="text-[10px] text-slate-400">
                Source: {srv.source === 'google_places' ? 'Google Maps Places' : 'Gram Panchayat Directory'}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
