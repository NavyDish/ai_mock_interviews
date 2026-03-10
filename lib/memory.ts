import { GIClient } from "general-intellect";

/**
 * Optional persistent memory for the mock interview platform.
 * Reads GI_URL from env — all calls are silent no-ops if not set.
 *
 * Usage:
 *   - After each interview, call storeInterviewInsights() to save performance
 *   - Before generating questions, call recallPastPerformance() to personalize
 */
export const gi = new GIClient({
  agentId: "mock-interviewer",
});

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
  await gi.remember({
    content: `Interview for ${role}: scored ${totalScore}/100. Strengths: ${strengths.join(", ")}. Areas to improve: ${areasForImprovement.join(", ")}.`,
    namespace: userId,
  });
}

export async function recallPastPerformance(userId: string): Promise<string> {
  return gi.recall({ query: "past interview performance and areas to improve", namespace: userId });
}
