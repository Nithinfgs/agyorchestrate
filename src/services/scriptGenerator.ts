import { PipelineScript } from '../types/orchestrator';

export function getMockScripts(): PipelineScript[] {
  return [
    {
      id: 'script_1',
      name: 'basic_orchestrator.py',
      pythonCode: `import antigravity\n\n# Programmatic agent leasing session setup\nclient = antigravity.Client(api_key="VERTEX_AI_KEY")\n\nlease = client.lease_agent(\n    model="gemini-1.5-pro",\n    duration_minutes=60,\n    token_limit=1000000\n)\n\nresponse = lease.execute("Write database migrations schema")\nprint(response.output)`
    }
  ];
}

export function compilePythonPipeline(model: string, duration: number, tokenLimit: number): string {
  return `import antigravity

# Generated via AgyOrchestrate Studio
client = antigravity.Client(api_key="VERTEX_AI_KEY")

lease = client.lease_agent(
    model="${model}",
    duration_minutes=${duration},
    token_limit=${tokenLimit}
)

response = lease.execute("Orchestrated task run sequence")
print("Response Output:", response.output)
print("Trace Log location:", response.log_uri)
`;
}
