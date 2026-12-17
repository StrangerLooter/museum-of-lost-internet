import {
  getAllArtifacts,
  getAllCommunities,
  getAllEras,
  getAllEvents,
  getAllWebsites,
} from "@/lib/domain/repository";
import { HISTORICAL_CLAIMS } from "@/lib/data/knowledge-graph";
import { getPrimaryMediaForExhibit } from "@/lib/data/media";
import { assertDatabaseReadyForMode } from "@/lib/env";
import type {
  AdvancedSearchParams,
  AdvancedSearchResponse,
  RankedSearchResult,
  SearchDocument,
  SearchFilterFacets,
} from "./search-types";

function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const site of getAllWebsites()) {
    const media = getPrimaryMediaForExhibit("website", site.slug);
    const launchYear = Number.parseInt(site.launchDate.slice(0, 4), 10) || 1995;
    const shutdown = site.shutdownDate ? site.shutdownDate.slice(0, 4) : "Active";
    docs.push({
      id: site.id,
      slug: site.slug,
      entityType: "website",
      title: site.name,
      subtitle: site.originalUrl,
      summary: site.summary,
      href: `/archive/${site.slug}`,
      year: launchYear,
      dateLabel: `${launchYear}–${shutdown}`,
      eraSlugs: site.eraSlugs,
      category: site.category,
      technologies: site.technologies,
      preservationStatus: site.preservationStatus,
      epistemicLabel: site.epistemicType,
      hasSources: site.sources.length > 0 || site.captures.length > 0,
      sourceCount: site.sources.length + site.captures.length,
      thumbnailUrl: media?.publicUrl ?? undefined,
      exactTerms: [site.name.toLowerCase(), site.slug.toLowerCase(), site.originalUrl.toLowerCase()],
      searchableText: [
        site.name,
        site.originalUrl,
        site.organizationName,
        site.category,
        site.summary,
        site.culturalSignificance,
        ...site.tags,
        ...site.technologies,
        ...site.sources.map((s) => s.title),
      ]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const art of getAllArtifacts()) {
    const media = getPrimaryMediaForExhibit("artifact", art.slug);
    docs.push({
      id: art.id,
      slug: art.slug,
      entityType: "artifact",
      title: art.title,
      subtitle: art.websiteName ? `Artifact · ${art.websiteName}` : "Digital Artifact",
      summary: art.description,
      href: `/artifacts/${art.slug}`,
      year: art.createdYear,
      dateLabel: `c. ${art.createdYear}`,
      eraSlugs: [art.eraSlug],
      category: art.artifactType.replace(/_/g, " "),
      technologies: [],
      epistemicLabel: art.epistemicType,
      hasSources: art.sources.length > 0,
      sourceCount: art.sources.length,
      thumbnailUrl: media?.publicUrl ?? undefined,
      exactTerms: [art.title.toLowerCase(), art.slug.toLowerCase()],
      searchableText: [
        art.title,
        art.description,
        art.historicalContext,
        art.websiteName ?? "",
        art.artifactType,
      ]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const comm of getAllCommunities()) {
    const media = getPrimaryMediaForExhibit("community", comm.slug);
    docs.push({
      id: comm.id,
      slug: comm.slug,
      entityType: "community",
      title: comm.name,
      subtitle: comm.platformType,
      summary: comm.summary,
      href: `/communities/${comm.slug}`,
      year: comm.activeFromYear,
      dateLabel: `${comm.activeFromYear}–${comm.activeToYear ?? "Present"}`,
      eraSlugs: [comm.eraSlug],
      category: comm.platformType,
      technologies: comm.ritualsAndLexicon,
      epistemicLabel: "VERIFIED_FACT",
      hasSources: comm.sources.length > 0,
      sourceCount: comm.sources.length,
      thumbnailUrl: media?.publicUrl ?? undefined,
      exactTerms: [comm.name.toLowerCase(), comm.slug.toLowerCase()],
      searchableText: [
        comm.name,
        comm.platformType,
        comm.summary,
        comm.culturalContext,
        ...comm.ritualsAndLexicon,
      ]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const era of getAllEras()) {
    const media = getPrimaryMediaForExhibit("era", era.slug);
    docs.push({
      id: era.id,
      slug: era.slug,
      entityType: "era",
      title: era.title,
      subtitle: era.periodLabel,
      summary: era.summary,
      href: `/eras/${era.slug}`,
      year: era.startYear,
      dateLabel: era.periodLabel,
      eraSlugs: [era.slug],
      category: "Historical Era",
      technologies: era.hallmarkTechnologies,
      epistemicLabel: "VERIFIED_FACT",
      hasSources: true,
      sourceCount: 1,
      thumbnailUrl: media?.publicUrl ?? undefined,
      exactTerms: [era.title.toLowerCase(), era.periodLabel.toLowerCase()],
      searchableText: [era.title, era.periodLabel, era.summary, ...era.hallmarkTechnologies]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const ev of getAllEvents()) {
    const media = getPrimaryMediaForExhibit("event", ev.slug);
    docs.push({
      id: ev.id,
      slug: ev.slug,
      entityType: "event",
      title: ev.title,
      subtitle: ev.eventDate,
      summary: ev.description,
      href: `/timeline#${ev.eraSlug}`,
      year: ev.year,
      dateLabel: ev.eventDate,
      eraSlugs: [ev.eraSlug],
      category: "Historical Milestone",
      technologies: ev.technologies,
      epistemicLabel: "VERIFIED_FACT",
      hasSources: true,
      sourceCount: 1,
      thumbnailUrl: media?.publicUrl ?? undefined,
      exactTerms: [ev.title.toLowerCase(), ev.slug.toLowerCase()],
      searchableText: [ev.title, ev.eventDate, ev.description, ...ev.technologies]
        .join(" ")
        .toLowerCase(),
    });
  }

  for (const claim of HISTORICAL_CLAIMS) {
    docs.push({
      id: claim.id,
      slug: claim.exhibitSlug,
      entityType: "claim",
      title: `${claim.exhibitSlug}: ${claim.claimText.slice(0, 72)}${claim.claimText.length > 72 ? "…" : ""}`,
      subtitle: claim.sourceTitle,
      summary: claim.claimText,
      href: `/archive/${claim.exhibitSlug}#claims-heading`,
      year: 1995,
      dateLabel: `Verified ${claim.accessedAt}`,
      eraSlugs: [],
      category: "Verified Historical Claim",
      technologies: [],
      epistemicLabel: claim.confidence,
      hasSources: Boolean(claim.sourceUrl),
      sourceCount: 1,
      exactTerms: [claim.exhibitSlug.toLowerCase()],
      searchableText: [claim.exhibitSlug, claim.claimText, claim.sourceTitle]
        .join(" ")
        .toLowerCase(),
    });
  }

  return docs;
}

export function getSearchFacets(docs: SearchDocument[]): SearchFilterFacets {
  const eras = getAllEras().map((e) => ({
    slug: e.slug,
    label: `${e.periodLabel} — ${e.title}`,
  }));
  const categories = Array.from(new Set(docs.map((d) => d.category))).sort();
  const technologies = Array.from(
    new Set(docs.flatMap((d) => d.technologies))
  ).sort();
  const statuses = Array.from(
    new Set(docs.map((d) => d.preservationStatus).filter((s): s is string => Boolean(s)))
  ).sort();

  return { eras, categories, technologies, statuses };
}

export function getSearchSuggestions(docs: SearchDocument[], rawQuery: string): string[] {
  const q = rawQuery.trim().toLowerCase();
  const pool = Array.from(
    new Set([
      ...docs.filter((d) => d.entityType !== "claim").map((d) => d.title),
      ...docs.flatMap((d) => d.technologies),
    ])
  );
  if (!q) return pool.slice(0, 8);
  return pool.filter((item) => item.toLowerCase().includes(q)).slice(0, 8);
}

export function runAdvancedSearch(params: AdvancedSearchParams): AdvancedSearchResponse {
  const dbCheck = assertDatabaseReadyForMode();
  if (!dbCheck.ok) {
    throw new Error(dbCheck.reason);
  }

  const docs = buildSearchIndex();
  const facets = getSearchFacets(docs);
  const rawQ = (params.q ?? "").trim();
  const qLower = rawQ.toLowerCase();
  const tokens = qLower.split(/\s+/).filter(Boolean);
  const suggestions = getSearchSuggestions(docs, rawQ);

  const typeFilter = params.type ?? "all";
  const sort = params.sort ?? "relevance";
  const pageSize = Math.min(24, Math.max(1, params.pageSize ?? 12));

  const scored: RankedSearchResult[] = [];

  for (const doc of docs) {
    if (typeFilter !== "all" && doc.entityType !== typeFilter) continue;
    if (params.era && !doc.eraSlugs.includes(params.era)) continue;
    if (params.category && doc.category !== params.category) continue;
    if (params.technology && !doc.technologies.includes(params.technology)) continue;
    if (params.status && doc.preservationStatus !== params.status) continue;
    if (params.hasSources === "with_sources" && !doc.hasSources) continue;
    if (params.yearFrom !== undefined && doc.year < params.yearFrom) continue;
    if (params.yearTo !== undefined && doc.year > params.yearTo) continue;

    if (tokens.length === 0) {
      scored.push({
        document: doc,
        score: doc.entityType === "website" ? 10 : 5,
        matchedSignals: ["Browse index"],
      });
      continue;
    }

    let score = 0;
    const signals: string[] = [];
    const titleLower = doc.title.toLowerCase();

    if (titleLower === qLower) {
      score += 100;
      signals.push("Exact title");
    } else if (titleLower.includes(qLower)) {
      score += 55;
      signals.push("Title phrase");
    }

    if (doc.exactTerms.some((t) => t === qLower || t.includes(qLower))) {
      score += 40;
      signals.push("Domain / alias");
    }

    let allTokensMatched = true;
    for (const token of tokens) {
      if (doc.searchableText.includes(token)) {
        score += 15;
      } else {
        allTokensMatched = false;
      }
    }

    if (allTokensMatched) {
      score += 25;
      signals.push("All query terms");
    }

    if (doc.technologies.some((t) => tokens.some((tok) => t.toLowerCase().includes(tok)))) {
      score += 20;
      signals.push("Technology");
    }

    if (score > 0 && (allTokensMatched || tokens.length === 1)) {
      scored.push({ document: doc, score, matchedSignals: signals });
    }
  }

  scored.sort((a, b) => {
    switch (sort) {
      case "alpha_asc":
        return a.document.title.localeCompare(b.document.title);
      case "alpha_desc":
        return b.document.title.localeCompare(a.document.title);
      case "date_asc":
        return a.document.year - b.document.year;
      case "date_desc":
        return b.document.year - a.document.year;
      case "relevance":
      default:
        return b.score - a.score || a.document.title.localeCompare(b.document.title);
    }
  });

  const totalCount = scored.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const page = Math.min(totalPages, Math.max(1, params.page ?? 1));
  const start = (page - 1) * pageSize;

  return {
    results: scored.slice(start, start + pageSize),
    totalCount,
    page,
    pageSize,
    totalPages,
    facets,
    suggestions,
  };
}
