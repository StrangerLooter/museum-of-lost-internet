import {
  DIGITAL_ARTIFACTS,
  FORGOTTEN_COMMUNITIES,
  HISTORICAL_ERAS,
  HISTORICAL_EVENTS,
  LOST_WEBSITES,
} from "./seed";
import type { HistoricalClaim, HistoricalRelationship } from "../domain/types";

export const HISTORICAL_CLAIMS: HistoricalClaim[] = [
  {
    id: "claim-geocities-1994",
    exhibitSlug: "geocities",
    claimText:
      "Founded in late 1994 as Beverly Hills Internet by David Bohnett and John Rezner, later renamed GeoCities.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Internet Archive — GeoCities Special Collection",
    sourceUrl: "https://archive.org/details/geocities",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-geocities-shutdown",
    exhibitSlug: "geocities",
    claimText:
      "Yahoo! shut down GeoCities (US) on October 26, 2009; GeoCities Japan remained operational until March 31, 2019.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — GeoCities US Closing Notice",
    sourceUrl: "https://web.archive.org/web/20091026000000*/http://geocities.yahoo.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-altavista-1995",
    exhibitSlug: "altavista",
    claimText:
      "Launched by Digital Equipment Corporation (DEC) Western Research Laboratory in December 1995 and shut down by Yahoo! on July 8, 2013.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — AltaVista 1996 Capture",
    sourceUrl: "https://web.archive.org/web/19960511013133/http://www.altavista.digital.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-friendster-2002",
    exhibitSlug: "friendster",
    claimText:
      "Founded by Jonathan Abrams in 2002; pivoted into a social gaming platform in 2011 before suspending services in 2015.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Friendster Capture",
    sourceUrl: "https://web.archive.org/web/20040329211848/http://www.friendster.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-myspace-2003",
    exhibitSlug: "myspace",
    claimText:
      "Launched in 2003; acquired by News Corporation in 2005 for $580M. A 2019 server migration lost pre-2016 user-uploaded audio/photo files.",
    confidence: "STRONGLY_SUPPORTED",
    sourceTitle: "Wayback Machine — Myspace 2005 Capture",
    sourceUrl: "https://web.archive.org/web/20051101000000*/http://www.myspace.com",
    accessedAt: "2026-12-17",
    uncertaintyNote: "Exact number of lost audio tracks (~50 million) is reported from Myspace statements and Internet Archive Dragon Hoard recovery estimates.",
  },
  {
    id: "claim-orkut-2004",
    exhibitSlug: "orkut",
    claimText:
      "Launched by Google on January 24, 2004 (named after creator Orkut Büyükkökten) and retired on September 30, 2014.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Orkut Archive",
    sourceUrl: "https://web.archive.org/web/20040601000000*/http://www.orkut.com",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-greader-2013",
    exhibitSlug: "google-reader",
    claimText:
      "Google announced Google Reader's retirement in March 2013 and discontinued the service on July 1, 2013.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wikimedia Commons — Google Reader Discontinuation Notice",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Discontinuation_notice_displayed_on_Google_Reader.png",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-vine-2012",
    exhibitSlug: "vine",
    claimText:
      "Founded in June 2012, acquired by Twitter in October 2012 before its iOS launch in January 2013, and discontinued for new uploads in January 2017.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Internet Archive — Vine Archive Collection",
    sourceUrl: "https://archive.org/details/vine",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-yahoo-1994",
    exhibitSlug: "yahoo-directory",
    claimText:
      "Started at Stanford University in 1994 by Jerry Yang and David Filo; the human-edited Yahoo! Directory closed on December 31, 2014.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Yahoo! 1996 Capture",
    sourceUrl: "https://web.archive.org/web/19961017235908/http://www.yahoo.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-livejournal-1999",
    exhibitSlug: "livejournal",
    claimText:
      "Created by Brad Fitzpatrick in 1999 to keep high school friends updated; introduced 'friends-only' access control lists.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — LiveJournal 1999 Capture",
    sourceUrl: "https://web.archive.org/web/19991127092624/http://www.livejournal.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-newgrounds-1995",
    exhibitSlug: "newgrounds",
    claimText:
      "Launched by Tom Fulp in 1995; pioneered browser-based Flash animation portals and user-voted content curation.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Newgrounds 1998 Capture",
    sourceUrl: "https://web.archive.org/web/19981212031345/http://www.newgrounds.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-msn-1999",
    exhibitSlug: "msn-messenger",
    claimText:
      "Released by Microsoft on July 22, 1999; rebranded Windows Live Messenger in 2005 and retired globally between 2013 and 2014.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — MSN Messenger 1999 Capture",
    sourceUrl: "https://web.archive.org/web/19991012062956/http://messenger.msn.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-bebo-2005",
    exhibitSlug: "bebo",
    claimText:
      "Founded in 2005 by Michael and Xochi Birch; acquired by AOL in 2008 and filed for Chapter 11 bankruptcy in 2013.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Bebo Archive",
    sourceUrl: "https://web.archive.org/web/20060401000000*/http://www.bebo.com",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-habbo-2000",
    exhibitSlug: "habbo-hotel",
    claimText:
      "Launched in Helsinki in August 2000 by Sampo Karjalainen and Aapo Kyrölä (Sulake); transitioned from Shockwave/Flash to Unity/modern clients.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — Habbo Capture",
    sourceUrl: "https://web.archive.org/web/20010220163202/http://www.habbo.com/",
    accessedAt: "2026-12-17",
  },
  {
    id: "claim-limewire-2000",
    exhibitSlug: "limewire",
    claimText:
      "Released in 2000 on the Gnutella peer-to-peer protocol; shut down distribution following a 2010 US federal court injunction.",
    confidence: "VERIFIED_FACT",
    sourceTitle: "Wayback Machine — LimeWire Capture",
    sourceUrl: "https://web.archive.org/web/20010202024800/http://www.limewire.com/",
    accessedAt: "2026-12-17",
  },
];

