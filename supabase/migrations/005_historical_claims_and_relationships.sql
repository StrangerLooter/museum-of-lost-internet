-- Forward-only migration: Historical Claims, Knowledge Relationships & Editorial Verification (M14)

CREATE TABLE IF NOT EXISTS historical_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_code TEXT UNIQUE NOT NULL,
  exhibit_type TEXT NOT NULL CHECK (exhibit_type IN ('website', 'artifact', 'community', 'era', 'event')),
  exhibit_slug TEXT NOT NULL,
  claim_text TEXT NOT NULL,
  confidence TEXT NOT NULL CHECK (confidence IN (
    'VERIFIED_FACT',
    'STRONGLY_SUPPORTED',
    'REPORTED_ACCOUNT',
    'PERSONAL_MEMORY',
    'SPECULATIVE_RECONSTRUCTION',
    'UNKNOWN',
    'DISPUTED'
  )),
  uncertainty_note TEXT,
  editorial_status TEXT NOT NULL DEFAULT 'PENDING_REVIEW'
    CHECK (editorial_status IN ('DRAFT', 'PENDING_REVIEW', 'VERIFIED', 'DISPUTED', 'ARCHIVED')),
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS claim_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_id UUID NOT NULL REFERENCES historical_claims(id) ON DELETE CASCADE,
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  supports_or_disputes TEXT NOT NULL DEFAULT 'SUPPORTS' CHECK (supports_or_disputes IN ('SUPPORTS', 'DISPUTES')),
  UNIQUE (claim_id, source_id)
);

CREATE TABLE IF NOT EXISTS historical_relationships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  relationship_code TEXT UNIQUE NOT NULL,
  from_slug TEXT NOT NULL,
  to_slug TEXT NOT NULL,
  relationship_type TEXT NOT NULL CHECK (relationship_type IN (
    'CREATED_BY',
    'OWNED_BY',
    'ACQUIRED_BY',
    'COMPETED_WITH',
    'INFLUENCED_BY',
    'PRECEDED_BY',
    'SUCCEEDED_BY',
    'USED_TECHNOLOGY',
    'HOSTED_COMMUNITY',
    'PARTICIPATED_IN_EVENT',
    'PRESERVED_BY',
    'SHUT_DOWN_AFTER'
  )),
  evidence_summary TEXT NOT NULL,
  source_url TEXT NOT NULL,
  editorial_status TEXT NOT NULL DEFAULT 'PENDING_REVIEW'
    CHECK (editorial_status IN ('DRAFT', 'PENDING_REVIEW', 'VERIFIED', 'DISPUTED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Internal editorial audit log (never publicly readable)
CREATE TABLE IF NOT EXISTS editorial_claim_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_id UUID NOT NULL REFERENCES historical_claims(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  previous_confidence TEXT,
  updated_confidence TEXT NOT NULL,
  reason_for_change TEXT NOT NULL,
  internal_research_notes TEXT,
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_historical_claims_exhibit ON historical_claims (exhibit_slug, editorial_status);
CREATE INDEX IF NOT EXISTS idx_historical_relationships_slugs ON historical_relationships (from_slug, to_slug);

ALTER TABLE historical_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE claim_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_claim_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public reads verified historical_claims"
  ON historical_claims FOR SELECT
  USING (editorial_status = 'VERIFIED');

CREATE POLICY "Public reads claim_sources of verified claims"
  ON claim_sources FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM historical_claims c
      WHERE c.id = claim_sources.claim_id
        AND c.editorial_status = 'VERIFIED'
    )
  );

CREATE POLICY "Public reads verified historical_relationships"
  ON historical_relationships FOR SELECT
  USING (editorial_status = 'VERIFIED');
