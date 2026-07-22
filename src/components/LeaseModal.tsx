import React, { useState } from 'react';
import { X, Plus, Terminal } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCreateLease: (modelName: string, duration: number, tokenLimit: number) => void;
}

export const LeaseModal: React.FC<Props> = ({ isOpen, onClose, onCreateLease }) => {
  const [modelName, setModelName] = useState('gemini-1.5-pro');
  const [duration, setDuration] = useState(60);
  const [tokenLimit, setTokenLimit] = useState(1000000);

  if (!isOpen) return null;

  const handleCreate = () => {
    onCreateLease(modelName, duration, tokenLimit);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Plus size={22} color="#10b981" />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700 }}>
              Lease Antigravity Agent
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 20 }}>
          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Select Model target
            </label>
            <select
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13 }}
            >
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (Standard context)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (Lightweight & Fast)</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Lease Duration (Minutes)
            </label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13 }}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, display: 'block' }}>
              Token Cap Limit
            </label>
            <input
              type="number"
              value={tokenLimit}
              onChange={(e) => setTokenLimit(parseInt(e.target.value))}
              style={{ width: '100%', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 8, padding: 10, color: '#fff', fontSize: 13 }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleCreate}>Confirm Lease</button>
        </div>
      </div>
    </div>
  );
};
