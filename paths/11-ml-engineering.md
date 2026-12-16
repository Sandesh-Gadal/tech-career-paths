# Machine Learning Engineer

> Builds, trains and deploys machine learning models as reliable production systems.

| | |
|---|---|
| **Builds on** | Foundations, [Data Science](10-data-science.md) Intermediate, Python |
| **Common job titles** | ML Engineer, Applied Scientist, Deep Learning Engineer |
| **Related paths** | [AI Engineer](12-ai-llm-engineering.md), [MLOps](13-mlops.md), [Computer Vision](39-computer-vision.md), [Recommender Systems](52-recommender-systems.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Maths** | Vectors, matrices, dot products, derivatives, chain rule, probability basics |
| **Python stack** | NumPy, pandas, matplotlib, Jupyter |
| **ML workflow** | Problem framing, data splits, training, evaluation, iteration |
| **Classical algorithms** | Linear/logistic regression, k-NN, decision trees, random forests, SVMs, k-means |
| **scikit-learn** | Pipelines, preprocessing, cross-validation, grid search |
| **Evaluation** | Metrics per task, bias-variance trade-off, overfitting and underfitting |

**Build:** An end-to-end classifier on a tabular dataset, with proper validation and a report.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Deep learning** | Neurons, layers, activation functions, loss functions, backpropagation, gradient descent, SGD/Adam |
| **PyTorch** | Tensors, autograd, `nn.Module`, Dataset/DataLoader, training loops, GPU usage |
| **Architectures** | CNNs (vision), RNNs/LSTMs (sequences), Transformers and attention, embeddings |
| **Training techniques** | Regularisation, dropout, batch norm, learning-rate schedules, early stopping, data augmentation |
| **Transfer learning** | Pretrained models, fine-tuning, Hugging Face Transformers |
| **Gradient boosting** | XGBoost, LightGBM, CatBoost for tabular data |
| **Experiment tracking** | MLflow/Weights & Biases, versioning data and models |
| **Serving basics** | Wrapping a model in an API (FastAPI), Docker, batch vs real-time inference |

**Build:** Fine-tune a pretrained model for a custom task and serve it behind an API.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Large-scale training** | Distributed data/model/pipeline parallelism, FSDP/DeepSpeed, mixed precision, gradient checkpointing |
| **Inference optimisation** | Quantisation, pruning, distillation, ONNX, TensorRT, batching, latency budgets |
| **Production ML systems** | Feature stores, training-serving skew, online vs offline metrics, shadow deployments |
| **Monitoring** | Data drift, concept drift, performance decay, retraining triggers |
| **Generative models** | LLMs, diffusion models, VAEs, GANs |
| **Reinforcement learning** | MDPs, Q-learning, policy gradients, RLHF basics |
| **Responsible ML** | Fairness metrics, bias mitigation, explainability, model cards |
| **Research to production** | Reading papers, reproducing results, ablations |

**Build:** A production model with monitoring, automated retraining and an optimised low-latency serving path.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Baseline models, training scripts, hyperparameter search |
| **Growing in value** | Problem framing, data quality, evaluation and production reliability |
| **How to stay ahead** | Know when a foundation model beats a custom one, and prove it with evals |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | PyTorch, TensorFlow/Keras, JAX, scikit-learn, XGBoost, LightGBM |
| Ecosystem | Hugging Face, Ray, ONNX, TensorRT |
| Tracking | MLflow, Weights & Biases |
| Compute | CUDA, cloud GPUs, Colab, SageMaker, Vertex AI |

## ✅ You've mastered it when
- [ ] You can take a model from notebook to a monitored, low-latency production service
- [ ] You can diagnose why a model performs worse in production than in training
