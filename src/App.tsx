import React, { useState } from 'react';
import { Header } from './components/Header';
import { LeasingStudio } from './components/Dashboard/LeasingStudio';
import { PipelineBuilder } from './components/Dashboard/PipelineBuilder';
import { LeaseModal } from './components/LeaseModal';
import { getMockLeases } from './services/leaseEngine';
import { getMockScripts, compilePythonPipeline } from './services/scriptGenerator';
import { AgentLease, PipelineScript } from './types/orchestrator';

export default function App() {
  const [leases, setLeases] = useState<AgentLease[]>(getMockLeases());
  const [scripts, setScripts] = useState<PipelineScript[]>(getMockScripts());
  const [activeScript, setActiveScript] = useState<PipelineScript | null>(scripts[0] || null);

  const [isLeaseOpen, setIsLeaseOpen] = useState(false);

  const handleCreateLease = (modelName: string, duration: number, tokenLimit: number) => {
    const newLease: AgentLease = {
      id: 'lease_' + Date.now(),
      modelName,
      durationMinutes: duration,
      tokenLimit,
      status: 'active'
    };

    setLeases((prev) => [...prev, newLease]);

    // Automatically generate pipeline python code for the leased model
    const code = compilePythonPipeline(modelName, duration, tokenLimit);
    const newScript: PipelineScript = {
      id: 'script_' + Date.now(),
      name: `${modelName.replace(/-/g, '_')}_pipeline.py`,
      pythonCode: code
    };

    setScripts((prev) => [...prev, newScript]);
    setActiveScript(newScript);
  };

  return (
    <div className="app-shell">
      <Header leases={leases} />

      <div className="main-workspace">
        {/* Left Side: Leases tables and diagnostic statuses */}
        <LeasingStudio
          leases={leases}
          onOpenLeaseModal={() => setIsLeaseOpen(true)}
        />

        {/* Right Side: Generated scripts preview sheets drawer */}
        <PipelineBuilder
          scripts={scripts}
          activeScript={activeScript}
          onSelectScript={setActiveScript}
        />
      </div>

      <LeaseModal
        isOpen={isLeaseOpen}
        onClose={() => setIsLeaseOpen(false)}
        onCreateLease={handleCreateLease}
      />
    </div>
  );
}
