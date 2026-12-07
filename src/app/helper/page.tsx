'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  ShieldCheck,
  Lock,
  Send,
  Copy,
  Volume2,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WORKERS } from '@/data/mockData';
import { buildAnganwadiForwardMessage, buildWhatsAppLink } from '@/lib/speech';

const RISK_STYLE = {
  red: { badge: 'bg-red-100 text-red-900 border-red-400', text: 'RED — Urgent' },
  amber: { badge: 'bg-amber-100 text-amber-900 border-amber-400', text: 'AMBER — Watch' },
  green: { badge: 'bg-teal-100 text-teal-900 border-teal-400', text: 'GREEN — Safe' },
};

export default function HelperVisitListPage() {
  const {
    session,
    setDemoRole,
    panchayats,
    selectedPanchayatId,
    setSelectedPanchayatId,
    currentPanchayat,
    families,
    toggleConsent,
    markMessageForwarded,
    lang,
    speak,
    pushToast,
  } = useApp();

  const isTa = lang === 'ta';
  const [selectedWorkerId, setSelectedWorkerId] = useState(session.workerId || WORKERS[0].id);

  // Strict worker scoping: show ONLY families assigned to the selected worker in this village
  const assignedFamilies = families.filter(
    (f) => f.panchayatId === currentPanchayat.id && f.assignedWorkerId === selectedWorkerId
  );

  const handleCopyForward = async (famId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      markMessageForwarded(famId);
      pushToast('Message copied! Paste into SMS or WhatsApp.', 'success');
    } catch {
      markMessageForwarded(famId);
      pushToast('Ready to forward.', 'info');
    }
  };

  if (session.role !== 'helper' && session.role !== 'panchayat') {
    return (
      <div className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4">
        <Lock className="w-10 h-10 text-amber-600 mx-auto" />
        <h1 className="text-lg font-extrabold">ASHA / Anganwadi Access Only</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          For privacy (DPDP Act & Row-Level Security), family visit lists are restricted to assigned ASHA and Anganwadi workers.
        </p>
        <button
          type="button"
          onClick={() => setDemoRole('helper', selectedWorkerId)}
          className="px-5 py-3 rounded-xl bg-teal-700 text-white text-sm font-bold min-h-[44px]"
        >
          Switch to ASHA / Anganwadi Role
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Worker Scope Bar */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-teal-600" />
            <h1 className="text-lg font-extrabold">
              {isTa ? 'ASHA / அங்கன்வாடி பார்வைப் பட்டியல்' : 'ASHA / Anganwadi Visit List'}
            </h1>
          </div>
          <span className="text-xs font-bold text-teal-700 dark:text-teal-300">
            Row-Level Security: Assigned Families Only
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {isTa ? 'கிராமம் (Village)' : 'Select Village'}
            </label>
            <select
              value={selectedPanchayatId}
              onChange={(e) => setSelectedPanchayatId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-semibold"
            >
              {panchayats.map((gp) => (
                <option key={gp.id} value={gp.id}>
                  {isTa ? gp.nameTa : gp.nameEn}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {isTa ? 'பணியாளர் (Worker)' : 'Logged-in Worker (Scoped View)'}
            </label>
            <select
              value={selectedWorkerId}
              onChange={(e) => setSelectedWorkerId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm font-semibold"
            >
              {WORKERS.map((w) => (
                <option key={w.id} value={w.id}>
                  {isTa ? w.nameTa : w.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Assigned Families */}
      {assignedFamilies.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 p-8 text-center text-sm text-slate-500">
          No families assigned to this worker in {currentPanchayat.nameEn}. Switch village or worker above.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {assignedFamilies.map((fam) => {
            const rs = RISK_STYLE[fam.riskLevel];
            const forwardMsg = buildAnganwadiForwardMessage(
              fam,
              isTa ? currentPanchayat.nameTa : currentPanchayat.nameEn,
              lang
            );

            return (
              <article
                key={fam.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-extrabold">
                      {isTa ? fam.personNameTa : fam.personNameEn}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {fam.ward} • {fam.ageGroup} •{' '}
                      <span className="font-semibold">
                        {fam.hasAppAccess ? 'Uses App / Voice-Over' : 'No App Access (Needs Forward)'}
                      </span>
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full border text-[11px] font-extrabold shrink-0 ${rs.badge}`}>
                    {rs.text}
                  </span>
                </div>

                {/* Consent Status Bar */}
                <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-3 py-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold">
                    {fam.consentGiven ? (
                      <>
                        <ShieldCheck className="w-4 h-4 text-teal-600" />
                        <span className="text-teal-800 dark:text-teal-300">Consent Granted</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        <span className="text-amber-800 dark:text-amber-300">Consent Pending</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleConsent(fam.id)}
                    className="px-3 py-1 rounded-lg bg-slate-900 dark:bg-teal-700 text-white text-xs font-bold min-h-[32px]"
                  >
                    {fam.consentGiven ? 'Revoke' : 'Record Consent'}
                  </button>
                </div>

                {!fam.consentGiven ? (
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-900 dark:text-amber-200">
                    Privacy Gate: Record verbal/digital consent above before viewing flagged details or forwarding personal scheme messages.
                  </div>
                ) : (
                  <>
                    <div className="text-xs space-y-1">
                      <div className="font-bold text-slate-700 dark:text-slate-200">Why Flagged:</div>
                      <p className="text-slate-600 dark:text-slate-300">
                        {isTa ? fam.flaggedReasonTa : fam.flaggedReasonEn}
                      </p>
                    </div>

                    {/* Eligible Schemes to Avoid Cracks */}
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-teal-800 dark:text-teal-300">
                        {isTa ? 'தகுதியான திட்டங்கள் (இடைவெளி தடுப்பு):' : 'Eligible Schemes (Avoid Cracks):'}
                      </div>
                      {fam.eligibleSchemes.map((sch) => (
                        <div
                          key={sch.id}
                          className={`rounded-xl border p-2.5 text-xs flex items-start justify-between gap-2 ${
                            sch.status === 'missing_crack'
                              ? 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900'
                              : 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-900'
                          }`}
                        >
                          <div>
                            <div className="font-bold">{isTa ? sch.nameTa : sch.nameEn}</div>
                            <div className="text-[11px] text-slate-600 dark:text-slate-300">
                              Docs: {isTa ? sch.docsTa : sch.docsEn}
                            </div>
                          </div>
                          <span className="shrink-0 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border">
                            {sch.status === 'missing_crack' ? 'Crack Risk' : 'Linked'}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 p-2.5 text-xs">
                      <span className="font-bold">What Help to Give (Human Decides): </span>
                      <span>{isTa ? fam.nextHelpTa : fam.nextHelpEn}</span>
                    </div>

                    {/* Anganwadi Message Forwarder + Tamil Voice Confirmation */}
                    <div className="pt-1 flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppLink(forwardMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => markMessageForwarded(fam.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold min-h-[42px]"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isTa ? 'WhatsApp அனுப்பு' : 'Forward WhatsApp'}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleCopyForward(fam.id, forwardMsg)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold min-h-[42px]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy SMS</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          speak(fam.voiceConfirmTa, 'ta-IN');
                          pushToast('Playing Tamil voice message (ta-IN)', 'info');
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold min-h-[42px]"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-teal-300" />
                        <span>Tamil Voice</span>
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
