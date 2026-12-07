import {
  AssignedFamily,
  EarlySignalRow,
  IndicatorMeta,
  NearbyServiceItem,
  Panchayat,
  WomensTrafficCard,
} from '@/types';

export const LIFE_STAGES_META = [
  { id: 'early_childhood' as const, order: 1, nameEn: 'Early Childhood', nameTa: 'ஆரம்பக் குழந்தைப் பருவம்', ageRange: '0–6 yrs' },
  { id: 'primary_school' as const, order: 2, nameEn: 'Primary School', nameTa: 'ஆரம்பப் பள்ளிப் பருவம்', ageRange: '6–11 yrs' },
  { id: 'teen_years' as const, order: 3, nameEn: 'Teen Years', nameTa: 'பதின்மப் பருவம்', ageRange: '11–18 yrs' },
  { id: 'motherhood' as const, order: 4, nameEn: 'Motherhood', nameTa: 'தாய்மைப் பருவம்', ageRange: '18–45 yrs' },
  { id: 'livelihood' as const, order: 5, nameEn: 'Livelihood & Elderly', nameTa: 'வாழ்வாதாரம் & முதியோர்', ageRange: '18+ / 60+ yrs' },
];

export const INDICATOR_CATALOG: IndicatorMeta[] = [
  { id: 'IND-01', lifeStage: 'early_childhood', nameEn: 'Girl Birth Registration (<21d)', nameTa: 'பெண் குழந்தை பிறப்புப் பதிவு', department: 'Revenue / GP', departmentTa: 'வருவாய் / ஊராட்சி', targetPct: 100, weight: 4, effort: 1, actionEn: 'Run weekly Anganwadi birth-certificate camp', actionTa: 'வாராந்திர பிறப்புச் சான்றிதழ் முகாம் நடத்துதல்' },
  { id: 'IND-02', lifeStage: 'early_childhood', nameEn: 'Full Immunization (0–2 yrs)', nameTa: 'வயதுக்கேற்ற முழுத் தடுப்பூசி', department: 'Health (ASHA)', departmentTa: 'சுகாதாரம் (ASHA)', targetPct: 98, weight: 5, effort: 2, actionEn: 'Follow up missed vaccine doses via ASHA visits', actionTa: 'தவறிய தடுப்பூசிகளை ASHA மூலம் நிறைவு செய்தல்' },
  { id: 'IND-03', lifeStage: 'early_childhood', nameEn: 'Normal Weight-for-Age (0–6 yrs)', nameTa: 'சரியான எடை குழந்தைகள்', department: 'ICDS / Anganwadi', departmentTa: 'அங்கன்வாடி / ICDS', targetPct: 92, weight: 5, effort: 3, actionEn: 'Issue double take-home ration & weekly weighing', actionTa: 'கூடுதல் சத்துமாவு & வாராந்திர எடை பரிசோதனை' },
  { id: 'IND-04', lifeStage: 'early_childhood', nameEn: 'Anganwadi Preschool Attendance', nameTa: 'அங்கன்வாடி முன்பருவ வருகை', department: 'ICDS / Anganwadi', departmentTa: 'அங்கன்வாடி / ICDS', targetPct: 90, weight: 3, effort: 2, actionEn: 'Visit homes of irregular preschoolers', actionTa: 'அங்கன்வாடி வராத குழந்தைகளின் வீடுகளுக்குச் செல்லுதல்' },

  { id: 'IND-05', lifeStage: 'primary_school', nameEn: 'Girls Primary Enrollment (6–11)', nameTa: 'ஆரம்பப் பள்ளி சேர்க்கை', department: 'School Education', departmentTa: 'பள்ளிக் கல்வி', targetPct: 100, weight: 5, effort: 2, actionEn: 'Enroll migrant out-of-school girls in bridge class', actionTa: 'புலம்பெயர் குழந்தைகளை சிறப்புப் பள்ளியில் சேர்த்தல்' },
  { id: 'IND-06', lifeStage: 'primary_school', nameEn: 'Primary Attendance (>=80%)', nameTa: 'ஆரம்பப் பள்ளி வருகை (>=80%)', department: 'School Education', departmentTa: 'பள்ளிக் கல்வி', targetPct: 95, weight: 4, effort: 2, actionEn: 'Track 3-day absences via SMC & ASHA alert', actionTa: '3 நாட்கள் வராத மாணவிகளைப் பின்தொடர்தல்' },
  { id: 'IND-07', lifeStage: 'primary_school', nameEn: 'Functional Girls Toilet & Water', nameTa: 'பள்ளிகளில் பெண்கள் கழிப்பறை & குடிநீர்', department: 'Rural Dev / GP', departmentTa: 'ஊரக வளர்ச்சி / ஊராட்சி', targetPct: 100, weight: 4, effort: 2, actionEn: 'Repair school toilet water tap with GP sanitation fund', actionTa: 'பள்ளி கழிப்பறை குழாய் & கதவு பழுதுபார்த்தல்' },
  { id: 'IND-08', lifeStage: 'primary_school', nameEn: 'Class 5 to Class 6 Transition', nameTa: '5-ம் வகுப்பு -> 6-ம் வகுப்பு சேர்க்கை', department: 'School Education', departmentTa: 'பள்ளிக் கல்வி', targetPct: 98, weight: 4, effort: 2, actionEn: 'Verify upper-primary enrollment for all Class 5 girls', actionTa: '6-ம் வகுப்பு சேர்க்கையை உறுதி செய்தல்' },

  { id: 'IND-09', lifeStage: 'teen_years', nameEn: 'Class 8 to Class 9 Transition', nameTa: '8-ம் வகுப்பு -> 9-ம் வகுப்பு சேர்க்கை', department: 'School Education', departmentTa: 'பள்ளிக் கல்வி', targetPct: 96, weight: 5, effort: 2, actionEn: 'Arrange free bicycle / bus pass & Class 9 bridge camp', actionTa: 'இலவச மிதிவண்டி / பேருந்து அட்டை & 9-ம் வகுப்பு சேர்க்கை' },
  { id: 'IND-10', lifeStage: 'teen_years', nameEn: 'Adolescent Non-Anaemic Rate', nameTa: 'இரத்த சோகை இல்லாத வளரிளம் பெண்கள்', department: 'Health (RBSK / WIFS)', departmentTa: 'சுகாதாரம் (RBSK)', targetPct: 85, weight: 5, effort: 3, actionEn: 'Distribute weekly IFA tablets & Hb screening camp', actionTa: 'வாராந்திர இரும்புச்சத்து மாத்திரை & Hb முகாம்' },
  { id: 'IND-11', lifeStage: 'teen_years', nameEn: 'Menstrual Hygiene Kit Access', nameTa: 'மாதவிடாய் சுகாதார நாப்கின் வசதி', department: 'Health & School Ed', departmentTa: 'சுகாதாரம் & கல்வி', targetPct: 95, weight: 4, effort: 1, actionEn: 'Restock school & Anganwadi napkin vending units', actionTa: 'பள்ளி & அங்கன்வாடி நாப்கின் இயந்திரங்களை நிரப்புதல்' },
  { id: 'IND-12', lifeStage: 'teen_years', nameEn: 'Class 10 Secondary Retention', nameTa: '10-ம் வகுப்பு இடைநிற்றல் தடுப்பு', department: 'School Education', departmentTa: 'பள்ளிக் கல்வி', targetPct: 95, weight: 5, effort: 3, actionEn: 'Link at-risk girls to Pudhumai Penn / scholarships', actionTa: 'கல்வி உதவித்தொகை திட்டங்களில் இணைத்தல்' },
  { id: 'IND-13', lifeStage: 'teen_years', nameEn: 'Zero Early Marriage (<18 yrs)', nameTa: '18 வயதுக்குட்பட்ட திருமணத் தடுப்பு', department: 'Social Welfare / GP', departmentTa: 'சமூக நலத்துறை', targetPct: 100, weight: 5, effort: 2, actionEn: 'Convene Child Protection Committee family counseling', actionTa: 'குழந்தைகள் பாதுகாப்பு குழு குடும்ப ஆலோசனை' },

  { id: 'IND-14', lifeStage: 'motherhood', nameEn: 'First-Trimester ANC (<12 wks)', nameTa: 'முதல் 12 வாரத்தில் ANC பதிவு', department: 'Health (PHC / VHN)', departmentTa: 'சுகாதாரம் (VHN)', targetPct: 95, weight: 5, effort: 2, actionEn: 'Register missed pregnant mothers in PICME', actionTa: 'விடுபட்ட கர்ப்பிணிகளை PICME தளத்தில் பதிவு செய்தல்' },
  { id: 'IND-15', lifeStage: 'motherhood', nameEn: 'High-Risk Pregnancy Tracking', nameTa: 'அதிக அபாய கர்ப்பிணிப் பராமரிப்பு', department: 'Health (PHC / ASHA)', departmentTa: 'சுகாதாரம் (PHC)', targetPct: 95, weight: 5, effort: 2, actionEn: 'Schedule PHC doctor review & transport voucher', actionTa: 'PHC மருத்துவர் பரிசோதனை & வாகன வசதி' },
  { id: 'IND-16', lifeStage: 'motherhood', nameEn: 'Safe Institutional Delivery', nameTa: 'மருத்துவமனையில் பாதுகாப்பான பிரசவம்', department: 'Health (PHC)', departmentTa: 'சுகாதாரம்', targetPct: 100, weight: 5, effort: 2, actionEn: 'Pre-map 108 ambulance for remote hamlets', actionTa: 'குக்கிராமங்களுக்கு 108 ஆம்புலன்ஸ் ஏற்பாடு' },
  { id: 'IND-17', lifeStage: 'motherhood', nameEn: 'Maternity Benefit Paid (PMMVY)', nameTa: 'மகப்பேறு நிதியுதவி பெற்ற தாய்மார்கள்', department: 'Health / Social Welfare', departmentTa: 'சுகாதாரம் / சமூக நலன்', targetPct: 95, weight: 4, effort: 2, actionEn: 'Clear Aadhaar-bank seeding backlog for mothers', actionTa: 'ஆதார்-வங்கி இணைப்பு நிலுவையைச் சரிசெய்தல்' },

  { id: 'IND-18', lifeStage: 'livelihood', nameEn: 'SHG Membership & Bank Credit', nameTa: 'சுயஉதவிக்குழு & வங்கிக் கடன்', department: 'TNSRLM (Mahalir)', departmentTa: 'மகளிர் திட்டம்', targetPct: 90, weight: 4, effort: 2, actionEn: 'Host GP-level SHG bank credit linkage camp', actionTa: 'சுயஉதவிக்குழு வங்கிக் கடன் சிறப்பு முகாம்' },
  { id: 'IND-19', lifeStage: 'livelihood', nameEn: 'Widow & Elderly Pension Paid', nameTa: 'விதவை & முதியோர் ஓய்வூதியம்', department: 'Revenue / Social Welfare', departmentTa: 'வருவாய் / சமூக நலன்', targetPct: 95, weight: 5, effort: 2, actionEn: 'Process pending widow/OAP applications at e-Sevai', actionTa: 'இ-சேவை மையத்தில் ஓய்வூதியம் விண்ணப்பித்தல்' },
  { id: 'IND-20', lifeStage: 'livelihood', nameEn: 'Women MGNREGS Wage Parity', nameTa: '100 நாள் வேலை சம ஊதியம்', department: 'Rural Dev (DRDA)', departmentTa: 'ஊரக வளர்ச்சி', targetPct: 90, weight: 3, effort: 2, actionEn: 'Issue individual job cards & verify DBT wages', actionTa: 'தனி வேலை அட்டை & நேரடி வங்கி ஊதியம் உறுதி' },
  { id: 'IND-21', lifeStage: 'livelihood', nameEn: 'Women in Gram / Mahila Sabha', nameTa: 'கிராம / மகளிர் சபையில் பெண்கள்', department: 'Gram Panchayat', departmentTa: 'கிராம ஊராட்சி', targetPct: 80, weight: 4, effort: 1, actionEn: 'Send Tamil voice alerts 48h before Mahila Sabha', actionTa: 'மகளிர் சபைக்கு முன் தமிழ் குரல் அழைப்பு அனுப்புதல்' },
];

