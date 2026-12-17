export interface AISummaryRequest {
  title: string;
  rawText: string;
  sourceUrl: string;
}

export interface AISummaryResult {
  summary: string;
  provider: string;
  epistemicType: "AI_GENERATED_SUMMARY";
}

export interface AIService {
  summarizeArtifact(input: AISummaryRequest): Promise<AISummaryResult>;
}

/**
 * Provider-agnostic AI adapter.
 * Defaults to a deterministic local summary until an external provider key is configured.
 */
export const museumAIService: AIService = {
  async summarizeArtifact(input) {
    const provider = process.env.AI_PROVIDER ?? "stub";
    const trimmed = input.rawText.trim().slice(0, 220);
    return {
      summary: `${input.title}: ${trimmed}${input.rawText.length > 220 ? "..." : ""} (Source: ${input.sourceUrl})`,
      provider,
      epistemicType: "AI_GENERATED_SUMMARY",
    };
  },
};
