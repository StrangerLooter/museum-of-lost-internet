-- Forward-only security & least-privilege RLS hardening migration
-- Addresses gaps in 001_initial_schema.sql and 002_complete_schema_and_rls.sql

-- 1. Enable RLS on all remaining public-facing and internal tables
ALTER TABLE historical_eras ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_captures ENABLE ROW LEVEL SECURITY;
ALTER TABLE communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE historical_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_eras ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_websites ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE entity_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE reconstruction_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE contributors ENABLE ROW LEVEL SECURITY;

-- 2. Public read-only access for verified historical catalog and taxonomy tables
CREATE POLICY "Public reads historical_eras"
  ON historical_eras FOR SELECT USING (true);

CREATE POLICY "Public reads organizations"
  ON organizations FOR SELECT USING (true);

CREATE POLICY "Public reads technologies"
  ON technologies FOR SELECT USING (true);

CREATE POLICY "Public reads categories"
  ON categories FOR SELECT USING (true);

CREATE POLICY "Public reads tags"
  ON tags FOR SELECT USING (true);

CREATE POLICY "Public reads sources"
  ON sources FOR SELECT USING (true);

CREATE POLICY "Public reads verified communities"
  ON communities FOR SELECT USING (editorial_status = 'VERIFIED');

CREATE POLICY "Public reads verified historical_events"
  ON historical_events FOR SELECT USING (editorial_status = 'VERIFIED');

CREATE POLICY "Public reads captures of verified websites"
  ON website_captures FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM websites w
      WHERE w.id = website_captures.website_id
        AND w.editorial_status = 'VERIFIED'
    )
  );

CREATE POLICY "Public reads taxonomy join tables"
  ON website_eras FOR SELECT USING (true);
CREATE POLICY "Public reads website_technologies"
  ON website_technologies FOR SELECT USING (true);
CREATE POLICY "Public reads entity_sources"
  ON entity_sources FOR SELECT USING (true);
CREATE POLICY "Public reads event_websites"
  ON event_websites FOR SELECT USING (true);
CREATE POLICY "Public reads event_technologies"
  ON event_technologies FOR SELECT USING (true);
CREATE POLICY "Public reads entity_categories"
  ON entity_categories FOR SELECT USING (true);
CREATE POLICY "Public reads entity_tags"
  ON entity_tags FOR SELECT USING (true);
CREATE POLICY "Public reads reconstruction_sources"
  ON reconstruction_sources FOR SELECT USING (true);

-- 3. Restrict users & contributors (prevent public email harvesting or role escalation)
CREATE POLICY "Users read own profile"
  ON users FOR SELECT TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Contributors read own profile"
  ON contributors FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

REVOKE UPDATE ON contributors FROM authenticated;
GRANT UPDATE (display_name, bio) ON contributors TO authenticated;

CREATE POLICY "Contributors update own bio and display_name"
  ON contributors FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4. Tighten submissions policy (replace overly broad policy from 002)
DROP POLICY IF EXISTS "Authenticated users insert pending submissions" ON submissions;

CREATE POLICY "Authenticated contributors insert own pending submissions"
  ON submissions FOR INSERT TO authenticated
  WITH CHECK (
    status = 'PENDING_REVIEW'
    AND (
      contributor_id IS NULL
      OR EXISTS (
        SELECT 1 FROM contributors c
        WHERE c.id = submissions.contributor_id
          AND c.user_id = auth.uid()
      )
    )
  );

CREATE POLICY "Contributors read own submissions"
  ON submissions FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM contributors c
      WHERE c.id = submissions.contributor_id
        AND c.user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid()
        AND u.role IN ('EDITOR', 'ADMIN')
    )
  );

-- 5. Editorial reviews restricted to EDITOR and ADMIN roles
CREATE POLICY "Editors and admins read editorial_reviews"
  ON editorial_reviews FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid()
        AND u.role IN ('EDITOR', 'ADMIN')
    )
  );

CREATE POLICY "Editors and admins insert editorial_reviews"
  ON editorial_reviews FOR INSERT TO authenticated
  WITH CHECK (
    reviewer_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM users u
      WHERE u.id = auth.uid()
        AND u.role IN ('EDITOR', 'ADMIN')
    )
  );
