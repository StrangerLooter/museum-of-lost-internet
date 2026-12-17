export type EditorialStatus =
  | "DRAFT"
  | "PENDING_REVIEW"
  | "VERIFIED"
  | "DISPUTED"
  | "ARCHIVED";

export type PreservationStatus =
  | "ARCHIVED_INTERACTIVE"
  | "PARTIALLY_ARCHIVED"
  | "SCREENSHOT_ONLY"
  | "LOST";

export type EpistemicType =
  | "VERIFIED_FACT"
  | "HISTORICAL_INTERPRETATION"
  | "COMMUNITY_SUBMITTED"
  | "AI_GENERATED_SUMMARY"
  | "AI_RECONSTRUCTION"
  | "DISPUTED";

export type ClaimConfidence =
  | "VERIFIED_FACT"
  | "STRONGLY_SUPPORTED"
  | "REPORTED_ACCOUNT"
  | "PERSONAL_MEMORY"
  | "SPECULATIVE_RECONSTRUCTION"
  | "UNKNOWN"
  | "DISPUTED";

export type HistoricalRelationshipType =
  | "CREATED_BY"
  | "OWNED_BY"
  | "ACQUIRED_BY"
  | "COMPETED_WITH"
  | "INFLUENCED_BY"
  | "PRECEDED_BY"
  | "SUCCEEDED_BY"
  | "USED_TECHNOLOGY"
  | "HOSTED_COMMUNITY"
  | "PARTICIPATED_IN_EVENT"
  | "PRESERVED_BY"
  | "SHUT_DOWN_AFTER";

export interface HistoricalClaim {
  id: string;
  exhibitSlug: string;
  claimText: string;
  confidence: ClaimConfidence;
  sourceTitle: string;
  sourceUrl: string;
  accessedAt: string;
  uncertaintyNote?: string;
}

export interface HistoricalRelationship {
  id: string;
  fromSlug: string;
  fromLabel: string;
  toSlug: string;
  toLabel: string;
  toHref?: string;
  relationshipType: HistoricalRelationshipType;
  evidenceSummary: string;
  sourceTitle: string;
  sourceUrl: string;
}

export type DatePrecision = "DAY" | "MONTH" | "YEAR" | "APPROX" | "UNKNOWN";

export interface SourceCitation {
  id: string;
  title: string;
  url?: string;
  authorOrPublisher: string;
  publishedDate?: string;
  sourceType: "wayback_capture" | "academic" | "news" | "oral_history" | "primary_doc";
  accessedAt: string;
}

export interface WebsiteCapture {
  id: string;
  captureTimestamp: string; // YYYYMMDDhhmmss
  displayDate: string;
  waybackUrl: string;
  httpStatus: number;
  mimeType: string;
  isPrimary: boolean;
}

export interface HistoricalEra {
  id: string;
  slug: string;
  title: string;
  periodLabel: string;
  startYear: number;
  endYear: number | null;
  summary: string;
  hallmarkTechnologies: string[];
  sortOrder: number;
}

export interface LostWebsite {
  id: string;
  slug: string;
  name: string;
  originalUrl: string;
  category: string;
  organizationName: string;
  launchDate: string;
  launchDatePrecision: DatePrecision;
  shutdownDate: string | null;
  shutdownDatePrecision: DatePrecision;
  eraSlugs: string[];
  technologies: string[];
  tags: string[];
  summary: string;
  culturalSignificance: string;
  notableFeatures: string[];
  visualLanguage: string;
  preservationStatus: PreservationStatus;
  editorialStatus: EditorialStatus;
  epistemicType: EpistemicType;
  lastVerifiedAt: string;
  captures: WebsiteCapture[];
  sources: SourceCitation[];
}

export interface DigitalArtifact {
  id: string;
  slug: string;
  title: string;
  artifactType:
    | "screenshot"
    | "badge_88x31"
    | "gif"
    | "advertisement"
    | "ui_chrome"
    | "community_post";
  websiteSlug?: string;
  websiteName?: string;
  eraSlug: string;
  createdYear: number;
  dimensions?: string;
  mimeType: string;
  description: string;
  historicalContext: string;
  attribution: string;
  epistemicType: EpistemicType;
  editorialStatus: EditorialStatus;
  sources: SourceCitation[];
}

export interface HistoricalEvent {
  id: string;
  slug: string;
  title: string;
  eventDate: string;
  year: number;
  eraSlug: string;
  description: string;
  relatedWebsiteSlugs: string[];
  technologies: string[];
}

export type GeographicPrecision =
  | "EXACT_SITE"
  | "CITY"
  | "REGION"
  | "COUNTRY"
  | "APPROXIMATE";

export interface GeographicOrigin {
  city: string;
  region?: string;
  countryCode: string;
  lat: number;
  lng: number;
  precision: GeographicPrecision;
  notes?: string;
}

export interface AuthorityIdentifiers {
  wikidataId?: string;
  archiveOrgId?: string;
  rfcNumber?: string;
}

export interface MemoryTrailStop {
  order: number;
  entityType: "website" | "artifact" | "community" | "event";
  slug: string;
  title: string;
  year: number;
  locationLabel: string;
  caption: string;
}

export interface MemoryTrail {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  theme: string;
  estimatedMinutes: number;
  stops: MemoryTrailStop[];
  epistemicType: EpistemicType;
  sources: SourceCitation[];
}

export interface AtlasNode {
  id: string;
  slug: string;
  title: string;
  kind: "infrastructure" | "website";
  year: number;
  endYear?: number | null;
  eraSlug: string;
  origin: GeographicOrigin;
  summary: string;
  routeHref: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface ForgottenCommunity {
  id: string;
  slug: string;
  name: string;
  platformType: string;
  activeFromYear: number;
  activeToYear: number | null;
  eraSlug: string;
  summary: string;
  culturalContext: string;
  ritualsAndLexicon: string[];
  sources: SourceCitation[];
}
