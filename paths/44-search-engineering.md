# Search and Relevance Engineer

> Builds search systems that find the right results fast: indexing, ranking and relevance tuning.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Intermediate |
| **Common job titles** | Search Engineer, Relevance Engineer, Information Retrieval Engineer |
| **Related paths** | [Recommender Systems](52-recommender-systems.md), [AI Engineer](12-ai-llm-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Inverted indexes** | Terms, postings lists, how full-text search works |
| **Text analysis** | Tokenisation, lowercasing, stemming, stop words, synonyms |
| **A search engine** | Elasticsearch/OpenSearch or Meilisearch/Typesense: indexing documents, mappings, queries |
| **Query types** | Match, phrase, boolean, filters, fuzzy matching, autocomplete |
| **Faceting** | Aggregations, filters, sorting |

**Build:** A product search with autocomplete, typo tolerance and facets.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Ranking** | TF-IDF, BM25, field boosting, function scores (recency, popularity) |
| **Relevance evaluation** | Precision, recall, MRR, NDCG, judgement lists |
| **Query understanding** | Spell correction, query expansion, intent classification |
| **Vector search** | Embeddings, ANN indexes (HNSW), hybrid search (BM25 + vectors), reciprocal rank fusion |
| **Operations** | Sharding, replicas, reindexing without downtime, aliases |
| **Analytics** | Click-through rate, zero-result queries, search logs |

**Build:** A hybrid search system with an offline evaluation set and measured NDCG gains.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Learning to rank** | Pointwise, pairwise, listwise models, LambdaMART, features |
| **Neural ranking** | Cross-encoder rerankers, dense retrievers, ColBERT |
| **Online experimentation** | Interleaving, A/B testing search changes |
| **Personalisation** | User signals in ranking |
| **Scale** | Billions of documents, latency budgets, index tuning |
| **RAG retrieval** | Retrieval quality for LLM applications |

**Build:** A learning-to-rank pipeline with click data and a reranker, proven by an online test.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Basic search setups, embeddings |
| **Growing in value** | Relevance evaluation, ranking, retrieval for AI |
| **How to stay ahead** | Retrieval quality is the backbone of RAG: a hot skill |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Engines | Elasticsearch, OpenSearch, Apache Solr, Meilisearch, Typesense, Vespa |
| Vector | pgvector, Qdrant, FAISS |
| Reading | *Relevant Search*, *Introduction to Information Retrieval* |

## ✅ You've mastered it when
- [ ] You can measure search quality and improve it with evidence
