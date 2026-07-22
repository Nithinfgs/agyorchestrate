import { AgentLease } from '../types/orchestrator';

export function getMockLeases(): AgentLease[] {
  return [
    {
      id: 'lease_1',
      modelName: 'gemini-1.5-pro',
      durationMinutes: 60,
      tokenLimit: 1000000,
      status: 'active'
    },
    {
      id: 'lease_2',
      modelName: 'gemini-1.5-flash',
      durationMinutes: 30,
      tokenLimit: 500000,
      status: 'expired'
    }
  ];
}
