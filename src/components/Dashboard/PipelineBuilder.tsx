import React from 'react';
import { PipelineScript } from '../../types/orchestrator';
import { Terminal, FileCode, CheckCircle } from 'lucide-react';

interface Props {
  scripts: PipelineScript[];
  activeScript: PipelineScript | null;
  onSelectScript: (script: PipelineScript) => void;
}

export const PipelineBuilder: React.FC<Props> = ({
  scripts,
  activeScript,
  onSelectScript
}) => {
  return (
    <div className="pipeline-pane">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <FileCode size={18} color="#10b981" />
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700 }}>
          Pipeline Script Builder
        </h3>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8, display: 'block' }}>
          Script Templates
        </label>
        {scripts.map((s) => {
          const isActive = activeScript?.id === s.id;
          return (
            <div
              key={s.id}
              onClick={() => onSelectScript(s)}
              className={`pipeline-item ${isActive ? 'active' : ''}`}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                {s.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Code Editor block */}
      {activeScript && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minHeight: 280 }}>
          <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Terminal size={12} color="#10b981" /> Python Code preview
          </label>
          <pre style={{ flex: 1, background: '#020306', border: '1px solid var(--border-color)', borderRadius: 8, padding: 12, fontSize: 10, fontFamily: 'var(--font-mono)', color: '#10b981', overflow: 'auto' }}>
            <code>{activeScript.pythonCode}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
