'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Square, Globe, ShieldCheck, AlertTriangle, AlertOctagon, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { WOMENS_TRAFFIC_CARDS } from '@/data/mockData';
import { stopVoiceOver } from '@/lib/speech';

const CARD_STYLE = {
  green: {
    box: 'bg-teal-50 dark:bg-teal-950/50 border-2 border-teal-600',
    pill: 'bg-teal-700 text-white',
    btn: 'bg-teal-700 hover:bg-teal-600 text-white',
    Icon: ShieldCheck,
  },
  amber: {
    box: 'bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-500',
    pill: 'bg-amber-600 text-white',
    btn: 'bg-amber-700 hover:bg-amber-600 text-white',
    Icon: AlertTriangle,
  },
  red: {
    box: 'bg-red-50 dark:bg-red-950/50 border-2 border-red-500',
    pill: 'bg-red-600 text-white',
    btn: 'bg-red-700 hover:bg-red-600 text-white',
    Icon: AlertOctagon,
  },
};

const QUICK_SCHEME_GROUPS = [
  {
    id: 'pregnant',
    chipEn: 'Pregnant Woman',
    chipTa: 'கர்ப்பிணிப் பெண்',
    schemesTa: 'PICME பதிவு, முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவி, மற்றும் இரும்புச்சத்து மாத்திரை.',
    schemesEn: 'PICME Registration, Dr. Muthulakshmi Reddy Maternity Benefit, & IFA tablets.',
    whereEn: 'Meet your VHN / ASHA worker or PHC within 12 weeks.',
  },
  {
    id: 'teen',
    chipEn: 'Girl in Class 8–12',
    chipTa: '8–12 வகுப்பு மாணவி',
    schemesTa: 'இலவச மிதிவண்டி, பேருந்து அட்டை, புதுமைப் பெண் / கல்வி உதவித்தொகை.',
    schemesEn: 'Free Bicycle, Bus Pass, Girls Hostel, & Pudhumai Penn / Scholarship readiness.',
    whereEn: 'Meet School Headmaster or Anganwadi worker before June.',
  },
  {
    id: 'child',
    chipEn: 'Child (0–6 yrs)',
    chipTa: 'குழந்தை (0–6 வயது)',
    schemesTa: 'அங்கன்வாடி சத்துமாவு, வாராந்திர எடை பரிசோதனை, மற்றும் முழுத் தடுப்பூசி.',
    schemesEn: 'ICDS Double Take-Home Nutrition Ration, weekly weighing & immunization.',
    whereEn: 'Visit your ward Anganwadi center.',
  },
  {
    id: 'widow',
    chipEn: 'Widow / 60+ Elderly',
    chipTa: 'விதவை / 60+ முதியோர்',
    schemesTa: 'மாதாந்திர விதவை அல்லது முதியோர் ஓய்வூதியம் (வங்கி-ஆதார் KYC இணைப்பு).',
    schemesEn: 'Monthly Widow / Old-Age Pension (requires Aadhaar-bank passbook KYC).',
    whereEn: 'Visit Panchayat e-Sevai desk with Aadhaar & passbook.',
  },
  {
    id: 'shg',
    chipEn: 'SHG / Livelihood',
    chipTa: 'சுயஉதவிக்குழு',
    schemesTa: 'மகளிர் திட்டம் சுழல் நிதி, குறைந்த வட்டி வங்கிக் கடன், 100 நாள் வேலை அட்டை.',
    schemesEn: 'TNSRLM Revolving Fund, SHG Bank Credit Linkage, & Individual MGNREGS Job Card.',
    whereEn: 'Contact Panchayat Mahalir Thittam animator.',
  },
];

