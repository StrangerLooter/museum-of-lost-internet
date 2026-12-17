-- Forward-only migration: Normalized Historical Media Catalog & RLS (M13)

CREATE TABLE IF NOT EXISTS media_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url TEXT NOT NULL,
  archive_url TEXT,
  institution_name TEXT NOT NULL,
  accessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_attributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_name TEXT NOT NULL,
  license_name TEXT NOT NULL,
  license_url TEXT,
  attribution_text TEXT NOT NULL,
  permission_status TEXT NOT NULL CHECK (permission_status IN ('VERIFIED_PUBLIC_DOMAIN', 'VERIFIED_OPEN_LICENSE', 'PENDING_RIGHTS_REVIEW', 'RESTRICTED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  original_filename TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'audio', 'document')),
  mime_type TEXT NOT NULL,
  asset_class TEXT NOT NULL CHECK (asset_class IN (
    'ORIGINAL_HISTORICAL_CAPTURE',
    'HISTORICAL_PHOTOGRAPH',
    'HISTORICAL_DOCUMENT',
    'MODERN_HARDWARE_PHOTO',
    'MODERN_RECONSTRUCTION',
    'AI_GENERATED_ILLUSTRATION',
    'EDITORIAL_GRAPHIC'
  )),
  width INTEGER CHECK (width IS NULL OR width > 0),
  height INTEGER CHECK (height IS NULL OR height > 0),
  file_size_bytes BIGINT NOT NULL CHECK (file_size_bytes > 0),
  sha256_checksum TEXT NOT NULL UNIQUE,
  storage_key TEXT NOT NULL,
  public_url TEXT,
  thumbnail_url TEXT,
  alt_text TEXT NOT NULL,
  caption TEXT NOT NULL,
  date_label TEXT NOT NULL,
  source_id UUID REFERENCES media_sources(id) ON DELETE SET NULL,
  attribution_id UUID REFERENCES media_attributions(id) ON DELETE SET NULL,
  verification_status TEXT NOT NULL DEFAULT 'PENDING_RIGHTS_REVIEW'
    CHECK (verification_status IN ('VERIFIED', 'PENDING_RIGHTS_REVIEW', 'REJECTED')),
  public_display BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_derivatives (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  variant TEXT NOT NULL CHECK (variant IN ('thumbnail', 'card', 'full', 'poster')),
  mime_type TEXT NOT NULL,
  width INTEGER NOT NULL CHECK (width > 0),
  height INTEGER NOT NULL CHECK (height > 0),
  storage_key TEXT NOT NULL,
  public_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (media_asset_id, variant, mime_type)
);

CREATE TABLE IF NOT EXISTS exhibit_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE CASCADE,
  exhibit_type TEXT NOT NULL CHECK (exhibit_type IN ('website', 'artifact', 'community', 'era', 'event', 'reconstruction')),
  exhibit_slug TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (media_asset_id, exhibit_type, exhibit_slug)
);

CREATE INDEX IF NOT EXISTS idx_exhibit_media_lookup ON exhibit_media (exhibit_type, exhibit_slug, sort_order);
CREATE INDEX IF NOT EXISTS idx_media_assets_public ON media_assets (public_display, verification_status);

ALTER TABLE media_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_attributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_derivatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE exhibit_media ENABLE ROW LEVEL SECURITY;

-- Public read-only access strictly for verified, public-display media
CREATE POLICY "Public reads verified media_assets"
  ON media_assets FOR SELECT
  USING (public_display = TRUE AND verification_status = 'VERIFIED');

CREATE POLICY "Public reads media_sources"
  ON media_sources FOR SELECT USING (true);

CREATE POLICY "Public reads media_attributions"
  ON media_attributions FOR SELECT USING (true);

CREATE POLICY "Public reads media_derivatives of verified assets"
  ON media_derivatives FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM media_assets a
      WHERE a.id = media_derivatives.media_asset_id
        AND a.public_display = TRUE
        AND a.verification_status = 'VERIFIED'
    )
  );

CREATE POLICY "Public reads exhibit_media of verified assets"
  ON exhibit_media FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM media_assets a
      WHERE a.id = exhibit_media.media_asset_id
        AND a.public_display = TRUE
        AND a.verification_status = 'VERIFIED'
    )
  );
