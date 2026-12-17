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

export type SearchQueryInput = z.infer<typeof SearchQuerySchema>;
export type CdxQueryParams = z.infer<typeof CdxQueryParamsSchema>;
