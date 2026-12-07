'use client';

import React from 'react';
import { ShieldCheck, FileText, AlertTriangle, BookOpen } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AboutPage() {
  const { auditLogs, lang } = useApp();
  const isTa = lang === 'ta';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
          <BookOpen className="w-5 h-5" />
          <h1 className="text-lg font-extrabold">
            {isTa ? 'திட்ட வழிமுறை, தனியுரிமை & வரம்புகள்' : 'Method, Privacy & Honest Limits'}
          </h1>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1.5">
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">Method in Plain Words</h2>
            <p>
              Each village tracks 21 women-friendly indicators across 5 life stages. Risk carries forward across stages using{' '}
              <code>adjusted = min(100, own + 0.25 × previous)</code>. Actions are ranked by{' '}
              <code>priority = (gap × weight) / effort</code> so departments fix the highest-impact gaps first.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1.5">
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-white">DPDP Privacy & Safety</h2>
            <ul className="list-disc pl-4 space-y-1">
              <li>Explicit consent required before viewing or forwarding any woman’s data.</li>
              <li>Supabase Row-Level Security restricts helpers to assigned families only.</li>
              <li>Every view, consent change, and forwarded message is audit-logged.</li>
              <li>The AI only suggests; a human always makes the final decision.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Data Sources & Transparency */}
      <section className="rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 p-5 space-y-2 text-xs text-amber-950 dark:text-amber-200">
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span>Data Sources, Privacy & Limits</span>
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>All 6 village profiles, 18 beneficiary records, and 2023–2025 figures are illustrative sample data (no real personal data).</li>
          <li>Life-stage scores use transparent rule-based weighting; final decisions are always made by human field workers and Panchayat leaders.</li>
          <li>Tamil Voice-Over uses browser <code>speechSynthesis</code> (<code>ta-IN</code>); live AI Q&amp;A and map lookup integrate with Claude and Google Places APIs.</li>
        </ul>
      </section>

      {/* Live Audit Log */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-extrabold text-sm">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Audit Log — Who Viewed What ({auditLogs.length})</span>
          </div>
          <FileText className="w-4 h-4 text-slate-400" />
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1"
            >
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{log.action}</div>
                <div className="text-[11px] text-slate-500">
                  {log.actorName} ({log.actorRole}) • Target: {log.target} • GP: {log.panchayatId}
                </div>
              </div>
              <span className="text-[10px] text-slate-400 shrink-0">
                {new Date(log.createdAt).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
