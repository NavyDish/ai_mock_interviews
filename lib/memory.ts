import { GIClient } from "general-intellect";

/**
 * Optional persistent memory for the mock interview platform.
 * Reads GI_URL from env — all calls are silent no-ops if not set.
 *
 * Usage:
 *   - After each interview, call storeInterviewInsights() to save performance
 *   - Before generating questions, call recallPastPerformance() to personalize
 */

// No-op stub used when GI_URL is not configured
const noopGi = {
  remember: async () => {},
  recall: async () => "",
  forget: async () => {},
};

export const gi = process.env.GI_URL
  ? new GIClient({ agentId: "mock-interviewer" })
  : noopGi;

export async function storeInterviewInsights({
  userId,
  role,
  totalScore,
  strengths,
  areasForImprovement,
}: {
  userId: string;
  role: string;
  totalScore: number;
  strengths: string[];
  areasForImprovement: string[];
}) {
  if (!process.env.GI_URL) return;
  await gi.remember({
    content: `Interview for ${role}: scored ${totalScore}/100. Strengths: ${strengths.join(", ")}. Areas to improve: ${areasForImprovement.join(", ")}.`,
    namespace: userId,
  });
}

export async function recallPastPerformance(userId: string): Promise<string> {
  if (!process.env.GI_URL) return "";
  return gi.recall({ query: "past interview performance and areas to improve", namespace: userId });
}