function scaleYear(base: Record<string, { num: number; den: number }>, delta: number) {
  const out: Record<string, { num: number; den: number }> = {};
  for (const [k, v] of Object.entries(base)) {
    const num = Math.max(1, Math.min(v.den, Math.round(v.num + delta * (v.den / 100))));
    out[k] = { num, den: v.den };
  }
  return out;
}

const GP1_2025 = {
  'IND-01': { num: 54, den: 58 }, 'IND-02': { num: 102, den: 112 }, 'IND-03': { num: 198, den: 245 }, 'IND-04': { num: 152, den: 185 },
  'IND-05': { num: 205, den: 215 }, 'IND-06': { num: 174, den: 215 }, 'IND-07': { num: 3, den: 4 }, 'IND-08': { num: 44, den: 48 },
  'IND-09': { num: 31, den: 45 }, 'IND-10': { num: 118, den: 190 }, 'IND-11': { num: 142, den: 190 }, 'IND-12': { num: 34, den: 44 }, 'IND-13': { num: 42, den: 44 },
  'IND-14': { num: 48, den: 64 }, 'IND-15': { num: 46, den: 64 }, 'IND-16': { num: 59, den: 62 }, 'IND-17': { num: 42, den: 62 },
  'IND-18': { num: 310, den: 460 }, 'IND-19': { num: 96, den: 145 }, 'IND-20': { num: 265, den: 340 }, 'IND-21': { num: 165, den: 320 },
};

const GP2_2025 = {
  'IND-01': { num: 49, den: 50 }, 'IND-02': { num: 96, den: 100 }, 'IND-03': { num: 194, den: 210 }, 'IND-04': { num: 158, den: 170 },
  'IND-05': { num: 186, den: 190 }, 'IND-06': { num: 172, den: 190 }, 'IND-07': { num: 4, den: 4 }, 'IND-08': { num: 41, den: 42 },
  'IND-09': { num: 37, den: 40 }, 'IND-10': { num: 132, den: 165 }, 'IND-11': { num: 150, den: 165 }, 'IND-12': { num: 36, den: 39 }, 'IND-13': { num: 39, den: 39 },
  'IND-14': { num: 46, den: 52 }, 'IND-15': { num: 45, den: 52 }, 'IND-16': { num: 51, den: 52 }, 'IND-17': { num: 41, den: 52 },
  'IND-18': { num: 342, den: 390 }, 'IND-19': { num: 102, den: 118 }, 'IND-20': { num: 254, den: 290 }, 'IND-21': { num: 205, den: 280 },
};

const GP3_2025 = {
  'IND-01': { num: 41, den: 48 }, 'IND-02': { num: 78, den: 95 }, 'IND-03': { num: 138, den: 196 }, 'IND-04': { num: 112, den: 160 },
  'IND-05': { num: 158, den: 180 }, 'IND-06': { num: 126, den: 180 }, 'IND-07': { num: 2, den: 4 }, 'IND-08': { num: 32, den: 40 },
  'IND-09': { num: 24, den: 38 }, 'IND-10': { num: 88, den: 162 }, 'IND-11': { num: 102, den: 162 }, 'IND-12': { num: 25, den: 38 }, 'IND-13': { num: 33, den: 38 },
  'IND-14': { num: 34, den: 54 }, 'IND-15': { num: 32, den: 54 }, 'IND-16': { num: 46, den: 54 }, 'IND-17': { num: 28, den: 54 },
  'IND-18': { num: 210, den: 370 }, 'IND-19': { num: 68, den: 125 }, 'IND-20': { num: 195, den: 295 }, 'IND-21': { num: 110, den: 270 },
};

