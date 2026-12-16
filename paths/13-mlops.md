# MLOps Engineer

> Builds the infrastructure and processes for training, deploying and monitoring ML models at scale.

| | |
|---|---|
| **Builds on** | [DevOps](05-devops.md) and [ML Engineer](11-ml-engineering.md) Beginner |
| **Common job titles** | MLOps Engineer, ML Platform Engineer, ML Infrastructure Engineer |
| **Related paths** | [Data Engineering](09-data-engineering.md), [Platform](08-platform.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **ML lifecycle** | Data, training, evaluation, deployment, monitoring, retraining |
| **Packaging models** | Serialising models, Docker images, model APIs (FastAPI) |
| **Experiment tracking** | MLflow runs, parameters, metrics, artifacts |
| **Reproducibility** | Pinning dependencies, random seeds, versioning code |
| **CI for ML code** | Linting, unit tests for data and model code |

**Build:** A model served in Docker with tracked experiments and a CI pipeline.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Pipelines** | Automated training pipelines (Kubeflow, Airflow, ZenML, SageMaker Pipelines) |
| **Versioning** | Data versioning (DVC, lakeFS), model registry, promotion stages |
| **CI/CD/CT** | Continuous training, validation gates, automated deployment |
| **Feature stores** | Feast, online/offline features, training-serving skew |
| **Serving platforms** | KServe, BentoML, Triton, autoscaling, canary and shadow models |
| **Monitoring** | Data drift, prediction drift, performance monitoring (Evidently, WhyLabs) |

**Build:** A pipeline that retrains on new data, validates against the current model and deploys if better.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **GPU infrastructure** | Scheduling, sharing (MIG), utilisation, spot GPUs, cost |
| **Distributed compute** | Ray, distributed training on Kubernetes |
| **LLMOps** | Serving LLMs (vLLM, TGI), prompt versioning, eval pipelines, guardrails |
| **Platform design** | Self-service ML platform for data scientists |
| **Governance** | Lineage, model cards, approvals, audit trails, regulation (EU AI Act) |
| **Performance** | Batching, caching, model compression in serving |

**Build:** A multi-tenant ML platform with GPU scheduling and self-service training and deployment.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Pipeline templates, serving configs, monitoring setup |
| **Growing in value** | GPU efficiency, LLM serving, governance and reliability |
| **How to stay ahead** | Specialise in LLMOps: serving, evals and cost at scale |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Tracking/registry | MLflow, Weights & Biases |
| Pipelines | Kubeflow, Airflow, ZenML, Metaflow |
| Serving | KServe, BentoML, Triton, vLLM, Ray Serve |
| Data/features | DVC, lakeFS, Feast |
| Monitoring | Evidently, WhyLabs, Arize |

## ✅ You've mastered it when
- [ ] Models retrain, validate and deploy automatically, and you know when one degrades
