import { z } from "zod";

export const SearchQuerySchema = z.object({
  q: z.string().trim().max(200).default(""),
  era: z.string().trim().max(100).optional(),
  category: z.string().trim().max(100).optional(),
  status: z
    .enum([
      "ARCHIVED_INTERACTIVE",
      "PARTIALLY_ARCHIVED",
      "SCREENSHOT_ONLY",
      "LOST",
    ])
    .optional(),
  type: z
    .enum(["all", "website", "artifact", "era", "community", "event"])
    .default("all"),
});

export const CdxQueryParamsSchema = z.object({
  url: z.string().min(1),
  from: z.string().regex(/^\d{4,14}$/).optional(),
  to: z.string().regex(/^\d{4,14}$/).optional(),
  limit: z.number().int().min(1).max(1000).default(25),
  collapse: z.string().default("timestamp:8"),
});

export const SubmissionInputSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(120),
  url: z.string().trim().url("Enter a valid historical URL (including http:// or https://)"),
  type: z.enum(["NEW_ENTRY", "CORRECTION", "ARTIFACT", "TAKEDOWN_REQUEST"]),
  eraSlug: z.string().min(1),
  sourceUrl: z.string().trim().url("Provide a verifiable source or Wayback Machine URL"),
  notes: z.string().trim().min(10, "Please provide at least 10 characters of historical context").max(1000),
  contributorName: z.string().trim().min(2, "Display name required").max(60),
});

export type SearchQueryInput = z.infer<typeof SearchQuerySchema>;
export type CdxQueryParams = z.infer<typeof CdxQueryParamsSchema>;
export type SubmissionInput = z.infer<typeof SubmissionInputSchema>;