// 6 Synthetic Villages / Gram Panchayats
export const PANCHAYATS: Panchayat[] = [
  {
    id: 'gp_kaveripakkam',
    nameEn: 'Kaveripakkam Gram Panchayat',
    nameTa: 'காவேரிப்பாக்கம் ஊராட்சி',
    districtEn: 'Ranipet District',
    blockEn: 'Kaveripakkam Block',
    populationWomen: 2480,
    lat: 12.903,
    lng: 79.461,
    indicatorsByYear: { 2023: scaleYear(GP1_2025, -8), 2024: scaleYear(GP1_2025, -4), 2025: GP1_2025 },
  },
  {
    id: 'gp_thiruvaiyaru',
    nameEn: 'Thiruvaiyaru South Gram Panchayat',
    nameTa: 'திருவையாறு தெற்கு ஊராட்சி',
    districtEn: 'Thanjavur District',
    blockEn: 'Thiruvaiyaru Block',
    populationWomen: 2120,
    lat: 10.881,
    lng: 79.104,
    indicatorsByYear: { 2023: scaleYear(GP2_2025, -7), 2024: scaleYear(GP2_2025, -3), 2025: GP2_2025 },
  },
  {
    id: 'gp_sankarapuram',
    nameEn: 'Sankarapuram East Gram Panchayat',
    nameTa: 'சங்கராபுரம் கிழக்கு ஊராட்சி',
    districtEn: 'Kallakurichi District',
    blockEn: 'Sankarapuram Block',
    populationWomen: 1890,
    lat: 11.886,
    lng: 78.902,
    indicatorsByYear: { 2023: scaleYear(GP3_2025, -9), 2024: scaleYear(GP3_2025, -5), 2025: GP3_2025 },
  },
  {
    id: 'gp_cheyyar_west',
    nameEn: 'Cheyyar West Gram Panchayat',
    nameTa: 'செய்யாறு மேற்கு ஊராட்சி',
    districtEn: 'Tiruvannamalai District',
    blockEn: 'Cheyyar Block',
    populationWomen: 2290,
    lat: 12.662,
    lng: 79.541,
    indicatorsByYear: { 2023: scaleYear(GP1_2025, -6), 2024: scaleYear(GP1_2025, -2), 2025: scaleYear(GP1_2025, 3) },
  },
  {
    id: 'gp_pattukkottai',
    nameEn: 'Pattukkottai North Gram Panchayat',
    nameTa: 'பட்டுக்கோட்டை வடக்கு ஊராட்சி',
    districtEn: 'Thanjavur District',
    blockEn: 'Pattukkottai Block',
    populationWomen: 2650,
    lat: 10.427,
    lng: 79.319,
    indicatorsByYear: { 2023: scaleYear(GP2_2025, -5), 2024: scaleYear(GP2_2025, -2), 2025: scaleYear(GP2_2025, 2) },
  },
  {
    id: 'gp_gingee_hills',
    nameEn: 'Gingee Hills Gram Panchayat',
    nameTa: 'செஞ்சி மலைப்பகுதி ஊராட்சி',
    districtEn: 'Villupuram District',
    blockEn: 'Gingee Block',
    populationWomen: 1640,
    lat: 12.253,
    lng: 79.417,
    indicatorsByYear: { 2023: scaleYear(GP3_2025, -10), 2024: scaleYear(GP3_2025, -6), 2025: scaleYear(GP3_2025, -2) },
  },
];

export const WORKERS = [
  { id: 'asha_meena', nameEn: 'Meena S. (ASHA — Wards 1 & 2)', nameTa: 'மீனா (ASHA — வார்டு 1 & 2)', role: 'ASHA' },
  { id: 'aww_selvi', nameEn: 'Selvi K. (Anganwadi — Wards 3 & 4)', nameTa: 'செல்வி (அங்கன்வாடி — வார்டு 3 & 4)', role: 'Anganwadi' },
  { id: 'asha_deepa', nameEn: 'Deepa R. (ASHA — Hamlet & Hill Wards)', nameTa: 'தீபா (ASHA — குக்கிராம வார்டு)', role: 'ASHA' },
];

