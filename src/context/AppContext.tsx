'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  PANCHAYATS,
  SYNTHETIC_FAMILIES,
  WORKERS,
} from '@/data/mockData';
import { createBrowserSupabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { speakVoiceOver, stopVoiceOver } from '@/lib/speech';
import {
  AssignedFamily,
  AuditEntry,
  Language,
  Panchayat,
  UserRole,
  UserSession,
} from '@/types';

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
}

interface AppContextValue {
  panchayats: Panchayat[];
  selectedPanchayatId: string;
  setSelectedPanchayatId: (id: string) => void;
  currentPanchayat: Panchayat;
  lang: Language;
  toggleLang: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  voiceOverEnabled: boolean;
  toggleVoiceOver: () => void;
  speak: (textTaOrEn: string, forceLang?: 'ta-IN' | 'en-IN') => void;
  session: UserSession;
  setDemoRole: (role: UserRole, workerId?: string) => void;
  signOut: () => Promise<void>;
  families: AssignedFamily[];
  toggleConsent: (familyId: string) => void;
  markMessageForwarded: (familyId: string) => void;
  updateIndicators: (
    rows: Array<{ panchayatId: string; year: number; indicatorId: string; num: number; den: number }>
  ) => void;
  auditLogs: AuditEntry[];
  addAudit: (action: string, target: string, gpId?: string) => void;
  toasts: ToastItem[];
  pushToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [panchayats, setPanchayats] = useState<Panchayat[]>(PANCHAYATS);
  const [selectedPanchayatId, setSelectedPanchayatId] = useState<string>(PANCHAYATS[0].id);
  const [lang, setLang] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [voiceOverEnabled, setVoiceOverEnabled] = useState<boolean>(false);
  const [families, setFamilies] = useState<AssignedFamily[]>(SYNTHETIC_FAMILIES);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [session, setSession] = useState<UserSession>({
    email: 'secretary@pengalriskchain.org',
    name: 'Panchayat Secretary',
    role: 'panchayat',
    workerId: WORKERS[0].id,
    panchayatId: PANCHAYATS[0].id,
    mode: 'demo',
  });

  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([
    {
      id: 'init-1',
      createdAt: new Date().toISOString(),
      actorName: 'System',
      actorRole: 'system',
      action: 'Initialized 6 Gram Panchayats & 21 convergence indicators',
      target: 'Panchayat Registry',
      panchayatId: PANCHAYATS[0].id,
    },
  ]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  // Sync Supabase auth session if keys exist in .env.local
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        const metaRole = (data.user.user_metadata?.role as UserRole) || 'viewer';
        setSession({
          email: data.user.email || 'user@supabase',
          name: data.user.user_metadata?.full_name || data.user.email || 'Signed-in User',
          role: metaRole,
          workerId: data.user.user_metadata?.worker_id || WORKERS[0].id,
          mode: 'supabase',
        });
      }
    });
  }, []);

  const pushToast = (message: string, type: ToastItem['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addAudit = (action: string, target: string, gpId = selectedPanchayatId) => {
    setAuditLogs((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        actorName: session.name,
        actorRole: session.role,
        action,
        target,
        panchayatId: gpId,
      },
      ...prev,
    ]);
  };

  const currentPanchayat =
    panchayats.find((p) => p.id === selectedPanchayatId) || panchayats[0];

  const toggleLang = () => {
    const next = lang === 'en' ? 'ta' : 'en';
    setLang(next);
    pushToast(next === 'ta' ? 'தமிழ் மொழி இயக்கப்பட்டது' : 'Switched to English', 'info');
  };

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      pushToast(next ? 'Dark mode enabled' : 'Light mode enabled', 'info');
      return next;
    });
  };

  const toggleVoiceOver = () => {
    setVoiceOverEnabled((prev) => {
      const next = !prev;
      if (next) {
        speakVoiceOver(
          'பெண்கள் இடர் சங்கிலி குரல் வழி இயக்கம் தொடங்கப்பட்டது. எந்தப் பொத்தானையும் அழுத்தித் தமிழில் கேட்கலாம்.',
          'ta-IN'
        );
        pushToast('Tamil Voice-Over ON (ta-IN)', 'success');
      } else {
        stopVoiceOver();
        pushToast('Voice-Over OFF', 'info');
      }
      return next;
    });
  };

  const speak = (text: string, forceLang?: 'ta-IN' | 'en-IN') => {
    const targetLang = forceLang || (lang === 'ta' ? 'ta-IN' : 'en-IN');
    const ok = speakVoiceOver(text, targetLang);
    if (!ok) {
      pushToast('Browser speechSynthesis is unavailable on this device.', 'warning');
    }
  };

  const setDemoRole = (role: UserRole, workerId = WORKERS[0].id) => {
    const worker = WORKERS.find((w) => w.id === workerId) || WORKERS[0];
    const nameMap: Record<UserRole, string> = {
      panchayat: 'Panchayat Secretary',
      helper: worker.nameEn,
      viewer: 'Community Viewer',
    };
    setSession({
      email: `${role}@pengalriskchain.local`,
      name: nameMap[role],
      role,
      workerId,
      panchayatId: selectedPanchayatId,
      mode: 'demo',
    });
    addAudit(`Switched active role to ${role}`, nameMap[role]);
    pushToast(`Signed in as ${nameMap[role]}`, 'success');
  };

  const signOut = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createBrowserSupabase();
      await supabase?.auth.signOut();
    }
    setDemoRole('viewer');
    pushToast('Signed out (switched to Viewer mode)', 'info');
  };

  const toggleConsent = (familyId: string) => {
    setFamilies((prev) =>
      prev.map((f) => {
        if (f.id !== familyId) return f;
        const nextConsent = !f.consentGiven;
        addAudit(
          nextConsent ? 'Recorded beneficiary consent' : 'Revoked beneficiary consent',
          `${f.personNameEn} (${f.id})`,
          f.panchayatId
        );
        pushToast(
          nextConsent
            ? `Consent confirmed for ${f.personNameEn}`
            : `Consent revoked for ${f.personNameEn}`,
          nextConsent ? 'success' : 'warning'
        );
        return { ...f, consentGiven: nextConsent };
      })
    );
  };

  const markMessageForwarded = (familyId: string) => {
    const fam = families.find((f) => f.id === familyId);
    if (!fam) return;
    addAudit(
      'Anganwadi/ASHA forwarded scheme guidance message',
      `${fam.personNameEn} (${fam.id})`,
      fam.panchayatId
    );
    pushToast(`Forwarded guidance for ${fam.personNameEn}`, 'success');
  };

  const updateIndicators = (
    rows: Array<{ panchayatId: string; year: number; indicatorId: string; num: number; den: number }>
  ) => {
    setPanchayats((prev) =>
      prev.map((gp) => {
        const matching = rows.filter((r) => r.panchayatId === gp.id);
        if (matching.length === 0) return gp;
        const nextYears = { ...gp.indicatorsByYear };
        for (const r of matching) {
          nextYears[r.year] = {
            ...(nextYears[r.year] || {}),
            [r.indicatorId]: { num: r.num, den: r.den },
          };
        }
        return { ...gp, indicatorsByYear: nextYears };
      })
    );
    addAudit(`Imported ${rows.length} validated indicator row(s)`, '21 GP Indicators');
    pushToast(`Imported ${rows.length} validated indicator row(s)`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        panchayats,
        selectedPanchayatId,
        setSelectedPanchayatId,
        currentPanchayat,
        lang,
        toggleLang,
        darkMode,
        toggleDarkMode,
        voiceOverEnabled,
        toggleVoiceOver,
        speak,
        session,
        setDemoRole,
        signOut,
        families,
        toggleConsent,
        markMessageForwarded,
        updateIndicators,
        auditLogs,
        addAudit,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
