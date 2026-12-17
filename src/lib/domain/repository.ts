import {
  DIGITAL_ARTIFACTS,
  FORGOTTEN_COMMUNITIES,
  HISTORICAL_ERAS,
  HISTORICAL_EVENTS,
  LOST_WEBSITES,
} from "../data/seed";
import { ATLAS_NODES, MEMORY_TRAILS } from "../data/atlas";
import { SearchQueryInput } from "./schemas";
import {
  AtlasNode,
  DigitalArtifact,
  ForgottenCommunity,
  HistoricalEra,
  HistoricalEvent,
  LostWebsite,
  MemoryTrail,
} from "./types";

export interface UnifiedSearchResults {
  websites: LostWebsite[];
  artifacts: DigitalArtifact[];
  eras: HistoricalEra[];
  communities: ForgottenCommunity[];
  events: HistoricalEvent[];
  totalCount: number;
}

export interface CatalogRepository {
  getAllEras(): Promise<HistoricalEra[]>;
  getEraBySlug(slug: string): Promise<HistoricalEra | undefined>;
  getAllWebsites(): Promise<LostWebsite[]>;
  getWebsiteBySlug(slug: string): Promise<LostWebsite | undefined>;
  getWebsitesByEra(eraSlug: string): Promise<LostWebsite[]>;
  getAllArtifacts(): Promise<DigitalArtifact[]>;
  getArtifactBySlug(slug: string): Promise<DigitalArtifact | undefined>;
  getAllCommunities(): Promise<ForgottenCommunity[]>;
  getCommunityBySlug(slug: string): Promise<ForgottenCommunity | undefined>;
  getAllEvents(): Promise<HistoricalEvent[]>;
  searchMuseum(input: SearchQueryInput): Promise<UnifiedSearchResults>;
}

export interface SubmissionRepository {
  createSubmission(input: {
    title: string;
    url: string;
    type: string;
    eraSlug: string;
    sourceUrl: string;
    notes: string;
    contributorId: string | null;
  }): Promise<{ id: string; persisted: boolean }>;
}

export type MuseumRepository = CatalogRepository;

export const seedMuseumRepository: MuseumRepository = {
  getAllEras: async () => getAllEras(),
  getEraBySlug: async (slug) => getEraBySlug(slug),
  getAllWebsites: async () => getAllWebsites(),
  getWebsiteBySlug: async (slug) => getWebsiteBySlug(slug),
  getWebsitesByEra: async (eraSlug) => getWebsitesByEra(eraSlug),
  getAllArtifacts: async () => getAllArtifacts(),
  getArtifactBySlug: async (slug) => getArtifactBySlug(slug),
  getAllCommunities: async () => getAllCommunities(),
  getCommunityBySlug: async (slug) => getCommunityBySlug(slug),
  getAllEvents: async () => getAllEvents(),
  searchMuseum: async (input) => searchMuseum(input),
};

export function getAllEras(): HistoricalEra[] {
  return [...HISTORICAL_ERAS].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getEraBySlug(slug: string): HistoricalEra | undefined {
  return HISTORICAL_ERAS.find((e) => e.slug === slug);
}

export function getAllWebsites(): LostWebsite[] {
  return LOST_WEBSITES;
}

export function getWebsiteBySlug(slug: string): LostWebsite | undefined {
  return LOST_WEBSITES.find((w) => w.slug === slug);
}

export function getWebsitesByEra(eraSlug: string): LostWebsite[] {
  return LOST_WEBSITES.filter((w) => w.eraSlugs.includes(eraSlug));
}

export function getAllArtifacts(): DigitalArtifact[] {
  return DIGITAL_ARTIFACTS;
}

export function getArtifactBySlug(slug: string): DigitalArtifact | undefined {
  return DIGITAL_ARTIFACTS.find((a) => a.slug === slug);
}

export function getAllCommunities(): ForgottenCommunity[] {
  return FORGOTTEN_COMMUNITIES;
}

export function getCommunityBySlug(slug: string): ForgottenCommunity | undefined {
  return FORGOTTEN_COMMUNITIES.find((c) => c.slug === slug);
}

export function getAllEvents(): HistoricalEvent[] {
  return [...HISTORICAL_EVENTS].sort((a, b) => a.year - b.year);
}

export function getAtlasNodes(): AtlasNode[] {
  return [...ATLAS_NODES].sort((a, b) => a.year - b.year);
}

export function getMemoryTrails(): MemoryTrail[] {
  return MEMORY_TRAILS;
}

export function getMemoryTrailBySlug(slug: string): MemoryTrail | undefined {
  return MEMORY_TRAILS.find((t) => t.slug === slug);
}

export function getWebsiteCategories(): string[] {
  return Array.from(new Set(LOST_WEBSITES.map((w) => w.category))).sort();
}

export function filterWebsites(params: {
  q?: string;
  era?: string;
  category?: string;
  status?: string;
}): LostWebsite[] {
  const q = params.q?.trim().toLowerCase() ?? "";
  return LOST_WEBSITES.filter((site) => {
    if (params.era && !site.eraSlugs.includes(params.era)) return false;
    if (params.category && site.category !== params.category) return false;
    if (params.status && site.preservationStatus !== params.status) return false;
    if (!q) return true;

    const haystack = [
      site.name,
      site.originalUrl,
      site.category,
      site.summary,
      site.culturalSignificance,
      ...site.tags,
      ...site.technologies,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

export function searchMuseum(input: SearchQueryInput): UnifiedSearchResults {
  const q = input.q.trim().toLowerCase();
  const matches = (fields: (string | undefined)[]) => {
    if (!q) return true;
    return fields
      .filter(Boolean)
      .some((field) => field!.toLowerCase().includes(q));
  };

  const websites =
    input.type === "all" || input.type === "website"
      ? filterWebsites({
          q: input.q,
          era: input.era,
          category: input.category,
          status: input.status,
        })
      : [];

  const artifacts =
    input.type === "all" || input.type === "artifact"
      ? DIGITAL_ARTIFACTS.filter(
          (a) =>
            (!input.era || a.eraSlug === input.era) &&
            matches([a.title, a.description, a.historicalContext, a.websiteName])
        )
      : [];

  const eras =
    input.type === "all" || input.type === "era"
      ? HISTORICAL_ERAS.filter((e) =>
          matches([e.title, e.periodLabel, e.summary, ...e.hallmarkTechnologies])
        )
      : [];

  const communities =
    input.type === "all" || input.type === "community"
      ? FORGOTTEN_COMMUNITIES.filter(
          (c) =>
            (!input.era || c.eraSlug === input.era) &&
            matches([c.name, c.platformType, c.summary, ...c.ritualsAndLexicon])
        )
      : [];

  const events =
    input.type === "all" || input.type === "event"
      ? getAllEvents().filter(
          (ev) =>
            (!input.era || ev.eraSlug === input.era) &&
            matches([ev.title, ev.description, ...ev.technologies])
        )
      : [];

  return {
    websites,
    artifacts,
    eras,
    communities,
    events,
    totalCount:
      websites.length +
      artifacts.length +
      eras.length +
      communities.length +
      events.length,
  };
}
