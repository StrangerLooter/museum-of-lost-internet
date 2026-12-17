import type {
  EpistemicType,
  HistoricalEra,
  HistoricalEvent,
  PreservationStatus,
  SourceCitation,
  WebsiteCapture,
} from "@/lib/domain/types";

export type UniverseExhibitKind = "website" | "artifact" | "community";

export interface UniverseExhibit {
  id: string;
  slug: string;
  kind: UniverseExhibitKind;
  name: string;
  subtitle: string;
  eraSlug: string;
  eraLabel: string;
  year: number;
  dateLabel: string;
  originalUrl?: string;
  summary: string;
  culturalSignificance?: string;
  preservationStatus?: PreservationStatus;
  epistemicType: EpistemicType;
  href: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  thumbnailLicense?: string;
  captures: WebsiteCapture[];
  sources: SourceCitation[];
  relatedSlugs: string[];
  position: [number, number, number];
  isLandmark: boolean;
}

export interface UniverseEraNode {
  era: HistoricalEra;
  angle: number;
  radius: number;
  center: [number, number, number];
  color: string;
  exhibitCount: number;
}

export interface UniverseConnection {
  id: string;
  fromId: string;
  toId: string;
  fromPos: [number, number, number];
  toPos: [number, number, number];
  label: string;
}

export type UniverseMode = "universe" | "timeline" | "era";

export type DeviceQualityTier = "HIGH" | "MEDIUM" | "LOW" | "NO_WEBGL";

export interface UniverseEventItem extends HistoricalEvent {
  eraLabel: string;
}
