-- The Museum of Lost Internet — Initial PostgreSQL Schema
-- Matches docs/07-database-design.md

CREATE TYPE editorial_status AS ENUM (
  'DRAFT',
  'PENDING_REVIEW',
  'VERIFIED',
  'DISPUTED',
  'ARCHIVED'
);

CREATE TYPE preservation_status AS ENUM (
  'ARCHIVED_INTERACTIVE',
  'PARTIALLY_ARCHIVED',
  'SCREENSHOT_ONLY',
  'LOST'
);

CREATE TYPE epistemic_type AS ENUM (
  'VERIFIED_FACT',
  'HISTORICAL_INTERPRETATION',
  'COMMUNITY_SUBMITTED',
  'AI_GENERATED_SUMMARY',
  'AI_RECONSTRUCTION',
  'DISPUTED'
);

CREATE TABLE historical_eras (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  start_year SMALLINT NOT NULL,
  end_year SMALLINT,
  summary TEXT NOT NULL,
  sort_order SMALLINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  founded_year SMALLINT,
  dissolved_year SMALLINT,
  description TEXT
);

CREATE TABLE websites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  original_url TEXT NOT NULL,
  organization_id UUID REFERENCES organizations(id),
  launch_date DATE,
  launch_date_precision TEXT CHECK (launch_date_precision IN ('DAY','MONTH','YEAR','APPROX')),
  shutdown_date DATE,
  shutdown_date_precision TEXT CHECK (shutdown_date_precision IN ('DAY','MONTH','YEAR','APPROX','UNKNOWN')),
  summary TEXT NOT NULL,
  cultural_significance TEXT NOT NULL,
  preservation_status preservation_status NOT NULL,
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT',
  search_vector TSVECTOR,
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_websites_search ON websites USING GIN(search_vector);
CREATE INDEX idx_websites_status ON websites(editorial_status, preservation_status);

CREATE TABLE website_captures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  website_id UUID NOT NULL REFERENCES websites(id) ON DELETE CASCADE,
  capture_timestamp CHAR(14) NOT NULL,
  wayback_url TEXT NOT NULL,
  http_status SMALLINT,
  mime_type TEXT,
  screenshot_r2_key TEXT,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE communities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  platform_type TEXT NOT NULL,
  active_from_year SMALLINT,
  active_to_year SMALLINT,
  cultural_context TEXT NOT NULL,
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT'
);

CREATE TABLE artifacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  artifact_type TEXT NOT NULL,
  website_id UUID REFERENCES websites(id) ON DELETE SET NULL,
  community_id UUID REFERENCES communities(id) ON DELETE SET NULL,
  created_year SMALLINT,
  r2_asset_key TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  description TEXT NOT NULL,
  attribution TEXT,
  epistemic_type epistemic_type NOT NULL DEFAULT 'VERIFIED_FACT',
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE historical_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  event_date DATE NOT NULL,
  date_precision TEXT NOT NULL,
  description TEXT NOT NULL,
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT'
);

CREATE TABLE technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  introduced_year SMALLINT,
  deprecated_year SMALLINT,
  description TEXT
);

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  parent_id UUID REFERENCES categories(id)
);

CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL
);

CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT,
  author_or_publisher TEXT,
  published_date DATE,
  source_type TEXT NOT NULL,
  archived_mirror_url TEXT,
  accessed_at DATE NOT NULL
);

CREATE TABLE website_eras (
  website_id UUID REFERENCES websites(id) ON DELETE CASCADE,
  era_id UUID REFERENCES historical_eras(id) ON DELETE CASCADE,
  PRIMARY KEY (website_id, era_id)
);

CREATE TABLE website_technologies (
  website_id UUID REFERENCES websites(id) ON DELETE CASCADE,
  technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (website_id, technology_id)
);

CREATE TABLE entity_sources (
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  source_id UUID REFERENCES sources(id) ON DELETE CASCADE,
  claim_excerpt TEXT,
  PRIMARY KEY (entity_type, entity_id, source_id)
);
