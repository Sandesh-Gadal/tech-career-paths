# AI Research Scientist / Research Engineer

> Advances the state of the art: designs new models, training methods and experiments, and publishes or ships the results.

| | |
|---|---|
| **Builds on** | [ML Engineer](11-ml-engineering.md) Intermediate, strong maths |
| **Common job titles** | Research Scientist, Research Engineer, ML Researcher, Member of Technical Staff |
| **Related paths** | [AI Safety and Evals](57-ai-safety-evals.md), [HPC](30-hpc-scientific.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Maths** | Linear algebra (eigenvalues, SVD), multivariable calculus, probability, statistics, information theory (entropy, KL divergence) |
| **Optimisation** | Gradient descent, convexity, SGD, momentum, Adam, learning rates |
| **Deep learning from scratch** | Implementing backprop, MLPs and a small Transformer by hand (micrograd, nanoGPT) |
| **Reading papers** | Structure of a paper, reproducing figures, arXiv, Papers with Code |
| **Experiment hygiene** | Baselines, random seeds, train/val/test discipline, logging |

**Build:** Reimplement a classic paper (e.g. "Attention Is All You Need") and match its key result at small scale.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Transformers in depth** | Attention variants, positional encodings (RoPE), normalisation, mixture of experts, KV cache |
| **Scaling** | Scaling laws, compute-optimal training, data quality vs quantity |
| **Training at scale** | Distributed training (data, tensor, pipeline parallelism), FSDP, mixed precision, stability tricks |
| **Post-training** | Supervised fine-tuning, RLHF, DPO, reward models, constitutional methods |
| **Evaluation** | Benchmarks and their limits, contamination, designing new evals |
| **Ablations** | Isolating what actually causes an improvement |
| **Research writing** | Writing clear papers, figures, related work |

**Build:** A small-scale research project with ablations, written up as a paper or workshop submission.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Frontier topics** | Reasoning and test-time compute, reinforcement learning for LLMs, multimodality, long context, efficient architectures (state-space models) |
| **Interpretability** | Probing, attention analysis, sparse autoencoders, circuits |
| **Research taste** | Choosing problems that matter, killing ideas early, fast iteration |
| **Large-scale infrastructure** | GPU/TPU clusters, efficient kernels (FlashAttention, Triton), profiling training runs |
| **Collaboration** | Leading research directions, reviewing papers, mentoring |

**Build:** A first-author paper at a top venue (NeurIPS, ICML, ICLR) or a result shipped in a production model.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Experiment code, literature summaries |
| **Growing in value** | Research taste, novel ideas, rigour |
| **How to stay ahead** | AI research assistants speed you up; ideas stay yours |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | PyTorch, JAX, Triton, DeepSpeed, Megatron |
| Tracking | Weights & Biases, TensorBoard |
| Learning | Andrej Karpathy's "Zero to Hero", *Deep Learning* (Goodfellow), *Understanding Deep Learning* (Prince) |

## ✅ You've mastered it when
- [ ] You can form a research hypothesis, test it rigorously and produce a result others build on
