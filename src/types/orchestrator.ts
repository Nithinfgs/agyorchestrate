export interface AgentLease {
  id: string;
  modelName: string;
  durationMinutes: number;
  tokenLimit: number;
  status: 'active' | 'expired';
}

export interface PipelineScript {
  id: string;
  name: string;
  pythonCode: string;
}

export interface AnalyticsStats {
  inputTokensCount: number;
  outputTokensCount: number;
  totalCostEstimate: number; // in $
  averageLatencyMs: number;
}
export interface SyncLog {
  id: string;
  timestamp: string;
  filePath: string;
}
