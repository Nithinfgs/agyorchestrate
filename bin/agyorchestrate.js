#!/usr/bin/env node

/**
 * AgyOrchestrate CLI (`agyorchestrate` / `agy-sdk`)
 * Python Agent Leasing Studio & SDK Playground for Antigravity
 */

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const args = process.argv.slice(2);

console.log('\x1b[32m%s\x1b[0m', '🧬 AgyOrchestrate CLI (agy-sdk) — Agent Leasing Studio');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage:
  agyorchestrate                Launch local SDK workspace dashboard
  agyorchestrate --port <3025>  Launch dashboard on custom port
  agyorchestrate --help         Display command options

Features:
  - Generates Python pipelines script templates using 'antigravity-sdk-python'
  - Tracks leasing parameters, models, and caps
  - Estimates Vertex AI prompt cost models and efficiencies
  `);
  process.exit(0);
}

let port = 3025;
const portIdx = args.indexOf('--port');
if (portIdx !== -1 && args[portIdx + 1]) {
  port = parseInt(args[portIdx + 1], 10);
}

console.log(`\x1b[32m%s\x1b[0m`, `🚀 Starting AgyOrchestrate studio on http://localhost:${port}...`);

const vite = spawn('npx', ['vite', '--port', String(port)], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true
});

vite.on('error', (err) => {
  console.error('Failed to start AgyOrchestrate server:', err);
  process.exit(1);
});
