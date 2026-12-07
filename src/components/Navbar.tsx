'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

const NAV_LINKS = [
  { href: '/', en: 'Home', ta: 'முகப்பு' },
  { href: '/dashboard', en: 'Dashboard', ta: 'டாஷ்போர்டு' },
  { href: '/signals', en: 'Signals', ta: 'சமிக்ஞைகள்' },
  { href: '/helper', en: 'Visits', ta: 'பார்வைகள்' },
  { href: '/women', en: "Women's View", ta: 'பெண்கள்' },
  { href: '/ask', en: 'Voice Helper', ta: 'குரல் உதவி' },
  { href: '/services', en: 'Services', ta: 'சேவைகள்' },
  { href: '/data', en: 'Data', ta: 'தரவு' },
  { href: '/about', en: 'About', ta: 'விவரம்' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const {
    lang,
    toggleLang,
    darkMode,
    toggleDarkMode,
    voiceOverEnabled,
    toggleVoiceOver,
    session,
  } = useApp();

  const isTa = lang === 'ta';

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur border-b border-teal-200/80 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shadow-sm shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-extrabold text-teal-800 dark:text-teal-300 truncate">
              {isTa ? 'பெண்கள் இடர் சங்கிலி' : 'Pengal Risk Chain'}
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate uppercase tracking-wide">
              {session.role} • {isTa ? 'ஊராட்சி அமைப்பு' : 'Gram Panchayat Convergence'}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  active
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-slate-800'
                }`}
              >
                {isTa ? item.ta : item.en}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleVoiceOver}
            className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border transition min-h-[40px] ${
              voiceOverEnabled
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
            aria-label="Toggle Tamil Voice-Over"
            title="Voice-Over"
          >
            {voiceOverEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{voiceOverEnabled ? 'Voice ON' : 'Voice'}</span>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-800 dark:text-slate-200 min-h-[40px]"
            aria-label="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-teal-600" />
            <span>{isTa ? 'EN' : 'தமிழ்'}</span>
          </button>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            href="/login"
            className="hidden sm:inline-flex items-center px-3 py-2 rounded-xl bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold min-h-[40px]"
          >
            {isTa ? 'உள்நுழை' : 'Login'}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-slate-300 dark:border-slate-700 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Menu */}
      {open && (
        <nav
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-3 grid grid-cols-2 gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 rounded-xl text-sm font-bold text-center border transition ${
                  active
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                }`}
              >
                {isTa ? item.ta : item.en}
              </Link>
            );
          })}
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="col-span-2 px-3 py-3 rounded-xl text-sm font-bold text-center bg-slate-900 dark:bg-teal-600 text-white"
          >
            {isTa ? 'உள்நுழைவு / பங்கு மாற்றம் (Login)' : 'Login / Switch Role'}
          </Link>
        </nav>
      )}
    </header>
  );
}
