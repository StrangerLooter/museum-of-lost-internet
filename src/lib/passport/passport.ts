/**
 * Local Museum Passport (adapted from TheYeldo/museum-of-the-lost-internet).
 * Stores visitor stamps, discovered exhibits, and personal memories strictly in
 * the visitor's browser localStorage—no account or server tracking required.
 */

export interface PassportMemory {
  id: string;
  text: string;
  era: string;
  createdAt: string;
}

export interface MuseumPassport {
  version: 1;
  visitorId: string;
  discoveredSlugs: string[];
  memories: PassportMemory[];
  updatedAt: string;
}

const PASSPORT_KEY = "museum-lost-internet:passport:v1";

function makeVisitorId(): string {
  try {
    return crypto.randomUUID().split("-")[0].toUpperCase();
  } catch {
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }
}

export function createPassport(): MuseumPassport {
  return {
    version: 1,
    visitorId: makeVisitorId(),
    discoveredSlugs: [],
    memories: [],
    updatedAt: new Date().toISOString(),
  };
}

export function loadPassport(): MuseumPassport {
  if (typeof window === "undefined") return createPassport();
  try {
    const raw = window.localStorage.getItem(PASSPORT_KEY);
    if (!raw) return createPassport();
    const parsed = JSON.parse(raw) as Partial<MuseumPassport>;
    if (parsed.version !== 1 || typeof parsed.visitorId !== "string") {
      return createPassport();
    }
    return {
      version: 1,
      visitorId: parsed.visitorId.slice(0, 16),
      discoveredSlugs: Array.isArray(parsed.discoveredSlugs)
        ? Array.from(new Set(parsed.discoveredSlugs.filter((s) => typeof s === "string")))
        : [],
      memories: Array.isArray(parsed.memories)
        ? parsed.memories.slice(-50)
        : [],
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return createPassport();
  }
}

export function savePassport(passport: MuseumPassport): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PASSPORT_KEY, JSON.stringify(passport));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function recordExhibitVisit(slug: string): MuseumPassport {
  const passport = loadPassport();
  if (!passport.discoveredSlugs.includes(slug)) {
    passport.discoveredSlugs = [...passport.discoveredSlugs, slug];
    passport.updatedAt = new Date().toISOString();
    savePassport(passport);
  }
  return passport;
}

export function addPassportMemory(text: string, era: string): MuseumPassport {
  const passport = loadPassport();
  const entry: PassportMemory = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: text.trim().slice(0, 280),
    era,
    createdAt: new Date().toISOString(),
  };
  passport.memories = [entry, ...passport.memories].slice(0, 50);
  passport.updatedAt = new Date().toISOString();
  savePassport(passport);
  return passport;
}
