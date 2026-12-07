-- Pengal Risk Chain — Supabase Postgres Schema & Row Level Security (DPDP-aligned)
-- Note: Synthetic demo data only; no real personal data.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. User profiles linked to Supabase Auth
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('panchayat', 'helper', 'viewer')),
  worker_id TEXT,
  panchayat_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Gram Panchayats / Villages
CREATE TABLE IF NOT EXISTS public.panchayats (
  id TEXT PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_ta TEXT NOT NULL,
  district_en TEXT NOT NULL,
  block_en TEXT NOT NULL,
  population_women INTEGER NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL
);

-- 3. 21 Women-Friendly Indicators per Panchayat & Year
CREATE TABLE IF NOT EXISTS public.panchayat_indicators (
  id BIGSERIAL PRIMARY KEY,
  panchayat_id TEXT NOT NULL REFERENCES public.panchayats(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  indicator_id TEXT NOT NULL,
  numerator INTEGER NOT NULL CHECK (numerator >= 0),
  denominator INTEGER NOT NULL CHECK (denominator > 0),
  CONSTRAINT chk_valid_ratio CHECK (numerator <= denominator),
  UNIQUE (panchayat_id, year, indicator_id)
);

-- 4. Families / Beneficiaries (strictly scoped to assigned_worker_id via RLS)
CREATE TABLE IF NOT EXISTS public.families (
  id TEXT PRIMARY KEY,
  panchayat_id TEXT NOT NULL REFERENCES public.panchayats(id) ON DELETE CASCADE,
  assigned_worker_id TEXT NOT NULL,
  worker_name TEXT NOT NULL,
  ward TEXT NOT NULL,
  person_name_en TEXT NOT NULL,
  person_name_ta TEXT NOT NULL,
  age_group TEXT NOT NULL,
  stage_id TEXT NOT NULL,
  risk_level TEXT NOT NULL CHECK (risk_level IN ('green', 'amber', 'red')),
  flagged_reason_en TEXT NOT NULL,
  flagged_reason_ta TEXT NOT NULL,
  eligible_schemes JSONB NOT NULL DEFAULT '[]'::jsonb,
  next_help_en TEXT NOT NULL,
  next_help_ta TEXT NOT NULL,
  has_app_access BOOLEAN NOT NULL DEFAULT FALSE,
  consent_given BOOLEAN NOT NULL DEFAULT FALSE,
  consent_updated_at TIMESTAMPTZ,
  message_forwarded_at TIMESTAMPTZ
);

-- 5. DPDP Audit Log (who viewed/acted on what)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actor_id UUID REFERENCES auth.users(id),
  actor_name TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT NOT NULL,
  panchayat_id TEXT NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.panchayats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.panchayat_indicators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.families ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Authenticated read panchayats"
  ON public.panchayats FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated read aggregate indicators"
  ON public.panchayat_indicators FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Only panchayat role writes indicators"
  ON public.panchayat_indicators FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'panchayat'
    )
  );

-- CRITICAL SAFETY RULE: Helper sees ONLY families assigned to her worker_id
CREATE POLICY "Helper reads only assigned families"
  ON public.families FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'helper'
        AND p.worker_id = families.assigned_worker_id
    )
  );

CREATE POLICY "Helper updates consent/forward on assigned families"
  ON public.families FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role = 'helper'
        AND p.worker_id = families.assigned_worker_id
    )
  );

CREATE POLICY "Authenticated insert audit logs"
  ON public.audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Panchayat role reads audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'panchayat'
    )
  );
