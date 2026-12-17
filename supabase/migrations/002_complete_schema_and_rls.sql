-- Complete Museum of Lost Internet Schema, FTS Trigger & RLS Policies
-- Completes docs/07-database-design.md

CREATE TABLE IF NOT EXISTS reconstructions (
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

CREATE TABLE IF NOT EXISTS event_websites (
  event_id UUID REFERENCES historical_events(id) ON DELETE CASCADE,
  website_id UUID REFERENCES websites(id) ON DELETE CASCADE,
  PRIMARY KEY (event_id, website_id)
);

CREATE TABLE IF NOT EXISTS event_technologies (
  event_id UUID REFERENCES historical_events(id) ON DELETE CASCADE,
  technology_id UUID REFERENCES technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (event_id, technology_id)
);

CREATE TABLE IF NOT EXISTS entity_categories (
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (entity_type, entity_id, category_id)
);

CREATE TABLE IF NOT EXISTS entity_tags (
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (entity_type, entity_id, tag_id)
);

CREATE TABLE IF NOT EXISTS reconstruction_sources (
  reconstruction_id UUID REFERENCES reconstructions(id) ON DELETE CASCADE,
  source_id UUID REFERENCES sources(id) ON DELETE CASCADE,
  PRIMARY KEY (reconstruction_id, source_id)
);

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('VISITOR','CONTRIBUTOR','EDITOR','ADMIN')) DEFAULT 'VISITOR',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contributors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  bio TEXT,
  accepted_contributions INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contributor_id UUID REFERENCES contributors(id) ON DELETE SET NULL,
  target_entity_type TEXT NOT NULL,
  submission_type TEXT NOT NULL CHECK (submission_type IN ('NEW_ENTRY','CORRECTION','ARTIFACT','TAKEDOWN_REQUEST')),
  payload JSONB NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('PENDING_REVIEW','NEEDS_INFO','APPROVED','REJECTED')) DEFAULT 'PENDING_REVIEW',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS editorial_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES users(id),
  decision TEXT NOT NULL CHECK (decision IN ('APPROVED','REJECTED','CHANGES_REQUESTED')),
  notes TEXT NOT NULL,
  reviewed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Keep websites.search_vector synchronized automatically
CREATE OR REPLACE FUNCTION update_websites_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('english', coalesce(NEW.name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(NEW.summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(NEW.cultural_significance, '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_websites_search_vector ON websites;
CREATE TRIGGER trg_websites_search_vector
  BEFORE INSERT OR UPDATE ON websites
  FOR EACH ROW EXECUTE FUNCTION update_websites_search_vector();

-- Row-Level Security (RLS)
ALTER TABLE websites ENABLE ROW LEVEL SECURITY;
ALTER TABLE artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE reconstructions ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public reads verified websites"
  ON websites FOR SELECT USING (editorial_status = 'VERIFIED');

CREATE POLICY "Public reads verified artifacts"
  ON artifacts FOR SELECT USING (editorial_status = 'VERIFIED');

CREATE POLICY "Public reads verified reconstructions"
  ON reconstructions FOR SELECT USING (editorial_status = 'VERIFIED');

CREATE POLICY "Authenticated users insert pending submissions"
  ON submissions FOR INSERT WITH CHECK (status = 'PENDING_REVIEW');
