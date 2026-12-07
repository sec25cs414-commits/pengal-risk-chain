'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  GitMerge,
  Radar,
  HeartHandshake,
  Volume2,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { computeLifeStageChain } from '@/lib/riskEngine';
import RiskChain3D from '@/components/RiskChain3D';

export default function HomePage() {
  const { currentPanchayat, lang, speak } = useApp();
  const isTa = lang === 'ta';
  const stages = computeLifeStageChain(currentPanchayat.indicatorsByYear[2025]);

  const listenHomeOverview = () => {
    const text = isTa
      ? 'பெண்கள் இடர் சங்கிலி. திட்டங்கள் உள்ளன, ஆனால் அவற்றுக்கிடையேயான இணைப்பு இல்லை. கிராம ஊராட்சி மற்றும் அங்கன்வாடி பணியாளர்கள் பெண்களை முன்கூட்டியே கண்டறிந்து தகுதியான திட்டங்களில் இணைக்க உதவுகிறோம்.'
      : 'Pengal Risk Chain. Schemes exist. The links between them do not. We connect departments, watch early signals, and act before harm occurs.';
    speak(text, isTa ? 'ta-IN' : 'en-IN');
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-6 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-4"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-900 dark:text-teal-200 text-xs font-bold border border-teal-300 dark:border-teal-800">
            <ShieldAlert className="w-3.5 h-3.5" />
            {isTa ? 'பெண்கள்-நட்பு கிராம ஊராட்சி அமைப்பு' : 'Women-Friendly Gram Panchayat Early Warning'}
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {isTa
              ? 'பெண்கள் இடர் சங்கிலி: கிராம ஊராட்சிக்கான முன்கூட்டிய எச்சரிக்கை அமைப்பு'
              : 'Pengal Risk Chain: An AI-Based Early Warning and Convergence System'}
          </h1>

          <p className="text-base sm:text-lg font-bold text-teal-700 dark:text-teal-300">
            {isTa
              ? '“திட்டங்கள் உள்ளன. ஆனால் அவற்றுக்கிடையேயான இணைப்புகள் இல்லை.”'
              : '“Schemes exist. The links between them don’t.”'}
          </p>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isTa
              ? 'பள்ளி இடைநிற்றல், ஊட்டச்சத்து குறைபாடு, கர்ப்பகால ஆபத்து, ஓய்வூதியம் மற்றும் சுயஉதவிக்குழு இடைவெளிகளை பாதிப்பு ஏற்படும் முன்பே கண்டறிந்து தகுதியான திட்டங்களில் இணைக்கிறது.'
              : 'Spots girls and women falling through departmental cracks in school, nutrition, maternal care, pensions, SHG credit, and Gram Sabha—before dropout, early marriage, or maternal complications occur.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold shadow-md transition min-h-[48px]"
            >
              <span>{isTa ? 'டாஷ்போர்டை திற' : 'Open dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/women"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-teal-700 dark:border-teal-500 text-teal-800 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-teal-950/60 text-sm font-bold transition min-h-[48px]"
            >
              <span>{isTa ? 'பெண்கள் பார்வை' : "Women's view"}</span>
            </Link>

            <button
              type="button"
              onClick={listenHomeOverview}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-bold min-h-[48px]"
            >
              <Volume2 className="w-4 h-4 text-teal-300" />
              <span>{isTa ? 'குரலில் கேள்' : 'Voice-Over'}</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <RiskChain3D
            stages={stages}
            title={isTa ? currentPanchayat.nameTa : currentPanchayat.nameEn}
          />
        </motion.div>
      </section>

      {/* Three Short Sections: Problem, How it works, Who it helps */}
      <section className="grid md:grid-cols-3 gap-4">
        <motion.article
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center">
            <GitMerge className="w-5 h-5" />
          </div>
          <h2 className="text-base font-extrabold">
            {isTa ? '1. பிரச்சனை (The Problem)' : '1. Problem'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {isTa
              ? 'துறைகள் தனித்தனியாக செயல்படுவதால், தகுதியான பெண்கள் அரசுத் திட்டங்களின் இடைவெளியில் விடுபடுகின்றனர்.'
              : 'Health, education, ICDS, and revenue keep separate registers and report harms only after dropout or complications happen—leaving eligible women in the cracks.'}
          </p>
        </motion.article>

        <motion.article
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 flex items-center justify-center">
            <Radar className="w-5 h-5" />
          </div>
          <h2 className="text-base font-extrabold">
            {isTa ? '2. செயல்படும் விதம்' : '2. How It Works'}
          </h2>
          <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1.5">
            <li>
              <strong className="text-teal-700 dark:text-teal-300">Connect:</strong> Link the 21 Gram Panchayat indicators across 5 life stages.
            </li>
            <li>
              <strong className="text-teal-700 dark:text-teal-300">Watch early signals:</strong> Attendance, weight trend, ANC, pension KYC.
            </li>
            <li>
              <strong className="text-teal-700 dark:text-teal-300">Act first:</strong> Rank top 4 fixes & match eligible schemes.
            </li>
          </ul>
        </motion.article>

        <motion.article
          whileHover={{ y: -4 }}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-2"
        >
          <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h2 className="text-base font-extrabold">
            {isTa ? '3. யாருக்கு உதவுகிறது' : '3. Who It Helps'}
          </h2>
          <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1.5">
            <li>
              <strong>Panchayat:</strong> Sees village risk & department gaps across 6 villages.
            </li>
            <li className="flex items-start gap-1">
              <Send className="w-3.5 h-3.5 text-teal-600 mt-1 shrink-0" />
              <span>
                <strong>ASHA / Anganwadi:</strong> 1-tap forwards scheme messages for women without app access.
              </span>
            </li>
            <li>
              <strong>Women:</strong> Access traffic-light cards & Tamil Voice-Over guidance directly.
            </li>
          </ul>
        </motion.article>
      </section>
    </div>
  );
}
