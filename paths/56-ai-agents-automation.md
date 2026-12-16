# AI Agents and Automation Engineer

> Designs and builds AI agents that do real work: research, coding, operations and business processes, connected to real tools.

| | |
|---|---|
| **Builds on** | [AI Engineer](12-ai-llm-engineering.md) Intermediate |
| **Common job titles** | AI Agent Engineer, AI Automation Engineer, Agentic Systems Engineer, AI Solutions Engineer |
| **Related paths** | [No-Code AI Automation](59-nocode-ai-automation.md), [AI Safety and Evals](57-ai-safety-evals.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Agent basics** | What makes something an agent, the loop (think, act with a tool, observe), when a simple workflow is better |
| **Tool calling** | Writing tool definitions, executing calls, handling errors, returning results |
| **Workflow patterns** | Prompt chaining, routing, parallelisation, evaluator-optimiser loops |
| **Using coding agents** | Claude Code and similar: giving context, reviewing work, project instructions files |
| **APIs and webhooks** | Connecting to SaaS tools agents need (email, calendar, docs, CRM) |

**Build:** An agent that researches a topic on the web and writes a cited report to a file.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **MCP** | Building MCP servers for your own systems, using existing servers, auth and permissions |
| **Agent architecture** | Orchestrator-worker, sub-agents, planning, task decomposition, state machines (LangGraph) |
| **Memory** | Conversation state, long-term memory stores, file-based memory, summarisation |
| **Agent SDKs** | Claude Agent SDK, OpenAI Agents SDK, LangGraph, CrewAI, AutoGen |
| **Code execution** | Sandboxes, containers, running agent-written code safely |
| **Browser and computer use** | Browser automation agents, Playwright, screenshot-based control |
| **Evaluation** | Task success, trajectory review, cost per task, regression suites |

**Build:** A multi-agent system that automates a real business process (e.g. triaging support tickets into fixes) with human approval.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Long-running agents** | Checkpointing, resuming, durable execution (Temporal, workflow engines), background agents |
| **Safety and control** | Permission systems, human-in-the-loop gates, prompt-injection defences, audit logs, spending limits |
| **Reliability engineering** | Failure recovery, retries, self-correction, fallback models |
| **Scaling agents** | Concurrency, queues, cost management, observability across many runs |
| **Agent UX** | Showing progress, letting users steer and interrupt, trust building |
| **Measuring impact** | Time saved, quality, error rates vs humans |

**Build:** A production agent platform running many tasks unattended, with permissions, audit logs and measured business impact.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Simple workflow code |
| **Growing in value** | Reliability, safety, long-running agent architecture |
| **How to stay ahead** | This role is being created by AI: go deep on agent evals and safety |

## 🧰 Key tools
| Category | Tools |
|---|---|
| SDKs | Claude Agent SDK, OpenAI Agents SDK, LangGraph, CrewAI, AutoGen, Pydantic AI |
| Protocols | MCP, A2A |
| Execution | E2B, Docker, Modal, Temporal |
| Browser | Playwright, Browserbase, computer-use APIs |

## ✅ You've mastered it when
- [ ] Your agents finish real tasks unattended, safely, and you can show the time they save
