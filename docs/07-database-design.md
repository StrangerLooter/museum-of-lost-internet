# 07 — Data Architecture & Database Design

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    HistoricalEra ||--o{ WebsiteEra : spans
    Website ||--o{ WebsiteEra : belongs_to
    Website ||--o{ WebsiteCapture : has_captures
    Website ||--o{ Artifact : exhibits
    Website ||--o{ Reconstruction : reconstructed_as
    Organization ||--o{ Website : operated
    Community ||--o{ Artifact : produced
    HistoricalEvent ||--o{ EventWebsite : involves
    Website ||--o{ EventWebsite : referenced_in
    HistoricalEvent ||--o{ EventTechnology : involves
    Technology ||--o{ EventTechnology : used_in
    Website ||--o{ WebsiteTechnology : built_with
    Technology ||--o{ WebsiteTechnology : powers

    Category ||--o{ EntityCategory : classifies
    Tag ||--o{ EntityTag : labels
    Source ||--o{ EntitySource : verifies
    Reconstruction ||--o{ ReconstructionSource : grounded_in

    User ||--o{ Contributor : profile
    Contributor ||--o{ Submission : submits
    Submission ||--o{ EditorialReview : reviewed_by
    User ||--o{ EditorialReview : moderates
```

---

## 2. Core Entities & Schema Design (PostgreSQL)

*Note: Per planning-only rules, this is a proposed SQL schema—not an executed migration.*

```sql
-- Core Provenance & Editorial Enums
CREATE TYPE editorial_status AS ENUM ('DRAFT', 'PENDING_REVIEW', 'VERIFIED', 'DISPUTED', 'ARCHIVED');
CREATE TYPE preservation_status AS ENUM ('ARCHIVED_INTERACTIVE', 'PARTIALLY_ARCHIVED', 'SCREENSHOT_ONLY', 'LOST');
CREATE TYPE epistemic_type AS ENUM ('VERIFIED_FACT', 'HISTORICAL_INTERPRETATION', 'COMMUNITY_SUBMITTED', 'AI_GENERATED_SUMMARY', 'AI_RECONSTRUCTION', 'DISPUTED');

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
  capture_timestamp CHAR(14) NOT NULL, -- Wayback YYYYMMDDhhmmss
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
  platform_type TEXT NOT NULL, -- BBS, IRC, Usenet, Forum, Subculture
  active_from_year SMALLINT,
  active_to_year SMALLINT,
  cultural_context TEXT NOT NULL,
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT'
);

CREATE TABLE artifacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  artifact_type TEXT NOT NULL, -- screenshot, badge_88x31, gif, ad, meme, ui_chrome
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
  category TEXT NOT NULL, -- Protocol, Markup, Plugin, Browser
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
  source_type TEXT NOT NULL, -- wayback_capture, academic, news, oral_history, primary_doc
  archived_mirror_url TEXT,
  accessed_at DATE NOT NULL
);

CREATE TABLE reconstructions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  website_id UUID NOT NULL REFERENCES websites(id) ON DELETE CASCADE,
  version INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  methodology_notes TEXT NOT NULL,
  speculative_elements TEXT NOT NULL,
  sandbox_bundle_key TEXT NOT NULL,
  ai_model_used TEXT,
  editorial_status editorial_status NOT NULL DEFAULT 'DRAFT',
  approved_by UUID,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(website_id, version)
);

-- Junction Tables (Many-to-Many)
CREATE TABLE website_eras (website_id UUID REFERENCES websites(id) ON DELETE CASCADE, era_id UUID REFERENCES historical_eras(id) ON DELETE CASCADE, PRIMARY KEY (website_id, era_id));
CREATE TABLE website_technologies (website_id UUID REFERENCES websites(id) ON DELETE CASCADE, technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE, PRIMARY KEY (website_id, technology_id));
CREATE TABLE event_websites (event_id UUID REFERENCES historical_events(id) ON DELETE CASCADE, website_id UUID REFERENCES websites(id) ON DELETE CASCADE, PRIMARY KEY (event_id, website_id));
CREATE TABLE event_technologies (event_id UUID REFERENCES historical_events(id) ON DELETE CASCADE, technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE, PRIMARY KEY (event_id, technology_id));
CREATE TABLE entity_categories (entity_type TEXT NOT NULL, entity_id UUID NOT NULL, category_id UUID REFERENCES categories(id) ON DELETE CASCADE, PRIMARY KEY (entity_type, entity_id, category_id));
CREATE TABLE entity_tags (entity_type TEXT NOT NULL, entity_id UUID NOT NULL, tag_id UUID REFERENCES tags(id) ON DELETE CASCADE, PRIMARY KEY (entity_type, entity_id, tag_id));
CREATE TABLE entity_sources (entity_type TEXT NOT NULL, entity_id UUID NOT NULL, source_id UUID REFERENCES sources(id) ON DELETE CASCADE, claim_excerpt TEXT, PRIMARY KEY (entity_type, entity_id, source_id));
CREATE TABLE reconstruction_sources (reconstruction_id UUID REFERENCES reconstructions(id) ON DELETE CASCADE, source_id UUID REFERENCES sources(id) ON DELETE CASCADE, PRIMARY KEY (reconstruction_id, source_id));

-- Users, Contributors & Moderation
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('VISITOR','CONTRIBUTOR','EDITOR','ADMIN')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE contributors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  bio TEXT,
  accepted_contributions INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contributor_id UUID NOT NULL REFERENCES contributors(id),
  target_entity_type TEXT NOT NULL,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('NEW_ENTRY','CORRECTION','ARTIFACT','TAKEDOWN_REQUEST')),
  payload JSONB NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('PENDING_REVIEW','NEEDS_INFO','APPROVED','REJECTED')) DEFAULT 'PENDING_REVIEW',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE editorial_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES users(id),
  decision TEXT NOT NULL CHECK (decision IN ('APPROVED','REJECTED','CHANGES_REQUESTED')),
  notes TEXT NOT NULL,
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 3. Sample Record (GeoCities)

```json
{
  "slug": "geocities",
  "name": "GeoCities",
  "original_url": "http://www.geocities.com",
  "launch_date": "1994-11-01",
  "launch_date_precision": "MONTH",
  "shutdown_date": "2009-10-26",
  "shutdown_date_precision": "DAY",
  "preservation_status": "PARTIALLY_ARCHIVED",
  "editorial_status": "VERIFIED",
  "eras": ["1990-1995-early-web", "1996-2000-commercial-boom"]
}
```

---

## 4. Validation, Migration & Versioning Strategy

- **Validation**: Strict **Zod** schemas at all API/Server Action boundaries + PostgreSQL `CHECK` constraints + mandatory `entity_sources` check before an editor can transition `editorial_status` to `VERIFIED`.
- **Migrations**: Versioned SQL migrations managed via **Supabase CLI / Drizzle Kit** in CI, tested against a staging branch before production apply.
- **Data Versioning**: `reconstructions` are immutably versioned (`version` integer). Historical entries (`websites`, `artifacts`) record `updated_at` and an `audit_log` table (Phase 2) for editorial diffing.