// 18 Synthetic Named People across the 6 villages (clearly labeled synthetic demo data)
export const SYNTHETIC_FAMILIES: AssignedFamily[] = [
  {
    id: 'FAM-101', panchayatId: 'gp_kaveripakkam', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 1 (Mel Street)', personNameEn: 'Lakshmi Narayanan', personNameTa: 'லட்சுமி',
    ageGroup: '24 yrs • Motherhood', stageId: 'motherhood', riskLevel: 'red',
    flaggedReasonEn: '15 weeks pregnant; PICME registration pending & Hb 9.1 g/dL',
    flaggedReasonTa: '15 வார கர்ப்பிணி; PICME பதிவு நிலுவை & ஹீமோகுளோபின் 9.1',
    eligibleSchemes: [
      { id: 'SCH-MRMBS', nameEn: 'Dr. Muthulakshmi Reddy Maternity Benefit', nameTa: 'முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவி', department: 'Health (PHC)', status: 'missing_crack', docsEn: 'Aadhaar, PICME ID, Bank Passbook', docsTa: 'ஆதார், PICME எண், வங்கிப் புத்தகம்' },
      { id: 'SCH-PMMVY', nameEn: 'PMMVY Nutrition Kit & Cash Aid', nameTa: 'பிரதம மந்திரி மகப்பேறு சத்துணவு உதவி', department: 'ICDS', status: 'applied', docsEn: 'MCP Card', docsTa: 'தாய்-சேய் நல அட்டை' },
    ],
    nextHelpEn: 'Accompany to PHC for PICME ID & iron sucrose check',
    nextHelpTa: 'ஆரம்ப சுகாதார நிலையத்தில் PICME பதிவு & இரும்புச்சத்து பரிசோதனை',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் லட்சுமி. உங்களுக்கு தகுதியான முத்துலட்சுமி ரெட்டி மகப்பேறு உதவித்தொகை பதிவு செய்யப்படுகிறது.',
  },
  {
    id: 'FAM-102', panchayatId: 'gp_kaveripakkam', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 2 (Colony)', personNameEn: 'Kavitha & Divya', personNameTa: 'கவிதா & திவ்யா',
    ageGroup: '14 yrs • Class 9', stageId: 'teen_years', riskLevel: 'amber',
    flaggedReasonEn: 'Missed 6 school days after Class 8->9 shift; anaemia screen pending',
    flaggedReasonTa: '9-ம் வகுப்பு மாறியபின் 6 நாள் விடுப்பு; இரத்த சோகை பரிசோதனை நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-BIKE', nameEn: 'Free School Bicycle & Bus Pass', nameTa: 'இலவச பள்ளி மிதிவண்டி & பேருந்து அட்டை', department: 'School Education', status: 'missing_crack', docsEn: 'Class 9 Bonafide Certificate', docsTa: '9-ம் வகுப்பு பள்ளிச் சான்றிதழ்' },
      { id: 'SCH-WIFS', nameEn: 'WIFS Weekly Iron-Folic Tablets', nameTa: 'வாரம் தோறும் இரும்புச்சத்து மாத்திரை', department: 'Health (RBSK)', status: 'applied', docsEn: 'School Health Card', docsTa: 'பள்ளி சுகாதார அட்டை' },
    ],
    nextHelpEn: 'Meet parents & HM to issue Class 9 bus pass and restart attendance',
    nextHelpTa: 'பெற்றோர் & தலைமை ஆசிரியரைச் சந்தித்து பேருந்து அட்டை வழங்குதல்',
    hasAppAccess: true, consentGiven: false,
    voiceConfirmTa: 'வணக்கம் கவிதா. உங்கள் மகள் திவ்யாவிற்கு 9-ம் வகுப்பு பேருந்து அட்டை மற்றும் இரும்புச்சத்து மாத்திரை ஒதுக்கப்பட்டுள்ளது.',
  },
  {
    id: 'FAM-103', panchayatId: 'gp_kaveripakkam', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 3 (Tank Bund)', personNameEn: 'Anitha & Baby Yazhini', personNameTa: 'அனிதா & குழந்தை யாழினி',
    ageGroup: '2 yrs • Early Childhood', stageId: 'early_childhood', riskLevel: 'red',
    flaggedReasonEn: 'Child weight dropped 400g over 2 months (moved to severe underweight watch)',
    flaggedReasonTa: '2 மாதத்தில் குழந்தை எடை 400 கிராம் குறைந்துள்ளது',
    eligibleSchemes: [
      { id: 'SCH-ICDS2X', nameEn: 'Double Take-Home Nutrition Ration', nameTa: 'இரட்டை சத்துமாவு & முட்டைத் திட்டம்', department: 'ICDS / Anganwadi', status: 'missing_crack', docsEn: 'Anganwadi Growth Card', docsTa: 'அங்கன்வாடி வளர்ச்சி அட்டை' },
    ],
    nextHelpEn: 'Deliver double Sathumavu pack & refer to PHC nutrition clinic',
    nextHelpTa: 'இரட்டை சத்துமாவு வழங்கி PHC ஊட்டச்சத்து மருத்துவரிடம் அழைத்துச் செல்லுதல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் அனிதா. குழந்தை யாழினிக்கு கூடுதல் சத்துமாவு அங்கன்வாடியில் தயாராக உள்ளது.',
  },
  {
    id: 'FAM-104', panchayatId: 'gp_kaveripakkam', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 4 (Bazaar)', personNameEn: 'Kamala Ammal', personNameTa: 'கமலா அம்மாள்',
    ageGroup: '63 yrs • Elderly Widow', stageId: 'livelihood', riskLevel: 'amber',
    flaggedReasonEn: 'Eligible widow pension pending bank-Aadhaar KYC for 50 days',
    flaggedReasonTa: 'விதவை ஓய்வூதியம் வங்கி-ஆதார் KYC இல்லாததால் 50 நாளாக நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-OAP', nameEn: 'Destitute Widow Pension (Rs. 1,200/mo)', nameTa: 'விதவை மாதாந்திர ஓய்வூதியம் (ரூ. 1,200)', department: 'Revenue / Social Welfare', status: 'missing_crack', docsEn: 'Aadhaar, Death Cert, Bank Passbook', docsTa: 'ஆதார், இறப்புச் சான்றிதழ், வங்கிப் புத்தகம்' },
    ],
    nextHelpEn: 'Help upload passbook KYC at Panchayat e-Sevai desk Friday morning',
    nextHelpTa: 'வெள்ளிக்கிழமை ஊராட்சி இ-சேவை மையத்தில் வங்கி KYC பதிவேற்ற உதவுதல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் கமலா அம்மா. உங்கள் விதவை ஓய்வூதிய KYC இந்த வாரம் இ-சேவையில் முடிக்கப்படும்.',
  },
  {
    id: 'FAM-105', panchayatId: 'gp_kaveripakkam', assignedWorkerId: 'asha_deepa', workerName: 'Deepa R. (ASHA)',
    ward: 'Hamlet 1 (Pudur)', personNameEn: 'Sathya M.', personNameTa: 'சத்யா',
    ageGroup: '29 yrs • SHG', stageId: 'livelihood', riskLevel: 'green',
    flaggedReasonEn: 'SHG group ready for bank credit renewal; Gram Sabha invited',
    flaggedReasonTa: 'சுயஉதவிக்குழு வங்கிக் கடன் புதுப்பித்தல் தயார் நிலையில் உள்ளது',
    eligibleSchemes: [
      { id: 'SCH-SHG', nameEn: 'Mahalir Thittam Bank Credit Linkage', nameTa: 'மகளிர் திட்டம் வங்கிக் கடன் இணைப்பு', department: 'TNSRLM', status: 'applied', docsEn: 'SHG Resolution & Savings Register', docsTa: 'குழு தீர்மானம் & சேமிப்புப் பதிவேடு' },
    ],
    nextHelpEn: 'Confirm SHG meeting attendance and Mahila Sabha participation',
    nextHelpTa: 'மகளிர் சபை கூட்டத்தில் பங்கேற்பை உறுதி செய்தல்',
    hasAppAccess: true, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் சத்யா. உங்கள் சுயஉதவிக்குழு கடன் புதுப்பித்தல் உறுதி செய்யப்பட்டது.',
  },
  // Thiruvaiyaru South (3)
  {
    id: 'FAM-201', panchayatId: 'gp_thiruvaiyaru', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 1 (River Bank)', personNameEn: 'Revathi S.', personNameTa: 'ரேவதி',
    ageGroup: '22 yrs • Motherhood', stageId: 'motherhood', riskLevel: 'green',
    flaggedReasonEn: 'ANC registered at 9 weeks; 1st maternity installment credited',
    flaggedReasonTa: '9 வாரத்தில் ANC பதிவு; முதல் தவணை வங்கியில் வரவு',
    eligibleSchemes: [
      { id: 'SCH-MRMBS', nameEn: 'Dr. Muthulakshmi Reddy Maternity Benefit', nameTa: 'முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவி', department: 'Health (PHC)', status: 'applied', docsEn: 'PICME Card', docsTa: 'PICME அட்டை' },
    ],
    nextHelpEn: 'Remind for 2nd-trimester ultrasound & nutrition kit',
    nextHelpTa: '2-ம் பருவ ஸ்கேன் & ஊட்டச்சத்துப் பெட்டகம் நினைவூட்டல்',
    hasAppAccess: true, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் ரேவதி. உங்கள் அடுத்த மருத்துவப் பரிசோதனை தேதி 12-ம் தேதி.',
  },
  {
    id: 'FAM-202', panchayatId: 'gp_thiruvaiyaru', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 3 (Agraharam)', personNameEn: 'Mallika V.', personNameTa: 'மல்லிகா',
    ageGroup: '34 yrs • Livelihood', stageId: 'livelihood', riskLevel: 'amber',
    flaggedReasonEn: 'SHG group missed bank revolving fund renewal window',
    flaggedReasonTa: 'சுயஉதவிக்குழு சுழல் நிதி புதுப்பித்தல் விண்ணப்பம் நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-SHG', nameEn: 'SHG Revolving Fund & Low-Interest Loan', nameTa: 'சுயஉதவிக்குழு சுழல் நிதி & கடன்', department: 'TNSRLM', status: 'missing_crack', docsEn: 'Group Savings Passbook', docsTa: 'குழு வங்கிப் புத்தகம்' },
    ],
    nextHelpEn: 'Collect group resolution for Friday Mahalir Thittam camp',
    nextHelpTa: 'மகளிர் திட்ட முகாமிற்கு குழு தீர்மான நகல் சேகரித்தல்',
    hasAppAccess: false, consentGiven: false,
    voiceConfirmTa: 'வணக்கம் மல்லிகா. உங்கள் சுயஉதவிக்குழு நிதி விண்ணப்பம் பதிவு செய்யப்பட்டது.',
  },
  {
    id: 'FAM-203', panchayatId: 'gp_thiruvaiyaru', assignedWorkerId: 'asha_deepa', workerName: 'Deepa R. (ASHA)',
    ward: 'Ward 2 (Paddy Fields)', personNameEn: 'Nandhini & Priya', personNameTa: 'நந்தினி & பிரியா',
    ageGroup: '16 yrs • Class 11', stageId: 'teen_years', riskLevel: 'amber',
    flaggedReasonEn: 'Missed 5 school days during harvest; Pudhumai Penn link pending',
    flaggedReasonTa: 'அறுவடை காலத்தில் 5 நாள் விடுப்பு; உதவித்தொகை இணைப்பு நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-PUDHUMAI', nameEn: 'Pudhumai Penn / Scholarship Readiness', nameTa: 'புதுமைப் பெண் / கல்வி உதவித்தொகை', department: 'Higher / School Ed', status: 'missing_crack', docsEn: 'EMIS ID, Bank Account', docsTa: 'EMIS எண், வங்கிக் கணக்கு' },
    ],
    nextHelpEn: 'Verify EMIS ID and bank account seeding with school clerk',
    nextHelpTa: 'பள்ளியில் EMIS எண் & வங்கிக் கணக்கு இணைப்பைச் சரிபார்த்தல்',
    hasAppAccess: true, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் நந்தினி. மகள் பிரியாவின் கல்வி உதவித்தொகை இணைப்பு சரிபார்க்கப்படுகிறது.',
  },
  // Sankarapuram East (3)
  {
    id: 'FAM-301', panchayatId: 'gp_sankarapuram', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 2 (Kiln Hamlet)', personNameEn: 'Valli & Keerthana', personNameTa: 'வள்ளி & கீர்த்தனா',
    ageGroup: '14 yrs • Class 8->9', stageId: 'teen_years', riskLevel: 'red',
    flaggedReasonEn: 'Class 8 pass-out girl not enrolled in Class 9; seasonal migration alert',
    flaggedReasonTa: '8-ம் வகுப்பு முடித்த மாணவி 9-ம் வகுப்பில் சேரவில்லை; இடப்பெயர்வு அபாயம்',
    eligibleSchemes: [
      { id: 'SCH-HOSTEL', nameEn: 'KGBV / Govt Girls Hostel + Free Admission', nameTa: 'அரசு மாணவியர் விடுதி + இலவச 9-ம் வகுப்பு சேர்க்கை', department: 'School Education', status: 'missing_crack', docsEn: 'Class 8 TC, Aadhaar', docsTa: '8-ம் வகுப்பு மாற்றுச் சான்றிதழ், ஆதார்' },
      { id: 'SCH-MGNREGS', nameEn: 'Local MGNREGS Job Card (reduce migration)', nameTa: 'உள்ளூர் 100 நாள் வேலை அட்டை', department: 'Rural Dev', status: 'missing_crack', docsEn: 'Ration Card', docsTa: 'குடும்ப அட்டை' },
    ],
    nextHelpEn: 'Joint visit with Headmaster & Ward Member for Class 9 hostel seat',
    nextHelpTa: 'தலைமை ஆசிரியருடன் சென்று 9-ம் வகுப்பு விடுதி சேர்க்கை செய்தல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் வள்ளி. கீர்த்தனாவின் 9-ம் வகுப்பு சேர்க்கை மற்றும் விடுதி உதவி பதிவு செய்யப்பட்டுள்ளது.',
  },
  {
    id: 'FAM-302', panchayatId: 'gp_sankarapuram', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 4 (West Street)', personNameEn: 'Parvathi & Baby Iniya', personNameTa: 'பார்வதி & குழந்தை இனியா',
    ageGroup: '18 mo • Early Childhood', stageId: 'early_childhood', riskLevel: 'amber',
    flaggedReasonEn: 'Missed 18-month booster dose due to parents seasonal work',
    flaggedReasonTa: 'வேலை காரணமாக 18-மாத தடுப்பூசி தவறியுள்ளது',
    eligibleSchemes: [
      { id: 'SCH-IMM', nameEn: 'VHND Catch-Up Immunization + Growth Check', nameTa: 'கிராம சுகாதார நாள் தடுப்பூசி & வளர்ச்சி பரிசோதனை', department: 'Health / ICDS', status: 'missing_crack', docsEn: 'MCP Immunization Card', docsTa: 'தடுப்பூசி அட்டை' },
    ],
    nextHelpEn: 'Book Wednesday Anganwadi VHND booster slot',
    nextHelpTa: 'புதன்கிழமை அங்கன்வாடி தடுப்பூசி நேரத்தைப் பதிவு செய்தல்',
    hasAppAccess: false, consentGiven: false,
    voiceConfirmTa: 'வணக்கம் பார்வதி. புதன்கிழமை காலை அங்கன்வாடியில் குழந்தை இனியாவுக்கு தடுப்பூசி போடப்படும்.',
  },
  {
    id: 'FAM-303', panchayatId: 'gp_sankarapuram', assignedWorkerId: 'asha_deepa', workerName: 'Deepa R. (ASHA)',
    ward: 'Ward 1 (East Hamlet)', personNameEn: 'Poongodi R.', personNameTa: 'பூங்கொடி',
    ageGroup: '67 yrs • Elderly', stageId: 'livelihood', riskLevel: 'red',
    flaggedReasonEn: 'Elderly woman living alone; no OAP pension or ration link',
    flaggedReasonTa: 'தனியாக வசிக்கும் மூதாட்டி; முதியோர் ஓய்வூதியம் இல்லை',
    eligibleSchemes: [
      { id: 'SCH-OAP', nameEn: 'Indira Gandhi Old-Age Pension (Rs. 1,200)', nameTa: 'முதியோர் மாதாந்திர ஓய்வூதியம் (ரூ. 1,200)', department: 'Revenue', status: 'missing_crack', docsEn: 'Aadhaar, Age Proof, Bank Passbook', docsTa: 'ஆதார், வயதுச் சான்று, வங்கிப் புத்தகம்' },
    ],
    nextHelpEn: 'Submit doorstep OAP form with VAO & Panchayat Secretary',
    nextHelpTa: 'கிராம நிர்வாக அலுவலர் மூலம் முதியோர் ஓய்வூதிய விண்ணப்பம் சமர்ப்பித்தல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் பூங்கொடி அம்மா. உங்கள் முதியோர் ஓய்வூதிய விண்ணப்பம் ஊராட்சியில் பதிவு செய்யப்பட்டுள்ளது.',
  },
  // Cheyyar West (2)
  {
    id: 'FAM-401', panchayatId: 'gp_cheyyar_west', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 1 (Weaver St)', personNameEn: 'Sumathi K.', personNameTa: 'சுமதி',
    ageGroup: '26 yrs • Motherhood', stageId: 'motherhood', riskLevel: 'amber',
    flaggedReasonEn: '2nd maternity benefit installment stuck on Aadhaar bank mapping',
    flaggedReasonTa: 'மகப்பேறு 2-ம் தவணை வங்கி-ஆதார் இணைப்பால் நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-MRMBS', nameEn: 'Maternity Benefit 2nd Installment', nameTa: 'மகப்பேறு நிதியுதவி 2-ம் தவணை', department: 'Health (PHC)', status: 'missing_crack', docsEn: 'Bank NPCI Aadhaar Seeding Slip', docsTa: 'வங்கி ஆதார் இணைப்பு படிவம்' },
    ],
    nextHelpEn: 'Guide to Post Office / Indian Bank desk for NPCI Aadhaar link',
    nextHelpTa: 'வங்கியில் NPCI ஆதார் இணைப்பு செய்ய உதவுதல்',
    hasAppAccess: true, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் சுமதி. உங்கள் மகப்பேறு 2-ம் தவணை வங்கி இணைப்பு சரிபார்க்கப்படுகிறது.',
  },
  {
    id: 'FAM-402', panchayatId: 'gp_cheyyar_west', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 3 (School Road)', personNameEn: 'Tamilselvi & Aarthi', personNameTa: 'தமிழ்ச்செல்வி & ஆர்த்தி',
    ageGroup: '9 yrs • Primary', stageId: 'primary_school', riskLevel: 'amber',
    flaggedReasonEn: 'Primary attendance dipped to 74%; school girls toilet tap broken',
    flaggedReasonTa: 'ஆரம்பப் பள்ளி வருகை 74% ஆகக் குறைவு; கழிப்பறை குழாய் பழுது',
    eligibleSchemes: [
      { id: 'SCH-CMBF', nameEn: 'CM Breakfast Scheme + School Hygiene', nameTa: 'முதல்வரின் காலை உணவுத் திட்டம் & சுகாதாரம்', department: 'School Ed / GP', status: 'applied', docsEn: 'School Enrollment', docsTa: 'பள்ளிச் சேர்க்கை' },
    ],
    nextHelpEn: 'Request GP plumbing repair & confirm morning breakfast attendance',
    nextHelpTa: 'ஊராட்சி மூலம் பள்ளி கழிப்பறை குழாய் பழுதுபார்த்தல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் தமிழ்ச்செல்வி. பள்ளியில் காலை உணவு & கழிப்பறை வசதி உடனே சரிசெய்யப்படும்.',
  },
  // Pattukkottai North (2)
  {
    id: 'FAM-501', panchayatId: 'gp_pattukkottai', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 2 (Coconut Grove)', personNameEn: 'Kalaivani P.', personNameTa: 'கலைவாணி',
    ageGroup: '31 yrs • SHG', stageId: 'livelihood', riskLevel: 'green',
    flaggedReasonEn: 'SHG enterprise loan active; mentoring 3 new ward members',
    flaggedReasonTa: 'சுயஉதவிக்குழு தொழில் கடன் செயல்பாட்டில் உள்ளது',
    eligibleSchemes: [
      { id: 'SCH-SHG', nameEn: 'TNSRLM Micro-Enterprise Subsidy', nameTa: 'மகளிர் திட்டம் சிறுதொழில் மானியம்', department: 'TNSRLM', status: 'applied', docsEn: 'SHG Loan Ledger', docsTa: 'கடன் பதிவேடு' },
    ],
    nextHelpEn: 'Invite to mentor excluded women at next Mahila Sabha',
    nextHelpTa: 'அடுத்த மகளிர் சபையில் புதிய பெண்களை இணைக்க அழைத்தல்',
    hasAppAccess: true, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் கலைவாணி. அடுத்த மகளிர் சபை கூட்டத்தில் பங்கேற்க அழைக்கிறோம்.',
  },
  {
    id: 'FAM-502', panchayatId: 'gp_pattukkottai', assignedWorkerId: 'aww_selvi', workerName: 'Selvi K. (Anganwadi)',
    ward: 'Ward 4 (Canal Side)', personNameEn: 'Rani & Baby Oviya', personNameTa: 'ராணி & குழந்தை ஓவியா',
    ageGroup: '4 yrs • Preschool', stageId: 'early_childhood', riskLevel: 'amber',
    flaggedReasonEn: 'Low Anganwadi preschool attendance (9/22 days last month)',
    flaggedReasonTa: 'கடந்த மாதம் அங்கன்வாடி வருகை குறைவு (9/22 நாட்கள்)',
    eligibleSchemes: [
      { id: 'SCH-ICDS', nameEn: 'ICDS Hot Cooked Meal + Preschool Kit', nameTa: 'அங்கன்வாடி சத்துணவு & முன்பருவக் கல்வி', department: 'ICDS', status: 'applied', docsEn: 'Birth Certificate', docsTa: 'பிறப்புச் சான்றிதழ்' },
    ],
    nextHelpEn: 'Morning home pickup check with Anganwadi helper',
    nextHelpTa: 'அங்கன்வாடி உதவியாளர் மூலம் காலை வீட்டுச் சந்திப்பு',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் ராணி. குழந்தை ஓவியாவை தினமும் அங்கன்வாடிக்கு அனுப்புங்கள்.',
  },
  // Gingee Hills (3)
  {
    id: 'FAM-601', panchayatId: 'gp_gingee_hills', assignedWorkerId: 'asha_deepa', workerName: 'Deepa R. (ASHA)',
    ward: 'Hill Hamlet 1 (Kottai)', personNameEn: 'Chitra & Sandhya', personNameTa: 'சித்ரா & சந்தியா',
    ageGroup: '15 yrs • Class 9', stageId: 'teen_years', riskLevel: 'red',
    flaggedReasonEn: '5.5 km walk to high school; Hb 8.8 g/dL; dropout & early marriage watch',
    flaggedReasonTa: 'பள்ளி 5.5 கி.மீ தூரம்; Hb 8.8; இடைநிற்றல் & இளவயது திருமண அபாயம்',
    eligibleSchemes: [
      { id: 'SCH-BIKE', nameEn: 'Free Bicycle + Bus Pass + Iron Therapy', nameTa: 'இலவச மிதிவண்டி + பேருந்து அட்டை + இரும்புச்சத்து', department: 'School Ed / Health', status: 'missing_crack', docsEn: 'School Bonafide, Aadhaar', docsTa: 'பள்ளிச் சான்றிதழ், ஆதார்' },
    ],
    nextHelpEn: 'Urgent Child Protection & school transport arrangement with GP',
    nextHelpTa: 'அவசர பள்ளிப் போக்குவரத்து & இரத்த சோகை சிகிச்சை ஏற்பாடு',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் சித்ரா. மகள் சந்தியாவிற்கு பள்ளிப் பேருந்து வசதி மற்றும் இரும்புச்சத்து சிகிச்சை ஏற்பாடு செய்யப்பட்டுள்ளது.',
  },
  {
    id: 'FAM-602', panchayatId: 'gp_gingee_hills', assignedWorkerId: 'asha_deepa', workerName: 'Deepa R. (ASHA)',
    ward: 'Hill Hamlet 2 (Mettupalayam)', personNameEn: 'Malarvizhi K.', personNameTa: 'மலர்விழி',
    ageGroup: '21 yrs • Motherhood', stageId: 'motherhood', riskLevel: 'red',
    flaggedReasonEn: '18 weeks pregnant in remote hamlet; 108 ambulance point unmapped',
    flaggedReasonTa: 'மலைக் குக்கிராமத்தில் 18 வார கர்ப்பிணி; 108 ஆம்புலன்ஸ் பதிவு நிலுவை',
    eligibleSchemes: [
      { id: 'SCH-108', nameEn: 'Birth Waiting Room + 108 Ambulance Map', nameTa: 'பிரசவ காத்திருப்பு அறை + 108 ஆம்புலன்ஸ் பதிவு', department: 'Health (PHC)', status: 'missing_crack', docsEn: 'PICME ID', docsTa: 'PICME எண்' },
    ],
    nextHelpEn: 'Map 108 pickup point & book PHC birth-waiting room slot',
    nextHelpTa: '108 ஆம்புலன்ஸ் இடம் & பிரசவ காத்திருப்பு அறை பதிவு செய்தல்',
    hasAppAccess: false, consentGiven: false,
    voiceConfirmTa: 'வணக்கம் மலர்விழி. உங்கள் கிராமத்திற்கு 108 ஆம்புலன்ஸ் வழித்தடம் பதிவு செய்யப்பட்டுள்ளது.',
  },
  {
    id: 'FAM-603', panchayatId: 'gp_gingee_hills', assignedWorkerId: 'asha_meena', workerName: 'Meena S. (ASHA)',
    ward: 'Ward 2 (Foothills)', personNameEn: 'Dhanalakshmi S.', personNameTa: 'தனலட்சுமி',
    ageGroup: '61 yrs • Elderly', stageId: 'livelihood', riskLevel: 'amber',
    flaggedReasonEn: 'OAP pension approved; unaware of bank passbook DBT credit',
    flaggedReasonTa: 'முதியோர் ஓய்வூதியம் ஒப்புதல் ஆனது; வங்கி வரவு தகவல் தெரியவில்லை',
    eligibleSchemes: [
      { id: 'SCH-OAP', nameEn: 'Old-Age Pension DBT Confirmation', nameTa: 'முதியோர் ஓய்வூதிய வங்கி வரவு உறுதி', department: 'Revenue', status: 'applied', docsEn: 'Bank Passbook', docsTa: 'வங்கிப் புத்தகம்' },
    ],
    nextHelpEn: 'Forward Tamil voice confirmation & help check passbook at BC point',
    nextHelpTa: 'தமிழ் குரல் தகவல் அனுப்பி வங்கி வரவைச் சரிபார்க்க உதவுதல்',
    hasAppAccess: false, consentGiven: true,
    voiceConfirmTa: 'வணக்கம் தனலட்சுமி அம்மா. உங்கள் முதியோர் ஓய்வூதியம் வங்கிக் கணக்கில் வந்துள்ளது.',
  },
];

