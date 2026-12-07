export type UserRole = 'panchayat' | 'helper' | 'viewer';

export type RiskBand = 'green' | 'amber' | 'red';

export type Language = 'en' | 'ta';

export type LifeStageId =
  | 'early_childhood'
  | 'primary_school'
  | 'teen_years'
  | 'motherhood'
  | 'livelihood';

export interface UserSession {
  email: string;
  name: string;
  role: UserRole;
  workerId?: string;
  panchayatId?: string;
  mode: 'supabase' | 'demo';
}

export interface Panchayat {
  id: string;
  nameEn: string;
  nameTa: string;
  districtEn: string;
  blockEn: string;
  populationWomen: number;
  lat: number;
  lng: number;
  indicatorsByYear: Record<number, Record<string, { num: number; den: number }>>;
}

export interface IndicatorMeta {
  id: string;
  lifeStage: LifeStageId;
  nameEn: string;
  nameTa: string;
  department: string;
  departmentTa: string;
  targetPct: number;
  weight: number;
  effort: number;
  actionEn: string;
  actionTa: string;
}

export interface EnrichedIndicator extends IndicatorMeta {
  num: number;
  den: number;
  achievedPct: number;
  gap: number;
  priority: number;
}

export interface LifeStageScore {
  id: LifeStageId;
  order: number;
  nameEn: string;
  nameTa: string;
  ageRange: string;
  own: number;
  previousStage: number;
  carryForward: number;
  adjusted: number;
  band: RiskBand;
  highestReasonEn: string;
  highestReasonTa: string;
}

export interface EarlySignalRow {
  id: string;
  signalEn: string;
  signalTa: string;
  watched: number;
  flagged: number;
  alertRuleEn: string;
  alertRuleTa: string;
  leadTimeEn: string;
  whoActsEn: string;
  whoActsTa: string;
}

export interface SchemeMatch {
  id: string;
  nameEn: string;
  nameTa: string;
  department: string;
  status: 'applied' | 'missing_crack';
  docsEn: string;
  docsTa: string;
}

export interface AssignedFamily {
  id: string;
  panchayatId: string;
  assignedWorkerId: string;
  workerName: string;
  ward: string;
  personNameEn: string;
  personNameTa: string;
  ageGroup: string;
  stageId: LifeStageId;
  riskLevel: RiskBand;
  flaggedReasonEn: string;
  flaggedReasonTa: string;
  eligibleSchemes: SchemeMatch[];
  nextHelpEn: string;
  nextHelpTa: string;
  hasAppAccess: boolean;
  consentGiven: boolean;
  voiceConfirmTa: string;
}

export interface WomensTrafficCard {
  id: string;
  topicEn: string;
  topicTa: string;
  band: RiskBand;
  statusLabelEn: string;
  statusLabelTa: string;
  plainCountEn: string;
  plainCountTa: string;
  nextStepEn: string;
  nextStepTa: string;
  listenTextTa: string;
}

export interface AuditEntry {
  id: string;
  createdAt: string;
  actorName: string;
  actorRole: string;
  action: string;
  target: string;
  panchayatId: string;
}

export interface NearbyServiceItem {
  id: string;
  category: 'anganwadi' | 'hospital' | 'osc';
  name: string;
  address: string;
  distanceKm: number;
  phone?: string;
  source: 'google_places' | 'demo_directory';
}