export default function WomensViewPage() {
  const { currentPanchayat, lang, toggleLang, speak } = useApp();
  const isTa = lang === 'ta';
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('pregnant');

  const handleListenCard = (id: string, textTa: string) => {
    if (playingId === id) {
      stopVoiceOver();
      setPlayingId(null);
      return;
    }
    setPlayingId(id);
    speak(textTa, 'ta-IN');
  };

  const selectedGroup =
    QUICK_SCHEME_GROUPS.find((g) => g.id === selectedGroupId) || QUICK_SCHEME_GROUPS[0];

  return (
    <div className="space-y-6">
      {/* Header + Voice-Over How-to-Use + Language Toggle */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-teal-800 dark:text-teal-300">
              {isTa ? 'பெண்கள் பாதுகாப்பு & திட்டங்கள்' : "Women's Safety View"}
            </h1>
            <p className="text-xs text-slate-500">
              {isTa ? currentPanchayat.nameTa : currentPanchayat.nameEn}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold min-h-[44px]"
          >
            <Globe className="w-4 h-4" />
            <span>{isTa ? 'Switch to English' : 'தமிழில் பார்க்க'}</span>
          </button>
        </div>

        {/* Dedicated Voice-Over Guide for women accessing the app */}
        <button
          type="button"
          onClick={() =>
            speak(
              'வணக்கம். இந்தப் பக்கத்தில் உள்ள பச்சை, மஞ்சள், சிவப்பு அட்டைகளில் உள்ள கேளுங்கள் பொத்தானை அழுத்தினால் உங்கள் உரிமைகள் மற்றும் அடுத்த படியை தமிழில் கேட்கலாம்.',
              'ta-IN'
            )
          }
          className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 min-h-[48px]"
        >
          <Volume2 className="w-5 h-5 text-teal-300" />
          <span>
            {isTa
              ? 'இந்தப் பக்கத்தை எப்படிப் பயன்படுத்துவது? (தமிழில் கேளுங்கள்)'
              : 'How to Use This Page — Voice-Over Guide (ta-IN)'}
          </span>
        </button>
      </section>

      {/* Interactive Eligible Scheme Matcher ("Avoid Cracks") */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-teal-300 dark:border-teal-800 p-4 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300 font-extrabold text-sm">
          <Sparkles className="w-4 h-4" />
          <h2>
            {isTa
              ? 'உங்களுக்குத் தகுதியான திட்டங்கள் (இடைவெளி தடுப்பு)'
              : 'Find Your Eligible Schemes (Avoid Falling Through Cracks)'}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_SCHEME_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setSelectedGroupId(g.id);
                speak(g.schemesTa, 'ta-IN');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold border min-h-[40px] transition ${
                selectedGroupId === g.id
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
              }`}
            >
              {isTa ? g.chipTa : g.chipEn}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 p-3.5 space-y-2">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {isTa ? selectedGroup.schemesTa : selectedGroup.schemesEn}
          </p>
          <p className="text-xs text-teal-900 dark:text-teal-200">
            <strong>Next step:</strong> {selectedGroup.whereEn}
          </p>
          <button
            type="button"
            onClick={() => speak(selectedGroup.schemesTa, 'ta-IN')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold min-h-[38px]"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isTa ? 'திட்டங்களைத் தமிழில் கேள்' : 'Listen Eligible Schemes (ta-IN)'}</span>
          </button>
        </div>
      </section>

      {/* 5 Large Traffic-Light Cards */}
      <section className="grid md:grid-cols-2 gap-4">
        {WOMENS_TRAFFIC_CARDS.map((card) => {
          const st = CARD_STYLE[card.band];
          const Icon = st.Icon;
          const isPlaying = playingId === card.id;

          return (
            <motion.article
              key={card.id}
              whileHover={{ y: -3 }}
              className={`rounded-2xl p-5 shadow-sm space-y-3 ${st.box}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${st.pill}`}>
                  <Icon className="w-4 h-4" />
                  <span>{isTa ? card.statusLabelTa : card.statusLabelEn}</span>
                </span>
              </div>

              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {isTa ? card.topicTa : card.topicEn}
              </h2>

              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                {isTa ? card.plainCountTa : card.plainCountEn}
              </p>

              <p className="text-xs text-slate-700 dark:text-slate-200 bg-white/75 dark:bg-slate-900/60 rounded-xl p-3 border border-black/10 dark:border-white/10">
                <strong>{isTa ? 'அடுத்த படி: ' : 'Next step: '}</strong>
                {isTa ? card.nextStepTa : card.nextStepEn}
              </p>

              <button
                type="button"
                onClick={() => handleListenCard(card.id, card.listenTextTa)}
                className={`w-full py-3.5 px-4 rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-2 min-h-[48px] shadow-sm ${st.btn}`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>{isTa ? 'நிறுத்து' : 'Stop Audio'}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5" />
                    <span>{isTa ? 'தமிழில் கேளுங்கள்' : 'Listen (ta-IN)'}</span>
                  </>
                )}
              </button>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