export const EARLY_SIGNALS_BY_GP: Record<string, EarlySignalRow[]> = {
  gp_kaveripakkam: [
    { id: 'sig-att', signalEn: 'Girls School Attendance (<75%)', signalTa: 'மாணவிகள் பள்ளி வருகை (<75%)', watched: 405, flagged: 34, alertRuleEn: '>=3 consecutive absences or <75% monthly', alertRuleTa: 'தொடர்ந்து 3 நாள் அல்லது <75% வருகை', leadTimeEn: '4–8 weeks before dropout', whoActsEn: 'School HM + ASHA', whoActsTa: 'தலைமை ஆசிரியர் + ASHA' },
    { id: 'sig-wt', signalEn: 'Child Weight Trend (0–6 yrs)', signalTa: 'குழந்தை எடை வளர்ச்சி (0–6 வயது)', watched: 245, flagged: 29, alertRuleEn: 'Flat/drop over 2 monthly weighings', alertRuleTa: '2 மாதம் தொடர்ந்து எடை குறைவு/மாற்றமின்மை', leadTimeEn: '6–10 weeks before SAM', whoActsEn: 'Anganwadi + PHC', whoActsTa: 'அங்கன்வாடி + PHC' },
    { id: 'sig-anc', signalEn: 'Antenatal Registration (ANC)', signalTa: 'கர்ப்பிணி முன்கூட்டிய பதிவு (ANC)', watched: 64, flagged: 16, alertRuleEn: 'Unregistered after 12 weeks / Hb < 10', alertRuleTa: '12 வாரம் தாண்டியும் பதிவு இல்லை / Hb < 10', leadTimeEn: '12–20 weeks before delivery', whoActsEn: 'VHN + ASHA', whoActsTa: 'VHN + ASHA' },
    { id: 'sig-pen', signalEn: 'Widow & Elderly Pension Apps', signalTa: 'விதவை & முதியோர் ஓய்வூதியம்', watched: 145, flagged: 49, alertRuleEn: 'Pending KYC / verification > 30 days', alertRuleTa: '30 நாட்களுக்கு மேல் KYC நிலுவை', leadTimeEn: '2–3 months income gap prevented', whoActsEn: 'GP e-Sevai + VAO', whoActsTa: 'ஊராட்சி இ-சேவை + VAO' },
  ],
};

