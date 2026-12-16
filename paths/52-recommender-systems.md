# Recommender Systems Engineer

> Builds systems that recommend content, products or people, from feeds to "you might also like".

| | |
|---|---|
| **Builds on** | [ML Engineer](11-ml-engineering.md) Intermediate |
| **Common job titles** | Recommendation Engineer, Personalisation Engineer, Ranking Engineer |
| **Related paths** | [Search](44-search-engineering.md), [Data Engineering](09-data-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Recommendation types** | Popularity-based, content-based, collaborative filtering |
| **Feedback data** | Explicit (ratings) vs implicit (clicks, views, purchases) |
| **Similarity** | Cosine similarity, item-item and user-user similarity |
| **Evaluation basics** | Precision@k, recall@k, hit rate |

**Build:** A movie recommender (MovieLens) with content-based and collaborative approaches.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Matrix factorisation** | SVD, ALS, implicit feedback models |
| **Embeddings** | Item and user embeddings, two-tower models |
| **Multi-stage systems** | Candidate generation, ranking, re-ranking |
| **Ranking metrics** | NDCG, MAP, MRR, coverage, diversity, novelty |
| **Cold start** | New users and items, content features, exploration |
| **Feature engineering** | User, item and context features |

**Build:** A two-stage recommender with retrieval via embeddings and a ranking model.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Deep recommenders** | Wide & Deep, DLRM, sequence models (SASRec, BERT4Rec), transformers for recsys |
| **Online learning** | Contextual bandits, exploration vs exploitation |
| **Real-time systems** | Streaming features, low-latency serving, ANN retrieval at scale |
| **Experimentation** | A/B tests for recommendations, long-term vs short-term metrics |
| **Responsible recommendations** | Filter bubbles, fairness, popularity bias |
| **LLMs for recommendations** | Generative retrieval, LLM re-ranking |

**Build:** A real-time personalised feed with online experiments proving lift.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Standard model implementations |
| **Growing in value** | Experimentation, business metrics, responsible ranking |
| **How to stay ahead** | LLM-powered recommendations are the new frontier |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Libraries | PyTorch, TensorFlow Recommenders, implicit, LightFM, RecBole, Merlin |
| Retrieval | FAISS, ScaNN, vector databases |
| Data | Spark, Kafka, feature stores |

## ✅ You've mastered it when
- [ ] Your recommendations measurably improve engagement in a real A/B test
