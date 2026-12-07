'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
  Cell,
} from 'recharts';
import { Building2, Volume2, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  computeIndicators,
  computeLifeStageChain,
  computeTop4Actions,
} from '@/lib/riskEngine';
import RiskChain3D from '@/components/RiskChain3D';

const BAND_UI = {
  green: {
    pill: 'bg-teal-100 text-teal-900 border-teal-400 dark:bg-teal-950 dark:text-teal-200',
    bar: 'bg-teal-600',
    hex: '#0d9488',
    labelEn: 'SAFE / ON TRACK',
    labelTa: 'பாதுகாப்பு',
  },
  amber: {
    pill: 'bg-amber-100 text-amber-900 border-amber-400 dark:bg-amber-950 dark:text-amber-200',
    bar: 'bg-amber-500',
    hex: '#d97706',
    labelEn: 'WATCH / ATTENTION',
    labelTa: 'கவனம் தேவை',
  },
  red: {
    pill: 'bg-red-100 text-red-900 border-red-400 dark:bg-red-950 dark:text-red-200',
    bar: 'bg-red-600',
    hex: '#dc2626',
    labelEn: 'HIGH RISK / ACT FIRST',
    labelTa: 'அதிக அபாயம்',
  },
};

export default function DashboardPage() {
  const {
    panchayats,
    selectedPanchayatId,
    setSelectedPanchayatId,
    currentPanchayat,
    lang,
    speak,
    addAudit,
    pushToast,
  } = useApp();
  const isTa = lang === 'ta';
  const [assignedIds, setAssignedIds] = useState<Record<string, boolean>>({});

  const ratios2025 = currentPanchayat.indicatorsByYear[2025];
  const stages = useMemo(() => computeLifeStageChain(ratios2025), [ratios2025]);
  const top4 = useMemo(() => computeTop4Actions(ratios2025), [ratios2025]);
  const highestStageId = useMemo(
    () => [...stages].sort((a, b) => b.adjusted - a.adjusted)[0]?.id,
    [stages]
  );

  // Multi-year trend chart data (2023 -> 2024 -> 2025)
  const trendData = useMemo(() => {
    return [2023, 2024, 2025].map((yr) => {
      const inds = computeIndicators(currentPanchayat.indicatorsByYear[yr] || ratios2025);
      const getPct = (id: string) => inds.find((x) => x.id === id)?.achievedPct || 0;
      return {
        year: String(yr),
        Class9Transition: getPct('IND-09'),
        EarlyANC: getPct('IND-14'),
        PensionCoverage: getPct('IND-19'),
        ChildWeight: getPct('IND-03'),
      };
    });
  }, [currentPanchayat, ratios2025]);

  const handleAssignAction = (indId: string, dept: string) => {
    setAssignedIds((prev) => ({ ...prev, [indId]: true }));
    addAudit(`Assigned priority action ${indId}`, dept);
    pushToast(`Action ${indId} assigned to ${dept}`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Village / Panchayat Dropdown */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-extrabold text-teal-800 dark:text-teal-300">
            {isTa ? 'ஊராட்சி இடர் சங்கிலி டாஷ்போர்டு' : 'Gram Panchayat Risk Dashboard'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentPanchayat.districtEn} • {currentPanchayat.populationWomen.toLocaleString()} women & girls
          </p>
        </div>

        <div className="sm:w-80">
          <label htmlFor="gp-select" className="block text-[11px] font-bold text-slate-500 mb-1">
            {isTa ? 'கிராம ஊராட்சி தேர்வு' : 'Select Gram Panchayat'}
          </label>
          <select
            id="gp-select"
            value={selectedPanchayatId}
            onChange={(e) => {
              setSelectedPanchayatId(e.target.value);
              pushToast('Updated village dashboard', 'info');
            }}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm font-bold"
          >
            {panchayats.map((gp) => (
              <option key={gp.id} value={gp.id}>
                {isTa ? gp.nameTa : `${gp.nameEn} — ${gp.districtEn}`}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Interactive 3D Risk Chain */}
      <RiskChain3D
        stages={stages}
        title={isTa ? currentPanchayat.nameTa : currentPanchayat.nameEn}
      />

      {/* AI Human-in-the-loop Banner */}
      <div className="rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 px-4 py-2.5 flex items-center gap-2 text-xs text-teal-950 dark:text-teal-200">
        <Info className="w-4 h-4 text-teal-600 shrink-0" />
        <span>
          {isTa
            ? 'AI பரிந்துரை மட்டுமே; இறுதி முடிவை ஊராட்சி மற்றும் பணியாளர்களே எடுப்பார்கள்.'
            : 'Risk formula: adjusted = min(100, own + 0.25 × previous stage). The AI only suggests; a human decides.'}
        </span>
      </div>

      {/* 5 Life-Stage 3D Tilt Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 perspective-1000">
        {stages.map((st) => {
          const ui = BAND_UI[st.band];
          const isHighest = st.id === highestStageId;
          return (
            <motion.article
              key={st.id}
              whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`rounded-2xl bg-white dark:bg-slate-900 border p-4 shadow-sm space-y-2.5 preserve-3d ${
                isHighest
                  ? 'border-red-500 ring-2 ring-red-500/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400">
                    STAGE {st.order} • {st.ageRange}
                  </span>
                  <h2 className="text-sm font-extrabold">
                    {isTa ? st.nameTa : st.nameEn}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speak(
                      `${isTa ? st.nameTa : st.nameEn}: ${st.adjusted}`,
                      isTa ? 'ta-IN' : 'en-IN'
                    )
                  }
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-100"
                  aria-label={`Listen to ${st.nameEn} score`}
                >
                  <Volume2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" />
                </button>
              </div>

              <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${ui.pill}`}>
                {isTa ? ui.labelTa : ui.labelEn}
              </span>

              <div>
                <div className="flex justify-between items-baseline text-xs mb-1">
                  <span className="text-slate-500">Adjusted</span>
                  <span className="text-xl font-extrabold">{st.adjusted}<span className="text-xs font-normal text-slate-400">/100</span></span>
                </div>
                <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${ui.bar}`} style={{ width: `${st.adjusted}%` }} />
                </div>
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/70 rounded-lg px-2 py-1.5 flex justify-between">
                <span>Own: {st.own}</span>
                <span>Carry: +{st.carryForward}</span>
              </div>

              {isHighest && (
                <div className="text-[11px] font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 rounded-lg p-2 flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{isTa ? st.highestReasonTa : st.highestReasonEn}</span>
                </div>
              )}
            </motion.article>
          );
        })}
      </section>

      {/* Recharts Visualizations */}
      <section className="grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
          <h3 className="text-sm font-extrabold mb-3">
            {isTa ? 'பருவ வாரியான இடர் மதிப்பெண் (Bar)' : 'Risk by Life Stage (0–100)'}
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stages}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="nameEn" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="adjusted" name="Adjusted Risk" radius={[8, 8, 0, 0]}>
                  {stages.map((entry) => (
                    <Cell key={entry.id} fill={BAND_UI[entry.band].hex} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
          <h3 className="text-sm font-extrabold mb-3">
            {isTa ? 'ஆண்டு வாரியான குறியீடு போக்கு (2023–2025)' : 'Indicator Trend Over Years (2023–2025, %)'}
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="Class9Transition" stroke="#0d9488" strokeWidth={2.5} />
                <Line type="monotone" dataKey="EarlyANC" stroke="#0284c7" strokeWidth={2.5} />
                <Line type="monotone" dataKey="PensionCoverage" stroke="#d97706" strokeWidth={2.5} />
                <Line type="monotone" dataKey="ChildWeight" stroke="#dc2626" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* What to Fix First: Top 4 Actions */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold">
            {isTa ? 'முதலில் சரிசெய்ய வேண்டிய 4 பணிகள்' : 'What to Fix First — Top 4 Priority Actions'}
          </h2>
          <span className="text-xs text-slate-500">Priority = (gap × weight) / effort</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {top4.map((act, idx) => {
            const done = Boolean(assignedIds[act.id]);
            return (
              <article
                key={act.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-xs font-bold">
                    #{idx + 1} • {act.id}
                  </span>
                  <span className="text-xs font-extrabold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950 px-2.5 py-0.5 rounded-lg border border-amber-200 dark:border-amber-800">
                    Priority: {act.priority}
                  </span>
                </div>

                <h3 className="text-sm font-bold">{isTa ? act.actionTa : act.actionEn}</h3>

                <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-3 py-2 rounded-xl">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>
                    {isTa ? 'பொறுப்புத் துறை: ' : 'Department: '}
                    {isTa ? act.departmentTa : act.department}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Gap {act.gap}% • Weight {act.weight} • Effort {act.effort}</span>
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => handleAssignAction(act.id, act.department)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold min-h-[36px] ${
                      done
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-slate-900 dark:bg-teal-600 text-white hover:opacity-90'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{done ? 'Assigned' : 'Assign'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
