import React from 'react';
import { AgentLease } from '../types/orchestrator';
import { calculateLeaseAnalytics } from '../services/analyticsTracker';
import { DollarSign, ShieldCheck, Github } from 'lucide-react';

interface Props {
  leases: AgentLease[];
}

export const Header: React.FC<Props> = ({ leases }) => {
  const stats = calculateLeaseAnalytics(leases);

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon">🧬</div>
        <div>
          <span className="brand-title">AgyOrchestrate</span>
        </div>
        <span className="brand-badge">SDK-Playground 1.0</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Cost estimate badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '4px 10px', borderRadius: 12, border: '1px solid rgba(16, 185, 129, 0.3)', fontWeight: 600 }}>
          <DollarSign size={14} />
          <span>Projected Session Cost: ${stats.totalCostEstimate.toFixed(4)}</span>
        </div>

        {/* Input tokens metrics */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#06b6d4', background: 'rgba(6, 182, 212, 0.12)', padding: '4px 10px', borderRadius: 12, border: '1px solid rgba(6, 182, 212, 0.3)', fontWeight: 600 }}>
          <ShieldCheck size={14} />
          <span>Input Tokens: {stats.inputTokensCount.toLocaleString()}</span>
        </div>

        <a
          href="https://github.com/Nithinfgs/agyorchestrate"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          <Github size={14} /> GitHub
        </a>
      </div>
    </header>
  );
};
