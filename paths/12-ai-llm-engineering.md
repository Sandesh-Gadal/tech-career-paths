# AI Engineer (LLM Applications and Agents)

**What the role does:** Builds products on top of large language models and other foundation models: chat, retrieval, agents and automation.

**Builds on:** Backend Developer or Full-Stack Developer; ML Engineer basics help

## Core concepts

### Model fundamentals
- **How LLMs work**: tokens, context windows, Transformers, pre-training vs fine-tuning, sampling (temperature, top-p)
- **Model selection**: capability vs cost vs latency, open-weight vs hosted models
- **Embeddings**: semantic similarity, vector representations

### Building with models
- **Prompt and context engineering**: system prompts, examples, structured outputs, managing what goes into context
- **LLM APIs**: messages, streaming, tool/function calling, prompt caching, batching
- **Retrieval-augmented generation (RAG)**: chunking, embedding, vector search, hybrid search, reranking
- **Vector databases**: pgvector, Pinecone, Weaviate, Qdrant
- **Agents**: tool use loops, planning, memory, multi-agent orchestration, the Model Context Protocol (MCP)
- **Multimodal**: images, documents, audio and speech

### Quality and safety
- **Evaluations (evals)**: test sets, LLM-as-judge, regression testing for prompts
- **Hallucination reduction**: grounding, citations, verification
- **Guardrails and security**: prompt injection, data leakage, output filtering
- **Observability**: tracing prompts, tool calls, cost and latency

### Production
- **Cost and latency optimisation**: caching, smaller models, routing
- **Fine-tuning and adaptation**: when it beats prompting, LoRA
- **UX for AI**: streaming, uncertainty, human in the loop

## Key tools
Claude, OpenAI and Gemini APIs, Anthropic/OpenAI SDKs, Claude Agent SDK, MCP, LangChain/LlamaIndex, Vercel AI SDK, vector databases, Hugging Face, eval and tracing tools (Langfuse, Braintrust)

## You've mastered it when
- You've shipped an LLM feature with an eval suite that catches regressions
- You can build an agent that uses tools reliably and explain its failure modes