export function getSignalsForPanchayat(gpId: string): EarlySignalRow[] {
  if (EARLY_SIGNALS_BY_GP[gpId]) return EARLY_SIGNALS_BY_GP[gpId];
  const mult = gpId === 'gp_sankarapuram' || gpId === 'gp_gingee_hills' ? 1.25 : 0.75;
  return EARLY_SIGNALS_BY_GP.gp_kaveripakkam.map((s) => ({
    ...s,
    watched: Math.round(s.watched * (mult === 1.25 ? 0.9 : 1.0)),
    flagged: Math.max(4, Math.round(s.flagged * mult)),
  }));
}

export const WOMENS_TRAFFIC_CARDS: WomensTrafficCard[] = [
  {
    id: 'w-pension', topicEn: 'Widow & Elderly Pension', topicTa: 'விதவை & முதியோர் ஓய்வூதியம்',
    band: 'amber', statusLabelEn: 'AMBER — Needs Attention', statusLabelTa: 'மஞ்சள் — கவனம் தேவை',
    plainCountEn: '6 of 10 eligible widows receive monthly pension; 4 are stuck in bank KYC.',
    plainCountTa: 'தகுதியான 10 விதவைகளில் 6 பேருக்கு ஓய்வூதியம் வருகிறது; 4 பேருக்கு வங்கி KYC நிலுவையில் உள்ளது.',
    nextStepEn: 'Bring Aadhaar & bank passbook to Panchayat e-Sevai desk this Friday.',
    nextStepTa: 'இந்த வெள்ளிக்கிழமை ஆதார் மற்றும் வங்கிப் புத்தகத்துடன் ஊராட்சி இ-சேவை மையத்திற்கு வாருங்கள்.',
    listenTextTa: 'விதவை மற்றும் முதியோர் ஓய்வூதியம். தகுதியான பத்தில் ஆறு பேருக்கு ஓய்வூதியம் கிடைக்கிறது. நான்கு பேருக்கு வங்கி KYC நிலுவையில் உள்ளது. வெள்ளிக்கிழமை ஊராட்சி இ-சேவை மையத்திற்கு வாருங்கள்.',
  },
  {
    id: 'w-maternal', topicEn: 'Care for Pregnant Women', topicTa: 'கர்ப்பிணிப் பெண்கள் பராமரிப்பு',
    band: 'red', statusLabelEn: 'RED — Urgent Support', statusLabelTa: 'சிவப்பு — உடனடி உதவி தேவை',
    plainCountEn: '7 of 10 pregnant mothers registered early; 3 need urgent PICME & anaemia care.',
    plainCountTa: '10 கர்ப்பிணிகளில் 7 பேர் பதிவு செய்துள்ளனர்; 3 பேருக்கு உடனடி PICME பதிவு & இரத்த சோகை சிகிச்சை தேவை.',
    nextStepEn: 'Meet your ASHA or Village Health Nurse within 48 hours for free checkup & aid.',
    nextStepTa: '48 மணி நேரத்தில் உங்கள் ASHA அல்லது கிராம சுகாதார செவிலியரைச் சந்தித்து இலவசப் பரிசோதனை செய்யுங்கள்.',
    listenTextTa: 'கர்ப்பிணிப் பெண்கள் பராமரிப்பு. அவசர கவனம். மூன்று கர்ப்பிணிகளுக்கு PICME பதிவு மற்றும் இரத்த சோகை சிகிச்சை தேவை. உங்கள் ASHA பணியாளரை உடனே அணுகுங்கள்.',
  },
  {
    id: 'w-school', topicEn: 'Girls in School (Class 8–10)', topicTa: 'பள்ளியில் மாணவிகள் (வகுப்பு 8–10)',
    band: 'red', statusLabelEn: 'RED — Dropout Watch', statusLabelTa: 'சிவப்பு — இடைநிற்றல் கவனம்',
    plainCountEn: '7 of 10 Class 8 girls moved into Class 9 smoothly; 3 need bus pass or hostel help.',
    plainCountTa: '8-ம் வகுப்பு முடித்த 10 மாணவிகளில் 7 பேர் 9-ம் வகுப்பில் சேர்ந்துள்ளனர்; 3 பேருக்கு பேருந்து அட்டை அல்லது விடுதி உதவி தேவை.',
    nextStepEn: 'Talk to the school Headmaster & Anganwadi worker for free bicycle / bus pass.',
    nextStepTa: 'இலவச மிதிவண்டி மற்றும் பேருந்து அட்டை பெற தலைமை ஆசிரியர் மற்றும் அங்கன்வாடி பணியாளரை அணுகுங்கள்.',
    listenTextTa: 'பள்ளியில் மாணவிகள். எட்டாம் வகுப்பு முடித்த மூவருக்கு ஒன்பதாம் வகுப்பு பேருந்து அட்டை அல்லது விடுதி உதவி தேவை. பள்ளித் தலைமை ஆசிரியரை அணுகுங்கள்.',
  },
  {
    id: 'w-shg', topicEn: "Women's Group Loans (SHG)", topicTa: 'மகளிர் சுயஉதவிக்குழு கடன்',
    band: 'amber', statusLabelEn: 'AMBER — Renewal Due', statusLabelTa: 'மஞ்சள் — புதுப்பித்தல் நிலுவை',
    plainCountEn: '7 of 10 eligible SHGs have active bank credit; 3 groups need resolution upload.',
    plainCountTa: '10 சுயஉதவிக்குழுக்களில் 7 குழுக்கள் வங்கிக் கடன் பெற்றுள்ளன; 3 குழுக்கள் தீர்மான நகல் கொடுக்க வேண்டும்.',
    nextStepEn: 'Submit your 6-month savings ledger at the Mahalir Thittam camp.',
    nextStepTa: 'ஆறு மாத சேமிப்புப் பதிவேட்டுடன் மகளிர் திட்ட முகாமில் விண்ணப்பிக்கவும்.',
    listenTextTa: 'மகளிர் சுயஉதவிக்குழு கடன். ஏழு குழுக்கள் கடன் பெற்றுள்ளன. மூன்று குழுக்கள் ஆறு மாத சேமிப்புப் பதிவேட்டுடன் மகளிர் திட்ட முகாமில் விண்ணப்பிக்கலாம்.',
  },
  {
    id: 'w-sabha', topicEn: 'Women in Gram Sabha', topicTa: 'கிராம சபையில் பெண்கள் பங்கேற்பு',
    band: 'green', statusLabelEn: 'GREEN — Growing Voice', statusLabelTa: 'பச்சை — சிறப்பான பங்கேற்பு',
    plainCountEn: '6 of 10 households attended last Mahila Sabha; 4 wards need voice reminders.',
    plainCountTa: 'கடந்த மகளிர் சபையில் 10-ல் 6 குடும்பங்கள் பங்கேற்றன; 4 வார்டுகளுக்கு குரல் அழைப்பு அனுப்பப்படும்.',
    nextStepEn: 'Join next Mahila Sabha on the 1st Saturday at 10 AM at Panchayat Bhavan.',
    nextStepTa: 'அடுத்த முதல் சனிக்கிழமை காலை 10 மணிக்கு ஊராட்சி மன்றத்தில் நடைபெறும் மகளிர் சபையில் கலந்து கொள்ளுங்கள்.',
    listenTextTa: 'கிராம சபையில் பெண்கள் பங்கேற்பு. சிறப்பான முன்னேற்றம். அடுத்த முதல் சனிக்கிழமை காலை பத்து மணிக்கு ஊராட்சி மன்ற மகளிர் சபையில் தவறாமல் கலந்து கொள்ளுங்கள்.',
  },
];

