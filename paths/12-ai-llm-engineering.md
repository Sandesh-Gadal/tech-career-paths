# AI Engineer (LLM Applications and Agents)

> Builds products on top of large language models and other foundation models: chat, retrieval, agents, automation and multimodal features.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) or [Full-Stack](03-fullstack.md) Intermediate |
| **Common job titles** | AI Engineer, LLM Engineer, Applied AI Engineer, GenAI Engineer, Agent Engineer, Forward Deployed AI Engineer |
| **Related paths** | [AI Agents and Automation](56-ai-agents-automation.md), [AI Safety and Evals](57-ai-safety-evals.md), [NLP](55-nlp-speech.md), [ML Engineer](11-ml-engineering.md), [Search](44-search-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **How LLMs work** | Tokens and tokenisers, context windows, next-token prediction, pre-training vs instruction tuning vs RLHF, why models hallucinate, knowledge cutoffs |
| **Sampling** | Temperature, top-p, top-k, max tokens, stop sequences, determinism and its limits |
| **LLM APIs** | Messages format, system prompts, user/assistant roles, multi-turn history, streaming, API keys, rate limits, retries, pricing per input/output token |
| **Prompting** | Clear and specific instructions, giving context and the reason behind rules, few-shot examples, XML/Markdown structure, asking for step-by-step reasoning, role prompting |
| **Structured output** | JSON mode, schemas, validating with Pydantic/Zod, repairing invalid output |
| **Model landscape** | Frontier hosted models (Claude, GPT, Gemini), open-weight models (Llama, Mistral, Qwen, DeepSeek), small vs large models, reasoning/thinking models |
| **Model selection** | Capability vs latency vs cost, context length needs, benchmark limits, testing on your own data |
| **Everyday AI tooling** | Coding assistants (Claude Code, Cursor), playgrounds/workbenches, notebooks for experiments |
| **Simple apps** | Chatbots with memory of the conversation, summarisation, classification, extraction, translation, rewriting |

**Build:** A streaming chat app for one specific task (e.g. a study tutor) with a tuned system prompt and structured JSON output for one feature.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Embeddings** | What vectors represent, embedding models, cosine similarity, dimensionality, multilingual embeddings |
| **RAG fundamentals** | Document loading/parsing (PDF, HTML), chunking (fixed, recursive, semantic), metadata, embedding, retrieval, putting results in context, citing sources |
| **Better retrieval** | Hybrid search (BM25 + vectors), reranking (cross-encoders), query rewriting, HyDE, parent-child chunks, contextual retrieval |
| **Vector databases** | pgvector, Pinecone, Qdrant, Weaviate, Chroma, HNSW indexes, metadata filters, updating and deleting documents |
| **Tool use / function calling** | Defining tools with JSON Schema, the tool-call loop, parallel tool calls, error results, tool descriptions that models use correctly |
| **Context engineering** | Deciding what goes into context, long-context strategies, summarising/compacting history, prompt caching for cost and latency |
| **Evals (core skill)** | Building test sets from real cases, code-based checks, LLM-as-judge with rubrics, pairwise comparison, regression testing every prompt change, tracking scores over time |
| **Multimodal** | Image and document understanding, OCR vs vision models, speech-to-text (Whisper), text-to-speech, image generation APIs |
| **Frameworks** | Provider SDKs (Anthropic, OpenAI), Vercel AI SDK, LangChain/LangGraph, LlamaIndex, and when plain code is better |
| **Production basics** | Timeouts, retries, fallbacks between models, rate-limit handling, streaming UI, logging every request |
| **Cost awareness** | Token counting, cost per request/user, batch APIs for offline work |

**Build:** A RAG assistant over your own documents with hybrid search, reranking, citations and an eval suite (50+ questions) that runs in CI.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Agents** | Agent loops, planning vs reacting, workflows vs autonomous agents, memory (short-term, long-term, files), sub-agents, orchestrator-worker patterns, stopping conditions, human approval steps |
| **Model Context Protocol (MCP)** | MCP servers and clients, tools, resources and prompts, auth, connecting agents to real systems safely |
| **Agent platforms** | Claude Agent SDK, OpenAI Agents SDK, LangGraph, sandboxed code execution, computer use / browser agents |
| **Agent evals** | Task success rate, trajectory evaluation, tool-call accuracy, cost and steps per task, simulated users |
| **Security** | Prompt injection (direct and indirect), data exfiltration through tools, least-privilege tool permissions, sandboxing, output filtering, OWASP Top 10 for LLM apps |
| **Reliability** | Grounding and citation checking, self-verification, constrained decoding, guardrails, graceful degradation |
| **Observability** | Tracing prompts, tool calls and retrieval (OpenTelemetry GenAI conventions, Langfuse, Braintrust, LangSmith), dashboards for quality, cost and latency |
| **Optimisation** | Model routing/cascades, semantic caching, prompt caching, distilling to smaller models, speculative decoding awareness, latency budgets |
| **Fine-tuning** | When it beats prompting and RAG, supervised fine-tuning, LoRA/QLoRA, preference tuning (DPO), dataset curation, evaluating fine-tunes |
| **Self-hosting** | vLLM, TGI, Ollama, llama.cpp, quantisation (GGUF, AWQ, GPTQ), GPU sizing, throughput vs latency |
| **AI UX** | Streaming, showing sources and uncertainty, editable outputs, undo, human-in-the-loop review, setting user expectations |
| **Responsible AI** | Bias, privacy (PII redaction), data retention, regulations (EU AI Act), usage policies |
| **Staying current** | Reading model release notes and papers, re-running evals when new models ship |

**Build:** A production agent that completes real multi-step tasks through MCP tools, with sandboxing, injection defences, tracing, cost limits and an agent eval suite.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Prompt drafts, glue code, simple RAG setups |
| **Growing in value** | Evals, agent design, security, cost and latency engineering |
| **How to stay ahead** | Be the person who measures quality; evals are the core skill of this role |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Model APIs | Claude API, OpenAI API, Gemini API, Amazon Bedrock, Azure OpenAI, Groq, Together |
| Open models | Llama, Mistral, Qwen, DeepSeek, Gemma via Hugging Face |
| SDKs/frameworks | Anthropic SDK, Claude Agent SDK, OpenAI Agents SDK, Vercel AI SDK, LangChain, LangGraph, LlamaIndex, DSPy, Pydantic AI |
| Retrieval | pgvector, Pinecone, Qdrant, Weaviate, Chroma, Cohere Rerank, Unstructured |
| Evals/tracing | Langfuse, Braintrust, LangSmith, promptfoo, Arize Phoenix |
| Serving | vLLM, TGI, Ollama, llama.cpp |
| Protocols | Model Context Protocol (MCP) |

## ✅ You've mastered it when
- [ ] You've shipped an LLM feature with an eval suite that catches regressions before users do
- [ ] You can build an agent that uses tools reliably, explain its failure modes and defend it against prompt injection
- [ ] You can cut a feature's cost or latency in half without lowering its eval scores
