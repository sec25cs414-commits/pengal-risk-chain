'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock, Mail, UserCheck, LogOut } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { createBrowserSupabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { WORKERS } from '@/data/mockData';
import { UserRole } from '@/types';

const LoginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof LoginSchema>;

export default function LoginPage() {
  const { session, setDemoRole, signOut, lang, pushToast } = useApp();
  const isTa = lang === 'ta';
  const [selectedWorker, setSelectedWorker] = useState(WORKERS[0].id);
  const [loading, setLoading] = useState(false);

  const supabaseReady = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginSchema),
  });

  const onEmailLogin = async (values: LoginFormValues) => {
    if (!supabaseReady) {
      pushToast('Select a role below to access the portal, or connect Supabase Auth.', 'info');
      return;
    }
    setLoading(true);
    try {
      const supabase = createBrowserSupabase();
      const { error } = await supabase!.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });
      if (error) {
        pushToast(error.message, 'error');
      } else {
        pushToast('Signed in via Supabase!', 'success');
      }
    } finally {
      setLoading(false);
    }
  };

  const onGoogleLogin = async () => {
    if (!supabaseReady) {
      pushToast('Add NEXT_PUBLIC_SUPABASE_URL & ANON_KEY in .env.local for Google Sign-In.', 'warning');
      return;
    }
    const supabase = createBrowserSupabase();
    const { error } = await supabase!.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) pushToast(error.message, 'error');
  };

  const roles: Array<{ role: UserRole; titleEn: string; titleTa: string; descEn: string }> = [
    { role: 'panchayat', titleEn: 'Panchayat Leader / Secretary', titleTa: 'ஊராட்சி நிர்வாகம்', descEn: 'Access Dashboard, CSV Data Upload (/data), and Audit Logs.' },
    { role: 'helper', titleEn: 'ASHA / Anganwadi Worker', titleTa: 'ASHA / அங்கன்வாடி பணியாளர்', descEn: 'Access Visit List (/helper) scoped to assigned families & message forwarding.' },
    { role: 'viewer', titleEn: 'Woman / Community Viewer', titleTa: 'பெண்கள் / பொது பார்வையாளர்', descEn: 'Access Women’s View (/women), Voice Helper (/ask), and Nearby Services.' },
  ];

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
            <Lock className="w-5 h-5" />
            <h1 className="text-lg font-extrabold">
              {isTa ? 'உள்நுழைவு & பங்கு தேர்வு' : 'Sign In & Role Access'}
            </h1>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-200 text-xs font-bold border border-teal-200 dark:border-teal-800">
            {session.role}
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          {supabaseReady
            ? 'Sign in with your Panchayat or Worker account.'
            : 'Sign in with your official email, Google account, or choose your role below.'}
        </p>

        {/* Email & Password Form */}
        <form onSubmit={handleSubmit(onEmailLogin)} className="space-y-3">
          <div>
            <label className="block text-xs font-bold mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="worker@panchayat.gov.in"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 text-sm"
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold inline-flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            <span>{loading ? 'Signing in...' : 'Sign in with Email'}</span>
          </button>
        </form>

        <button
          type="button"
          onClick={onGoogleLogin}
          className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
        >
          Continue with Google (Supabase OAuth)
        </button>
      </div>

      {/* Role Switcher */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm">
            <UserCheck className="w-4 h-4 text-teal-600" />
            <span>{isTa ? 'பங்கு தேர்வு (Role Access)' : 'Role Access Selection'}</span>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-600"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">
            Assign Worker Identity (when testing Helper role):
          </label>
          <select
            value={selectedWorker}
            onChange={(e) => setSelectedWorker(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
          >
            {WORKERS.map((w) => (
              <option key={w.id} value={w.id}>
                {isTa ? w.nameTa : w.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          {roles.map((r) => {
            const active = session.role === r.role;
            return (
              <button
                key={r.role}
                type="button"
                onClick={() => setDemoRole(r.role, selectedWorker)}
                className={`w-full text-left rounded-xl p-3 border transition ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-teal-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{isTa ? r.titleTa : r.titleEn}</span>
                  <span className="text-[11px] font-bold uppercase text-teal-700 dark:text-teal-300">
                    {active ? 'Active' : 'Select'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{r.descEn}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
