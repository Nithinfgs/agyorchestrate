import { AgentLease, AnalyticsStats } from '../types/orchestrator';

export function calculateLeaseAnalytics(leases: AgentLease[]): AnalyticsStats {
  const active = leases.filter((l) => l.status === 'active');
  
  let inputTokens = 0;
  let outputTokens = 0;

  active.forEach((l) => {
    inputTokens += Math.round(l.tokenLimit * 0.4);
    outputTokens += Math.round(l.tokenLimit * 0.15);
  });

  // Est: Gemini 1.5 Pro Vertex AI pricing model: $7.00 per M input / $21.00 per M output
  const costInput = (inputTokens / 1000000) * 7.0;
  const costOutput = (outputTokens / 1000000) * 21.0;

  return {
    inputTokensCount: inputTokens,
    outputTokensCount: outputTokens,
    totalCostEstimate: costInput + costOutput,
    averageLatencyMs: 1450
  };
}
