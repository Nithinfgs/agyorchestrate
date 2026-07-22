import React from 'react';
import { AgentLease } from '../../types/orchestrator';
import { Shield, Sparkles, Cpu, Clock, HardDrive } from 'lucide-react';

interface Props {
  leases: AgentLease[];
  onOpenLeaseModal: () => void;
}

export const LeasingStudio: React.FC<Props> = ({ leases, onOpenLeaseModal }) => {
  return (
    <div className="leasing-pane" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 16, height: '100%', overflowY: 'auto' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Shield size={12} color="#10b981" /> Active SDK Agent Leases
        </label>
        <button className="btn-primary" onClick={onOpenLeaseModal} style={{ padding: '6px 12px', fontSize: 11 }}>
          + Lease Agent
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {leases.map((l) => (
          <div key={l.id} className="lease-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Cpu size={14} color="#10b981" /> {l.modelName}
              </span>
              <span style={{
                fontSize: 9,
                padding: '2px 6px',
                borderRadius: 10,
                background: l.status === 'active' ? 'rgba(16,185,129,0.12)' : 'rgba(107,114,128,0.12)',
                color: l.status === 'active' ? '#10b981' : '#9ca3af',
                fontWeight: 600
              }}>
                {l.status}
              </span>
            </div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={11} color="var(--text-dim)" /> Lease Duration: {l.durationMinutes} minutes
              </span>
              <span>Max Token Allocation: {l.tokenLimit.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Database size status box */}
      <div style={{ background: '#020306', border: '1px solid var(--border-color)', borderRadius: 10, padding: 14, marginTop: 'auto' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#ffffff', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <HardDrive size={14} color="#10b981" /> Vertex AI SDK status
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          • Pipeline: <span style={{ color: '#06b6d4' }}>Gemini Vertex AI adapter active</span><br />
          • SDK Client: <span style={{ color: '#10b981' }}>antigravity-sdk-python v1.2</span><br />
          • Endpoint Mode: <span style={{ color: '#8b5cf6' }}>SECURE HOST ENVIRONMENT</span>
        </div>
      </div>

    </div>
  );
};
