import { z } from "zod";
import { validateExternalHttpUrl } from "@/lib/security/url-guard";

const safeExternalUrl = (message: string) =>
  z
    .string()
    .trim()
    .max(2048, "URL exceeds maximum length")
    .refine((val) => validateExternalHttpUrl(val).valid, { message });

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
  url: safeExternalUrl("Enter a valid public http:// or https:// URL"),
  from: z.string().regex(/^\d{4,14}$/).optional(),
  to: z.string().regex(/^\d{4,14}$/).optional(),
  limit: z.number().int().min(1).max(100).default(25),
  collapse: z
    .enum(["timestamp:4", "timestamp:6", "timestamp:8", "timestamp:10", "urlkey"])
    .default("timestamp:8"),
});

export const SubmissionInputSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(120),
  url: safeExternalUrl("Enter a valid public historical URL (http:// or https://)"),
  type: z.enum(["NEW_ENTRY", "CORRECTION", "ARTIFACT", "TAKEDOWN_REQUEST"]),
  eraSlug: z.string().trim().min(1).max(100),
  sourceUrl: safeExternalUrl("Provide a verifiable public http:// or https:// source URL"),
  notes: z.string().trim().min(10, "Please provide at least 10 characters of historical context").max(1000),
  contributorName: z.string().trim().min(2, "Display name required").max(60),
  websiteHp: z.string().max(0, "Spam check failed").optional(),
});

export type SearchQueryInput = z.infer<typeof SearchQuerySchema>;
export type CdxQueryParams = z.infer<typeof CdxQueryParamsSchema>;
export type SubmissionInput = z.infer<typeof SubmissionInputSchema>;