export const HISTORICAL_RELATIONSHIPS: HistoricalRelationship[] = [
  {
    id: "rel-geocities-yahoo",
    fromSlug: "geocities",
    fromLabel: "GeoCities",
    toSlug: "yahoo-directory",
    toLabel: "Yahoo! (Parent / Acquirer)",
    toHref: "/archive/yahoo-directory",
    relationshipType: "ACQUIRED_BY",
    evidenceSummary:
      "Yahoo! acquired GeoCities in January 1999 and operated it until shutting down the US service in 2009.",
    sourceTitle: "Internet Archive — GeoCities Collection",
    sourceUrl: "https://archive.org/details/geocities",
  },
  {
    id: "rel-geocities-webrings",
    fromSlug: "geocities",
    fromLabel: "GeoCities",
    toSlug: "1990s-webrings",
    toLabel: "1990s WebRings",
    toHref: "/communities/1990s-webrings",
    relationshipType: "HOSTED_COMMUNITY",
    evidenceSummary:
      "Thousands of GeoCities homepages linked together through circular WebRing navigation bars.",
    sourceTitle: "Wayback Machine — GeoCities Captures",
    sourceUrl: "https://web.archive.org/web/19961022173245/http://www.geocities.com/",
  },
  {
    id: "rel-geocities-ia",
    fromSlug: "geocities",
    fromLabel: "GeoCities",
    toSlug: "internet-archive-founded",
    toLabel: "Internet Archive & Archive Team",
    toHref: "/timeline#internet-archive-founded",
    relationshipType: "PRESERVED_BY",
    evidenceSummary:
      "Preserved via the 2009 Archive Team crawl and Internet Archive's GeoCities Special Collection.",
    sourceTitle: "Internet Archive — GeoCities Special Collection",
    sourceUrl: "https://archive.org/details/geocities",
  },
  {
    id: "rel-altavista-yahoo",
    fromSlug: "altavista",
    fromLabel: "AltaVista",
    toSlug: "yahoo-directory",
    toLabel: "Yahoo! Directory",
    toHref: "/archive/yahoo-directory",
    relationshipType: "COMPETED_WITH",
    evidenceSummary:
      "AltaVista's full-text search engine competed with—and initially powered—Yahoo!'s human-edited directory before Yahoo! acquired Overture/AltaVista in 2003.",
    sourceTitle: "Wayback Machine — AltaVista 1996 Capture",
    sourceUrl: "https://web.archive.org/web/19960511013133/http://www.altavista.digital.com/",
  },
  {
    id: "rel-friendster-myspace",
    fromSlug: "friendster",
    fromLabel: "Friendster",
    toSlug: "myspace",
    toLabel: "Myspace",
    toHref: "/archive/myspace",
    relationshipType: "SUCCEEDED_BY",
    evidenceSummary:
      "Myspace emerged in 2003 and absorbed massive user migration from Friendster amid scalability and policy friction.",
    sourceTitle: "Wayback Machine — Friendster & Myspace",
    sourceUrl: "https://web.archive.org/web/20040329211848/http://www.friendster.com/",
  },
  {
    id: "rel-newgrounds-flash",
    fromSlug: "newgrounds",
    fromLabel: "Newgrounds",
    toSlug: "adobe-flash-eol",
    toLabel: "Adobe Flash Ecosystem",
    toHref: "/timeline#adobe-flash-eol",
    relationshipType: "USED_TECHNOLOGY",
    evidenceSummary:
      "Newgrounds' portal was built around Macromedia/Adobe Flash SWF animations and games until transitioning to Ruffle emulation.",
    sourceTitle: "Wayback Machine — Newgrounds",
    sourceUrl: "https://web.archive.org/web/19981212031345/http://www.newgrounds.com/",
  },
  {
    id: "rel-greader-shutdown",
    fromSlug: "google-reader",
    fromLabel: "Google Reader",
    toSlug: "google-reader-shutdown",
    toLabel: "2013 Google Reader Sunset",
    toHref: "/timeline#google-reader-shutdown",
    relationshipType: "SHUT_DOWN_AFTER",
    evidenceSummary:
      "Google retired Reader on July 1, 2013, triggering widespread RSS reader migration.",
    sourceTitle: "Wikimedia Commons — Google Reader Discontinuation Notice",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Discontinuation_notice_displayed_on_Google_Reader.png",
  },
];