export const TAMIL_SAFE_QA_FALLBACK = [
  {
    id: 'q-pension',
    qEn: 'How do I get widow or old-age pension?',
    qTa: 'விதவை அல்லது முதியோர் ஓய்வூதியம் எப்படிப் பெறுவது?',
    aTa: 'உங்கள் ஆதார் அட்டை, வங்கிப் புத்தகம் மற்றும் சான்றிதழ்களுடன் ஊராட்சி இ-சேவை மையத்தில் விண்ணப்பிக்கலாம். விண்ணப்ப நிலை மற்றும் தகுதி விதிகளை உங்கள் ASHA அல்லது அங்கன்வாடி பணியாளரிடம் கேட்டு உறுதிப்படுத்திக் கொள்ளுங்கள்.',
  },
  {
    id: 'q-pregnancy',
    qEn: 'What should a pregnant woman do first?',
    qTa: 'கர்ப்பிணிப் பெண் முதலில் என்ன செய்ய வேண்டும்?',
    aTa: 'முதல் 12 வாரங்களுக்குள் கிராம சுகாதார செவிலியரிடம் PICME பதிவு செய்து, சத்து மாத்திரைகள் மற்றும் பரிசோதனைகளைத் தொடங்குங்கள். உதவித்தொகை மற்றும் மருத்துவ ஆலோசனைக்கு உங்கள் ASHA அல்லது அங்கன்வாடி பணியாளரைத் தொடர்பு கொள்ளுங்கள்.',
  },
  {
    id: 'q-school',
    qEn: 'My daughter finished Class 8 — how to prevent dropout?',
    qTa: 'மகள் 8-ம் வகுப்பு முடித்துவிட்டாள், 9-ம் வகுப்பு சேர்க்கை உதவி என்ன?',
    aTa: 'அரசு மேல்நிலைப் பள்ளிகளில் 9-ம் வகுப்பு சேர்க்கை இலவசம்; பேருந்து அட்டை, மிதிவண்டி மற்றும் விடுதி உதவிகள் உள்ளன. உடனே உங்கள் பள்ளி அல்லது அங்கன்வாடி / ASHA பணியாளரைச் சந்தித்து சேர்க்கைக்கு உதவுங்கள்.',
  },
  {
    id: 'q-child',
    qEn: 'My child is underweight at Anganwadi — what next?',
    qTa: 'குழந்தை எடை குறைவாக இருந்தால் என்ன செய்ய வேண்டும்?',
    aTa: 'வாரந்தோறும் அங்கன்வாடியில் எடை பரிசோதனை செய்து, வழங்கப்படும் சத்துமாவு மற்றும் சத்துணவைத் தவறாமல் கொடுங்கள். மேலதிக ஆலோசனைக்கு உங்கள் அங்கன்வாடி அல்லது ASHA பணியாளரைச் சந்தியுங்கள்.',
  },
  {
    id: 'q-shg',
    qEn: 'How can women join an SHG or get credit?',
    qTa: 'மகளிர் சுயஉதவிக்குழு கடன் பெறுவது எப்படி?',
    aTa: 'வார்டு மகளிர் சுயஉதவிக்குழுவில் சேர்ந்து சேமிப்புப் பதிவேட்டைப் பராமரித்தால் வங்கிக் கடன் இணைப்பு பெறலாம். அருகிலுள்ள மகளிர் திட்ட ஒருங்கிணைப்பாளர் அல்லது அங்கன்வாடி / ASHA பணியாளரிடம் வழிகாட்டுதல் பெறுங்கள்.',
  },
];

