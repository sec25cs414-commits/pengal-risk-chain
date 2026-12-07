'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Lock, AlertOctagon, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CsvParseResult, parseAndValidateCsv } from '@/lib/riskEngine';

const UploadSchema = z.object({
  csvText: z.string().min(10, 'Paste CSV data or upload a .csv file first.'),
});

type UploadForm = z.infer<typeof UploadSchema>;

const SAMPLE_BAD_CSV = `panchayat_id,year,indicator_id,numerator,denominator
gp_kaveripakkam,2025,IND-01,62,58
gp_kaveripakkam,2025,IND-09,38,45
gp_kaveripakkam,2025,IND-10,210,190`;

export default function DataImportPage() {
  const { session, setDemoRole, currentPanchayat, updateIndicators, pushToast } = useApp();
  const [result, setResult] = useState<CsvParseResult | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<UploadForm>({
    resolver: zodResolver(UploadSchema),
    defaultValues: { csvText: SAMPLE_BAD_CSV },
  });

  if (session.role !== 'panchayat') {
    return (
      <div className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4">
        <Lock className="w-10 h-10 text-amber-600 mx-auto" />
        <h1 className="text-lg font-extrabold">Panchayat Role Required</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Only the <strong>panchayat</strong> role can upload the 21 indicator CSV dataset.
        </p>
        <button
          type="button"
          onClick={() => setDemoRole('panchayat')}
          className="px-5 py-3 rounded-xl bg-teal-700 text-white text-sm font-bold min-h-[44px]"
        >
          Switch to Panchayat Role
        </button>
      </div>
    );
  }

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setValue('csvText', String(ev.target?.result || ''));
    };
    reader.readAsText(file);
  };

  const onSubmit = async (values: UploadForm) => {
    const parsed = parseAndValidateCsv(values.csvText, currentPanchayat.id);
    setResult(parsed);

    if (parsed.validRows.length > 0) {
      await fetch('/api/data/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rows: parsed.validRows }),
      }).catch(() => null);
      updateIndicators(parsed.validRows);
    }

    if (parsed.flaggedRows.length > 0) {
      pushToast(`${parsed.flaggedRows.length} data-quality flag(s) detected!`, 'warning');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
          <Upload className="w-5 h-5" />
          <h1 className="text-lg font-extrabold">CSV Data Import & Quality Check</h1>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Upload 21 Gram Panchayat indicators per village and year. Rows where <strong>numerator &gt; denominator</strong> are automatically flagged and rejected.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Choose .CSV File</span>
            <input type="file" accept=".csv,text/csv" onChange={handleFile} className="hidden" />
          </label>

          <textarea
            rows={6}
            {...register('csvText')}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 font-mono text-xs"
          />
          {errors.csvText && (
            <p className="text-xs text-red-600">{errors.csvText.message}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-sm font-bold min-h-[46px]"
          >
            Validate & Import CSV
          </button>
        </form>

        {result && (
          <div className="space-y-3 text-xs">
            {result.flaggedRows.length > 0 && (
              <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-900 p-3.5 space-y-1.5">
                <div className="font-extrabold text-red-800 dark:text-red-300 flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4" />
                  <span>{result.flaggedRows.length} Data-Quality Flag(s)</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-red-700 dark:text-red-200">
                  {result.flaggedRows.map((f, idx) => (
                    <li key={idx}>
                      Row {f.rowNumber} ({f.indicatorId}): {f.reason}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.validRows.length > 0 && (
              <div className="rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-300 dark:border-teal-800 p-3.5 flex items-center gap-2 text-teal-900 dark:text-teal-200 font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{result.validRows.length} valid row(s) imported into dashboard state.</span>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
