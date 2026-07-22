<div align="center">

# 🧬 AgyOrchestrate (`agy-sdk`)
### Python Agent Leasing Studio & SDK Playground for Antigravity
*Programmatic agent orchestration made visual. Interface directly with the Antigravity Python SDK to lease agents, run multi-agent workflows, and view latency and token analytics in a single dashboard.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF.svg)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB.svg)](https://reactjs.org/)
[![Orchestration](https://img.shields.io/badge/LLMOps-Agent--Leasing-10B981.svg)](https://github.com/Nithinfgs/agyorchestrate)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Standardize and orchestrate agent leasing programmatic pipelines using the Antigravity Python SDK. AgyOrchestrate ingests local agent orchestration flows, displays active agent nodes, shows execution metrics (tokens/latency), and renders code templates.**

[Quickstart](#-quickstart) · [Features](#-key-features) · [Architecture](#-architecture) · [CLI Usage](#-cli-usage)

---

</div>

## 🌟 Overview

Orchestrating Vertex AI programmatic pipelines requires leasing temporary model workspace contexts, tracking token limits, and writing boilerplate execution codes. AgyOrchestrate provides visual lease generators, code compiler views, and token savings metrics dashboards.

---

## ✨ Key Features

- **🧬 Agent Leasing visualizer**: Tracks lease expirations, model configurations (Gemini 1.5 Pro, Flash), and task parameters.
- **📄 Pipeline script builder**: Code generation templates to quickly write agent pipelines using the `antigravity` Python SDK.
- **📊 Token & latency analytics**: Tracks inputs/outputs volume ratios, projecting cost savings models ($).
- **💻 CLI Executable (`agy-sdk`)**: Command-line binary (`npx agyorchestrate`) to launch the local visual studio on port `3025`.

---

## 🏗️ Architecture

```mermaid
graph TD
    A["🐍 Antigravity Python SDK Pipeline Flow"] --> B["🧬 AgyOrchestrate Studio (agyorchestrate)"]
    
    B --> C1["⚡ Agent Lease engine (leaseEngine)"]
    B --> C2["🧮 Pipeline Script Generator (scriptGenerator)"]

    C1 -- Active Lease structures --> D["📊 Agent Leasing Workbench"]
    C2 -- Python boilerplate scripts --> D
```

---

## 🚀 Quickstart

### Option 1: Run via `npx`

```bash
npx agyorchestrate
```

### Option 2: Clone & Run Locally

```bash
# Clone repository
git clone https://github.com/Nithinfgs/agyorchestrate.git
cd agyorchestrate

# Install dependencies
npm install

# Start visual leasing studio dashboard
npm run dev
```

Open `http://localhost:3025` in your browser.

---

## 💻 CLI Usage

```bash
# Launch SDK console
agyorchestrate

# Custom port
agyorchestrate --port 8080

# View help
agyorchestrate --help
```

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

<div align="center">
  <sub>Maintained by <a href="https://github.com/Nithinfgs">@Nithinfgs</a> and the Antigravity Telemetry Open Source Community.</sub>
</div>
