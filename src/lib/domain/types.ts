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
