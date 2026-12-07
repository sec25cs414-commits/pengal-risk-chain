'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Volume2, Send, MessageCircleQuestion, AlertTriangle, Copy } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { TAMIL_SAFE_QA_FALLBACK } from '@/data/mockData';
import { buildWhatsAppLink } from '@/lib/speech';

const AskSchema = z.object({
  question: z.string().min(3, 'Please type or select a question (at least 3 characters).'),
});

type AskFormValues = z.infer<typeof AskSchema>;

export default function VoiceHelperPage() {
  const { lang, speak, pushToast, addAudit } = useApp();
  const isTa = lang === 'ta';

  const [answer, setAnswer] = useState<string>(TAMIL_SAFE_QA_FALLBACK[0].aTa);
  const [sourceTag, setSourceTag] = useState<'claude' | 'fallback'>('fallback');
  const [loading, setLoading] = useState(false);
  const [apiErrorBanner, setApiErrorBanner] = useState('');

  // Tamil Voice Maker text for forwarding to non-app users
  const [customVoiceText, setCustomVoiceText] = useState<string>(
    'வணக்கம். உங்கள் தகுதியான திட்ட உதவிக்கு இந்த வெள்ளிக்கிழமை ஊராட்சி இ-சேவை மையம் அல்லது அங்கன்வாடி பணியாளரைச் சந்திக்கவும்.'
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AskFormValues>({
    resolver: zodResolver(AskSchema),
    defaultValues: { question: TAMIL_SAFE_QA_FALLBACK[0].qTa },
  });

  const submitQuestion = async (values: AskFormValues) => {
    setLoading(true);
    setApiErrorBanner('');
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: values.question }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Voice helper API failed');

      setAnswer(data.answerTa);
      setSourceTag(data.source === 'claude' ? 'claude' : 'fallback');
      if (data.fallbackNotice) setApiErrorBanner(data.fallbackNotice);
      addAudit('Asked Tamil Voice Helper', values.question.slice(0, 60));
      speak(data.answerTa, 'ta-IN');
    } catch {
      const safeFallback =
        'மன்னிக்கவும், நேரடி AI சேவை இப்போது கிடைக்கவில்லை. உங்கள் திட்ட தகுதி மற்றும் விண்ணப்ப விவரங்களுக்கு உங்கள் ASHA அல்லது அங்கன்வாடி பணியாளரை உடனே தொடர்பு கொள்ளுங்கள்.';
      setAnswer(safeFallback);
      setSourceTag('fallback');
      setApiErrorBanner('Claude API unavailable — showing safe Tamil fallback directing to ASHA / Anganwadi worker.');
      speak(safeFallback, 'ta-IN');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
            <MessageCircleQuestion className="w-5 h-5" />
            <h1 className="text-lg font-extrabold">
              {isTa ? 'தமிழ் குரல் உதவியாளர் (Ask)' : 'Tamil Voice Helper'}
            </h1>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800">
            {sourceTag === 'claude' ? 'AI Verified Tamil' : 'Verified Tamil Guide'}
          </span>
        </div>

        {/* Preset questions */}
        <div className="flex flex-wrap gap-2">
          {TAMIL_SAFE_QA_FALLBACK.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                const chosen = isTa ? q.qTa : q.qEn;
                setValue('question', chosen);
                setAnswer(q.aTa);
                setSourceTag('fallback');
                speak(q.aTa, 'ta-IN');
              }}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-bold hover:border-teal-500 min-h-[40px]"
            >
              {isTa ? q.qTa : q.qEn}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(submitQuestion)} className="space-y-3">
          <div>
            <label className="block text-xs font-bold mb-1">
              {isTa ? 'உங்கள் கேள்வியை உள்ளிடவும்' : 'Choose a question above or type your own'}
            </label>
            <textarea
              rows={2}
              {...register('question')}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
            />
            {errors.question && (
              <p className="text-xs text-red-600 mt-1">{errors.question.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold inline-flex items-center justify-center gap-2 min-h-[46px]"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Answering in Tamil...' : isTa ? 'தமிழில் பதில் பெறு' : 'Ask in Simple Tamil'}</span>
          </button>
        </form>

        {apiErrorBanner && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{apiErrorBanner}</span>
          </div>
        )}

        {/* Answer Card */}
        <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-300 dark:border-teal-800 p-4 space-y-3">
          <div className="text-xs font-bold text-teal-800 dark:text-teal-300">
            Tamil Answer (&le; 3 short sentences, directs to ASHA / Anganwadi):
          </div>
          <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
            {answer}
          </p>
          <button
            type="button"
            onClick={() => speak(answer, 'ta-IN')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-teal-700 text-white text-xs font-bold min-h-[42px]"
          >
            <Volume2 className="w-4 h-4" />
            <span>{isTa ? 'மீண்டும் கேள் (ta-IN)' : 'Listen Answer (ta-IN)'}</span>
          </button>
        </div>
      </section>

      {/* Tamil Voice Maker & Forwarder for Anganwadi Workers */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
        <h2 className="text-base font-extrabold">
          {isTa ? 'தமிழ் குரல் உருவாக்கி & பகிர்வு (Voice Maker)' : 'Tamil Voice Maker & Forwarder'}
        </h2>
        <p className="text-xs text-slate-500">
          For Anganwadi / ASHA workers: compose a Tamil message, preview it aloud in Voice-Over, and forward via WhatsApp or SMS to women without app access.
        </p>
        <textarea
          rows={3}
          value={customVoiceText}
          onChange={(e) => setCustomVoiceText(e.target.value)}
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => speak(customVoiceText, 'ta-IN')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold min-h-[42px]"
          >
            <Volume2 className="w-4 h-4 text-teal-300" />
            <span>Play Voice-Over (ta-IN)</span>
          </button>
          <a
            href={buildWhatsAppLink(customVoiceText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold min-h-[42px]"
          >
            <Send className="w-4 h-4" />
            <span>Forward WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(customVoiceText);
              pushToast('Tamil message copied!', 'success');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold min-h-[42px]"
          >
            <Copy className="w-4 h-4" />
            <span>Copy Text</span>
          </button>
        </div>
      </section>
    </div>
  );
}
