CREATE TABLE IF NOT EXISTS domains (
  id BIGSERIAL PRIMARY KEY,
  canonical_domain TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('none', 'suspect', 'review', 'confirmed', 'rejected')),
  score NUMERIC(12,4) NOT NULL DEFAULT 0,
  confidence_score NUMERIC(6,4) NOT NULL DEFAULT 0,
  reports_count_raw INTEGER NOT NULL DEFAULT 0,
  reports_count_weighted NUMERIC(12,4) NOT NULL DEFAULT 0,
  unique_reporters INTEGER NOT NULL DEFAULT 0,
  query_diversity INTEGER NOT NULL DEFAULT 0,
  evidence_count INTEGER NOT NULL DEFAULT 0,
  anomaly_penalty NUMERIC(12,4) NOT NULL DEFAULT 0,
  reasons JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
  id BIGSERIAL PRIMARY KEY,
  canonical_domain TEXT NOT NULL,
  url TEXT NOT NULL,
  query_text TEXT NOT NULL,
  source_engine TEXT NOT NULL,
  reason_code TEXT NOT NULL,
  free_text TEXT,
  evidence_title TEXT,
  evidence_snippet TEXT,
  reporter_hash TEXT NOT NULL,
  reporter_account_id TEXT,
  ip_hash TEXT NOT NULL,
  user_agent_hash TEXT NOT NULL,
  weight NUMERIC(10,4) NOT NULL,
  decision TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS domain_query_stats (
  id BIGSERIAL PRIMARY KEY,
  canonical_domain TEXT NOT NULL,
  query_hash TEXT NOT NULL,
  reports_count INTEGER NOT NULL DEFAULT 0,
  weighted_count NUMERIC(10,4) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (canonical_domain, query_hash)
);

CREATE TABLE IF NOT EXISTS appeals (
  id BIGSERIAL PRIMARY KEY,
  canonical_domain TEXT NOT NULL,
  contact TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
