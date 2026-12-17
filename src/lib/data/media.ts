import manifestData from "../../../museum-media-workbench/media-manifest.json";

export type MediaAssetClass =
  | "ORIGINAL_HISTORICAL_CAPTURE"
  | "HISTORICAL_PHOTOGRAPH"
  | "HISTORICAL_DOCUMENT"
  | "MODERN_HARDWARE_PHOTO"
  | "MODERN_RECONSTRUCTION"
  | "AI_GENERATED_ILLUSTRATION"
  | "EDITORIAL_GRAPHIC";

export type MediaExhibitType =
  | "website"
  | "artifact"
  | "community"
  | "era"
  | "event"
  | "reconstruction";

export interface VerifiedMediaAsset {
  id: string;
  originalFilename: string;
  commonsTitle: string;
  exhibitType: MediaExhibitType;
  exhibitSlug: string;
  assetClass: MediaAssetClass;
  dateLabel: string;
  mimeType: string;
  fileSizeBytes: number;
  width: number;
  height: number;
  sha256: string;
  license: string;
  attribution: string;
  sourceUrl: string;
  directSourceUrl: string;
  publicDisplay: boolean;
  verificationStatus: "VERIFIED" | "PENDING_RIGHTS_REVIEW" | "REJECTED";
  publicUrl: string | null;
  caption: string;
  alt: string;
}

const ALL_MEDIA = manifestData as VerifiedMediaAsset[];

export function getAllPublicMedia(): VerifiedMediaAsset[] {
  return ALL_MEDIA.filter(
    (m) => m.publicDisplay && m.verificationStatus === "VERIFIED" && Boolean(m.publicUrl)
  );
}

export function getMediaForExhibit(
  exhibitType: MediaExhibitType,
  exhibitSlug: string
): VerifiedMediaAsset[] {
  return getAllPublicMedia().filter(
    (m) => m.exhibitType === exhibitType && m.exhibitSlug === exhibitSlug
  );
}

export function getPrimaryMediaForExhibit(
  exhibitType: MediaExhibitType,
  exhibitSlug: string
): VerifiedMediaAsset | undefined {
  return getMediaForExhibit(exhibitType, exhibitSlug)[0];
}

export function getMediaWorkbenchSummary() {
  const verified = ALL_MEDIA.filter((m) => m.publicDisplay && m.verificationStatus === "VERIFIED");
  const pending = ALL_MEDIA.filter((m) => !m.publicDisplay || m.verificationStatus !== "VERIFIED");
  return {
    total: ALL_MEDIA.length,
    verifiedCount: verified.length,
    pendingReviewCount: pending.length,
  };
}
