export type SearchEntityType =
  | "all"
  | "website"
  | "artifact"
  | "community"
  | "era"
  | "event"
  | "claim";

export type SearchSortOption =
  | "relevance"
  | "alpha_asc"
  | "alpha_desc"
  | "date_asc"
  | "date_desc";

export interface SearchDocument {
  id: string;
  slug: string;
  entityType: Exclude<SearchEntityType, "all">;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  year: number;
  dateLabel: string;
  eraSlugs: string[];
  category: string;
  technologies: string[];
  preservationStatus?: string;
  epistemicLabel: string;
  hasSources: boolean;
  sourceCount: number;
  thumbnailUrl?: string;
  searchableText: string;
  exactTerms: string[];
}

export interface AdvancedSearchParams {
  q?: string;
  type?: SearchEntityType;
  era?: string;
  category?: string;
  technology?: string;
  status?: string;
  hasSources?: "all" | "with_sources";
  yearFrom?: number;
  yearTo?: number;
  sort?: SearchSortOption;
  page?: number;
  pageSize?: number;
}

export interface RankedSearchResult {
  document: SearchDocument;
  score: number;
  matchedSignals: string[];
}

export interface SearchFilterFacets {
  eras: { slug: string; label: string }[];
  categories: string[];
  technologies: string[];
  statuses: string[];
}

export interface AdvancedSearchResponse {
  results: RankedSearchResult[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  facets: SearchFilterFacets;
  suggestions: string[];
}
