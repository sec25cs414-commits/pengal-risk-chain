'use client';

import React from 'react';
import { Volume2, Activity } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { getSignalsForPanchayat } from '@/data/mockData';

export default function SignalsPage() {
  const { panchayats, selectedPanchayatId, setSelectedPanchayatId, currentPanchayat, lang, speak } =
    useApp();
  const isTa = lang === 'ta';
  const rows = getSignalsForPanchayat(currentPanchayat.id);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold">
              {isTa ? 'முன்கூட்டிய எச்சரிக்கை சமிக்ஞைகள்' : 'Early-Warning Signals'}
            </h1>
            <p className="text-xs text-slate-500">
              {isTa ? currentPanchayat.nameTa : currentPanchayat.nameEn}
            </p>
          </div>
        </div>

        <select
          value={selectedPanchayatId}
          onChange={(e) => setSelectedPanchayatId(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-semibold"
          aria-label="Select Panchayat"
        >
          {panchayats.map((gp) => (
            <option key={gp.id} value={gp.id}>
              {isTa ? gp.nameTa : gp.nameEn}
            </option>
          ))}
        </select>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 p-8 text-center text-sm text-slate-500">
          No early signals recorded for this village yet.
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-300">
                <th className="p-3.5 font-extrabold">Signal</th>
                <th className="p-3.5 font-extrabold">Watched</th>
                <th className="p-3.5 font-extrabold">Flagged</th>
                <th className="p-3.5 font-extrabold">Alert Rule</th>
                <th className="p-3.5 font-extrabold">Lead Time</th>
                <th className="p-3.5 font-extrabold">Who Acts</th>
                <th className="p-3.5 font-extrabold">Audio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {rows.map((r) => {
                const rate = Math.round((r.flagged / Math.max(1, r.watched)) * 100);
                const statusBadge =
                  rate >= 15
                    ? 'bg-red-100 text-red-800 border-red-300'
                    : rate >= 8
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-teal-100 text-teal-800 border-teal-300';
                const statusText = rate >= 15 ? 'HIGH' : rate >= 8 ? 'WATCH' : 'LOW';

                return (
                  <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                      {isTa ? r.signalTa : r.signalEn}
                    </td>
                    <td className="p-3.5 font-semibold">{r.watched}</td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-extrabold ${statusBadge}`}>
                        <span>{r.flagged}</span>
                        <span className="text-[10px]">({statusText})</span>
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600 dark:text-slate-300">
                      {isTa ? r.alertRuleTa : r.alertRuleEn}
                    </td>
                    <td className="p-3.5 font-semibold text-teal-700 dark:text-teal-300">
                      {r.leadTimeEn}
                    </td>
                    <td className="p-3.5 font-semibold">
                      {isTa ? r.whoActsTa : r.whoActsEn}
                    </td>
                    <td className="p-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          speak(
                            `${isTa ? r.signalTa : r.signalEn}: ${r.flagged} of ${r.watched} flagged.`,
                            isTa ? 'ta-IN' : 'en-IN'
                          )
                        }
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-100"
                        aria-label={`Listen to ${r.signalEn}`}
                      >
                        <Volume2 className="w-4 h-4 text-teal-700 dark:text-teal-300" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