export const DEMO_NEARBY_SERVICES: Record<string, NearbyServiceItem[]> = {
  gp_kaveripakkam: [
    { id: 'srv-1', category: 'anganwadi', name: 'Kaveripakkam Main Anganwadi Center', address: 'Mel Street, Ward 1, Kaveripakkam', distanceKm: 0.4, phone: 'ICDS Helpline 181', source: 'demo_directory' },
    { id: 'srv-2', category: 'hospital', name: 'Kaveripakkam Upgraded PHC', address: 'Arcot Road, Kaveripakkam', distanceKm: 1.3, phone: '108 / 104', source: 'demo_directory' },
    { id: 'srv-3', category: 'osc', name: 'Sakhi One Stop Centre — Ranipet', address: 'District Collectorate Campus, Ranipet', distanceKm: 14.2, phone: '181', source: 'demo_directory' },
  ],
};

export function getDemoServicesForGp(gp: Panchayat): NearbyServiceItem[] {
  if (DEMO_NEARBY_SERVICES[gp.id]) return DEMO_NEARBY_SERVICES[gp.id];
  const shortName = gp.nameEn.replace(' Gram Panchayat', '');
  return [
    { id: `${gp.id}-aww`, category: 'anganwadi', name: `${shortName} Anganwadi Center`, address: `Ward 1 Main Road, ${shortName}`, distanceKm: 0.5, phone: 'ICDS / 181', source: 'demo_directory' },
    { id: `${gp.id}-phc`, category: 'hospital', name: `${shortName} Primary Health Centre`, address: `${gp.blockEn}, ${gp.districtEn}`, distanceKm: 2.1, phone: '108 / 104', source: 'demo_directory' },
    { id: `${gp.id}-osc`, category: 'osc', name: `Sakhi One Stop Centre — ${gp.districtEn.replace(' District', '')}`, address: `District Hospital Campus, ${gp.districtEn.replace(' District', '')}`, distanceKm: 11.8, phone: '181', source: 'demo_directory' },
  ];
}
