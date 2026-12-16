# MLOps Engineer

**What the role does:** Builds the infrastructure and processes for training, deploying and monitoring ML models at scale.

**Builds on:** DevOps Engineer and ML Engineer

## Core concepts
### ML lifecycle
- **ML pipelines**: data ingestion, validation, training, evaluation, deployment as automated steps
- **CI/CD/CT for ML**: continuous training, model validation gates
- **Versioning**: data (DVC), code, models, model registries
- **Feature stores**: online/offline consistency, training-serving skew

### Infrastructure
- **GPU infrastructure**: scheduling, utilisation, cost
- **Distributed compute**: Ray, Kubernetes for ML (Kubeflow)
- **Model serving platforms**: KServe, Triton, vLLM, BentoML, autoscaling, canary models
- **LLMOps**: serving large models, prompt and eval management

### Monitoring and governance
- **Model monitoring**: drift, performance, data quality
- **Reproducibility and lineage**
- **Model governance**: approvals, audit trails, model cards

## Key tools
MLflow, Kubeflow, DVC, Feast, Ray, KServe, Triton, vLLM, Airflow, Kubernetes, Evidently, SageMaker/Vertex AI

## You've mastered it when
- Models retrain, validate and deploy automatically, and you know when one degrades
