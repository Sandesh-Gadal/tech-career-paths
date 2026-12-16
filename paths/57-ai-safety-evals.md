# AI Safety and Evaluation Engineer

> Measures what AI systems can do and how they fail, and builds safeguards so they behave safely.

| | |
|---|---|
| **Builds on** | [AI Engineer](12-ai-llm-engineering.md) Intermediate or [ML Engineer](11-ml-engineering.md) |
| **Common job titles** | Evals Engineer, AI Safety Engineer, Red Teamer, Trust and Safety ML Engineer, Alignment Researcher |
| **Related paths** | [AI Research Scientist](54-ai-research-scientist.md), [Security Engineer](14-security-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Why evals matter** | Benchmarks vs real-world performance, overfitting to benchmarks |
| **Basic evals** | Test sets, exact match, rubric grading, pass/fail checks |
| **LLM failure modes** | Hallucination, sycophancy, refusals, inconsistency, bias |
| **AI risk landscape** | Misuse, accidents, security, societal risks, responsible scaling ideas |
| **Statistics** | Confidence intervals, sample sizes, variance across runs |

**Build:** An eval suite measuring hallucination on a set of factual questions, with confidence intervals.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Eval design** | Task design, grading with models vs humans, rubric calibration, avoiding contamination |
| **Red teaming** | Jailbreaks, prompt injection, adversarial testing, automated red teaming |
| **Safety guardrails** | Input/output classifiers, content moderation, policy design |
| **Agent evals** | Measuring multi-step task success, unsafe actions, sandboxed environments |
| **Bias and fairness** | Measuring disparities across groups |
| **Eval infrastructure** | Running evals at scale, dashboards, reproducibility |

**Build:** A red-teaming harness that finds and tracks jailbreaks of an app, plus classifiers that block them.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Dangerous capability evals** | Evaluating cyber, bio and autonomy risks, uplift studies |
| **Alignment** | RLHF limits, reward hacking, specification gaming, scalable oversight, deceptive behaviour |
| **Interpretability** | Probing, sparse autoencoders, circuit analysis, using interpretability for safety |
| **Model welfare and behaviour** | Character, honesty, consistency under pressure |
| **Policy and governance** | Responsible scaling policies, EU AI Act, model cards, system cards |
| **Research** | Publishing safety research, reproducible eval releases |

**Build:** A novel eval or safety technique, published openly or adopted by a lab.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Running standard benchmarks |
| **Growing in value** | Designing new evals, red teaming, alignment research |
| **How to stay ahead** | Demand is growing fast as AI becomes more capable |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Eval frameworks | Inspect (UK AISI), promptfoo, OpenAI Evals, lm-evaluation-harness, Braintrust |
| Red teaming | Garak, PyRIT |
| Learning | AI Safety Fundamentals (BlueDot), Anthropic and alignment research blogs |

## ✅ You've mastered it when
- [ ] You can measure a risky capability or failure mode convincingly, and design a safeguard that reduces it
