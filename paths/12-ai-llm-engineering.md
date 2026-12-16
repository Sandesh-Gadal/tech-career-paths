# AI Engineer (LLM Applications and Agents)

> Builds products on top of large language models and other foundation models: chat, retrieval, agents and automation.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) or [Full-Stack](03-fullstack.md) Intermediate |
| **Common job titles** | AI Engineer, LLM Engineer, Applied AI Engineer, Agent Engineer |
| **Related paths** | [ML Engineer](11-ml-engineering.md), [Search](44-search-engineering.md), [Developer Tools](38-developer-tools.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **How LLMs work** | Tokens, context windows, next-token prediction, pre-training vs fine-tuning, temperature, hallucination |
| **LLM APIs** | Messages format, system prompts, roles, streaming responses, API keys, rate limits, pricing per token |
| **Prompting** | Clear instructions, examples (few-shot), roles, step-by-step reasoning, output formats |
| **Structured output** | JSON output, schemas, validating responses |
| **Model selection** | Capability vs speed vs cost, hosted vs open-weight models |
| **Simple apps** | A chatbot with conversation history, summarisation, extraction |

**Build:** A chat app with streaming responses and a system prompt for a specific task.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Embeddings** | Semantic similarity, cosine distance, embedding models |
| **RAG** | Chunking strategies, embedding, vector search, hybrid search (BM25 + vectors), reranking, citations |
| **Vector databases** | pgvector, Pinecone, Qdrant, Weaviate, metadata filtering |
| **Tool use** | Function/tool calling, tool schemas, executing tools, returning results |
| **Context engineering** | What goes into context, long-context strategies, prompt caching, summarising history |
| **Evals** | Test datasets, assertions, LLM-as-judge, regression testing for prompt changes |
| **Multimodal** | Images, PDFs, audio transcription, speech output |
| **Frameworks** | Anthropic/OpenAI SDKs, Vercel AI SDK, LangChain/LlamaIndex, and when to skip frameworks |

**Build:** A RAG app over your own documents with citations and an eval suite measuring answer quality.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Agents** | Agent loops, planning, memory, multi-step tool use, sub-agents, multi-agent orchestration, stopping conditions |
| **Model Context Protocol (MCP)** | Building MCP servers, tools, resources, connecting agents to systems |
| **Agent SDKs** | Claude Agent SDK and similar, sandboxed execution, computer use |
| **Security** | Prompt injection, data exfiltration, tool permissions, output filtering, guardrails |
| **Reliability** | Hallucination mitigation, grounding, self-verification, fallbacks, retries |
| **Observability** | Tracing prompts and tool calls, cost and latency dashboards (Langfuse, Braintrust) |
| **Optimisation** | Model routing, caching, batching, smaller models, latency budgets |
| **Fine-tuning** | When it beats prompting, LoRA/QLoRA, preference tuning, distillation |
| **Self-hosting** | vLLM, quantised models, GPU serving |
| **AI UX** | Streaming, showing uncertainty, human-in-the-loop approval, undo |

**Build:** An agent that completes real multi-step tasks with tools and MCP, with evals, tracing and injection defences.

## 🧰 Key tools
| Category | Tools |
|---|---|
| Model APIs | Claude API, OpenAI API, Gemini API, open-weight models (Llama, Mistral, Qwen) |
| SDKs | Anthropic SDK, Claude Agent SDK, Vercel AI SDK, LangChain, LlamaIndex |
| Retrieval | pgvector, Pinecone, Qdrant, Weaviate, Cohere Rerank |
| Evals/tracing | Langfuse, Braintrust, promptfoo |
| Serving | vLLM, Ollama, Hugging Face |

## ✅ You've mastered it when
- [ ] You've shipped an LLM feature with an eval suite that catches regressions
- [ ] You can build an agent that uses tools reliably and explain its failure modes
