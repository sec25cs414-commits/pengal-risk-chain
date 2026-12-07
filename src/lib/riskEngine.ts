import { z } from 'zod';
import { INDICATOR_CATALOG, LIFE_STAGES_META } from '@/data/mockData';
import { EnrichedIndicator, LifeStageScore, RiskBand } from '@/types';

export function getBandFromScore(score: number): RiskBand {
  if (score >= 60) return 'red';
  if (score >= 35) return 'amber';
  return 'green';
}

export function computeIndicators(
  ratios: Record<string, { num: number; den: number }>
): EnrichedIndicator[] {
  return INDICATOR_CATALOG.map((meta) => {
    const raw = ratios[meta.id] || { num: 0, den: 1 };
    const achievedPct = raw.den > 0 ? Math.min(100, Math.round((raw.num / raw.den) * 100)) : 0;
    const gap = Math.max(0, meta.targetPct - achievedPct);
    const priority = Number(((gap * meta.weight) / meta.effort).toFixed(1));
    return { ...meta, num: raw.num, den: raw.den, achievedPct, gap, priority };
  });
}

/**
 * Risk carries forward: adjusted = min(100, own + 0.25 * previous stage)
 */
export function computeLifeStageChain(
  ratios: Record<string, { num: number; den: number }>
): LifeStageScore[] {
  const enriched = computeIndicators(ratios);
  const stages: LifeStageScore[] = [];
  let prevAdjusted = 0;

  for (const st of LIFE_STAGES_META) {
    const stageInds = enriched.filter((i) => i.lifeStage === st.id);
    const totalW = stageInds.reduce((acc, i) => acc + i.weight, 0) || 1;
    const weightedGap = stageInds.reduce((acc, i) => acc + i.gap * i.weight, 0);
    const own = Math.min(100, Math.round((weightedGap / totalW) * 2.2));
    const carryForward = Math.round(0.25 * prevAdjusted);
    const adjusted = Math.min(100, own + carryForward);
    const worst = [...stageInds].sort((a, b) => b.gap * b.weight - a.gap * a.weight)[0];

    stages.push({
      id: st.id,
      order: st.order,
      nameEn: st.nameEn,
      nameTa: st.nameTa,
      ageRange: st.ageRange,
      own,
      previousStage: prevAdjusted,
      carryForward,
      adjusted,
      band: getBandFromScore(adjusted),
      highestReasonEn: worst
        ? `Driven by ${worst.nameEn} (${worst.achievedPct}% vs ${worst.targetPct}% target) + ${carryForward} pts carried from prior stage.`
        : 'All stage indicators on track.',
      highestReasonTa: worst
        ? `${worst.nameTa} (${worst.achievedPct}% / இலக்கு ${worst.targetPct}%) மற்றும் முந்தைய பருவத் தொடர்ச்சி (+${carryForward}).`
        : 'அனைத்து குறியீடுகளும் சீராக உள்ளன.',
    });
    prevAdjusted = adjusted;
  }

  return stages;
}

export function computeTop4Actions(
  ratios: Record<string, { num: number; den: number }>
): EnrichedIndicator[] {
  return computeIndicators(ratios)
    .filter((i) => i.gap > 0)
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 4);
}

const CsvRowSchema = z
  .object({
    panchayat_id: z.string().min(1),
    year: z.coerce.number().int().min(2015).max(2035),
    indicator_id: z.string().min(1),
    numerator: z.coerce.number().int().min(0),
    denominator: z.coerce.number().int().positive(),
  })
  .refine((r) => r.numerator <= r.denominator, {
    message: 'Numerator cannot be larger than denominator',
  });

export interface CsvParseResult {
  validRows: Array<{
    panchayatId: string;
    year: number;
    indicatorId: string;
    num: number;
    den: number;
  }>;
  flaggedRows: Array<{
    rowNumber: number;
    indicatorId: string;
    reason: string;
  }>;
}

export function parseAndValidateCsv(csvText: string, defaultPanchayatId: string): CsvParseResult {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return {
      validRows: [],
      flaggedRows: [{ rowNumber: 1, indicatorId: '-', reason: 'CSV requires a header row and at least 1 data row.' }],
    };
  }

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const idxOf = (col: string) => headers.indexOf(col);
  const idIdx = idxOf('indicator_id');
  const numIdx = idxOf('numerator');
  const denIdx = idxOf('denominator');
  const gpIdx = idxOf('panchayat_id');
  const yrIdx = idxOf('year');

  if (idIdx === -1 || numIdx === -1 || denIdx === -1) {
    return {
      validRows: [],
      flaggedRows: [{ rowNumber: 1, indicatorId: '-', reason: 'Missing columns: indicator_id, numerator, denominator' }],
    };
  }

  const validIds = new Set(INDICATOR_CATALOG.map((i) => i.id));
  const validRows: CsvParseResult['validRows'] = [];
  const flaggedRows: CsvParseResult['flaggedRows'] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    const candidate = {
      panchayat_id: gpIdx !== -1 && cols[gpIdx] ? cols[gpIdx] : defaultPanchayatId,
      year: yrIdx !== -1 && cols[yrIdx] ? cols[yrIdx] : 2025,
      indicator_id: cols[idIdx] || '',
      numerator: cols[numIdx],
      denominator: cols[denIdx],
    };

    if (!validIds.has(candidate.indicator_id)) {
      flaggedRows.push({
        rowNumber: i + 1,
        indicatorId: candidate.indicator_id || '(blank)',
        reason: `Unknown indicator_id "${candidate.indicator_id}"`,
      });
      continue;
    }

    const parsed = CsvRowSchema.safeParse(candidate);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((iss) => iss.message).join('; ');
      flaggedRows.push({
        rowNumber: i + 1,
        indicatorId: candidate.indicator_id,
        reason: msg,
      });
    } else {
      validRows.push({
        panchayatId: parsed.data.panchayat_id,
        year: parsed.data.year,
        indicatorId: parsed.data.indicator_id,
        num: parsed.data.numerator,
        den: parsed.data.denominator,
      });
    }
  }

  return { validRows, flaggedRows };
}