export function getClaimsForExhibit(exhibitSlug: string): HistoricalClaim[] {
  return HISTORICAL_CLAIMS.filter((c) => c.exhibitSlug === exhibitSlug);
}

export function getRelationshipsForExhibit(
  exhibitSlug: string
): HistoricalRelationship[] {
  return HISTORICAL_RELATIONSHIPS.filter(
    (r) => r.fromSlug === exhibitSlug || r.toSlug === exhibitSlug
  );
}

export interface KnowledgeQualityReport {
  websiteCount: number;
  artifactCount: number;
  communityCount: number;
  eraCount: number;
  eventCount: number;
  claimCount: number;
  relationshipCount: number;
  invalidChronologies: string[];
  unsourcedClaims: string[];
  brokenRelationshipTargets: string[];
  healthy: boolean;
}

export function auditKnowledgeQuality(): KnowledgeQualityReport {
  const allSlugs = new Set([
    ...LOST_WEBSITES.map((w) => w.slug),
    ...DIGITAL_ARTIFACTS.map((a) => a.slug),
    ...FORGOTTEN_COMMUNITIES.map((c) => c.slug),
    ...HISTORICAL_ERAS.map((e) => e.slug),
    ...HISTORICAL_EVENTS.map((ev) => ev.slug),
  ]);

  const invalidChronologies: string[] = [];
  for (const site of LOST_WEBSITES) {
    const launch = Number.parseInt(site.launchDate.slice(0, 4), 10);
    if (site.shutdownDate) {
      const shut = Number.parseInt(site.shutdownDate.slice(0, 4), 10);
      if (Number.isFinite(launch) && Number.isFinite(shut) && shut < launch) {
        invalidChronologies.push(`${site.slug}: shutdown ${shut} < launch ${launch}`);
      }
    }
  }

  const unsourcedClaims: string[] = [];
  for (const claim of HISTORICAL_CLAIMS) {
    if (!claim.sourceUrl.startsWith("https://") || !claim.sourceTitle.trim()) {
      unsourcedClaims.push(claim.id);
    }
  }

  const brokenRelationshipTargets: string[] = [];
  for (const rel of HISTORICAL_RELATIONSHIPS) {
    if (!allSlugs.has(rel.fromSlug) || !allSlugs.has(rel.toSlug)) {
      brokenRelationshipTargets.push(rel.id);
    }
  }

  return {
    websiteCount: LOST_WEBSITES.length,
    artifactCount: DIGITAL_ARTIFACTS.length,
    communityCount: FORGOTTEN_COMMUNITIES.length,
    eraCount: HISTORICAL_ERAS.length,
    eventCount: HISTORICAL_EVENTS.length,
    claimCount: HISTORICAL_CLAIMS.length,
    relationshipCount: HISTORICAL_RELATIONSHIPS.length,
    invalidChronologies,
    unsourcedClaims,
    brokenRelationshipTargets,
    healthy:
      invalidChronologies.length === 0 &&
      unsourcedClaims.length === 0 &&
      brokenRelationshipTargets.length === 0,
  };
}
