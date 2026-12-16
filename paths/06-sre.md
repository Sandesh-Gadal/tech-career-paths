# Site Reliability Engineer (SRE)

> Applies software engineering to operations to keep large systems reliable, fast and efficient.

| | |
|---|---|
| **Builds on** | [DevOps](05-devops.md) and [Backend](02-backend.md) |
| **Common job titles** | SRE, Production Engineer, Reliability Engineer |
| **Related paths** | [Performance](32-performance-engineering.md), [Distributed Systems](37-distributed-systems.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Linux and networking troubleshooting** | `top`, `htop`, `iostat`, `vmstat`, `ss`, `tcpdump`, `dig`, `journalctl`, disk and memory pressure |
| **Coding for ops** | Python or Go scripts, automating repetitive tasks |
| **Monitoring basics** | Metrics vs logs vs traces, dashboards, uptime checks |
| **Golden signals** | Latency, traffic, errors, saturation |
| **On-call basics** | Alerts, runbooks, escalation, acknowledging and handing off |
| **Containers and cloud** | Docker, Kubernetes basics, one cloud provider |

**Build:** A monitored service with dashboards for the four golden signals and runbooks for each alert.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **SLIs, SLOs, SLAs** | Choosing user-centric SLIs, setting SLO targets, measuring over windows |
| **Error budgets** | Budget policies, burn-rate alerts (multi-window, multi-burn-rate) |
| **Observability** | OpenTelemetry instrumentation, traces, exemplars, high-cardinality data, RED and USE methods |
| **Alerting design** | Symptom-based alerts, reducing noise, severity levels |
| **Incident management** | Incident commander role, communication, mitigation first, status pages |
| **Postmortems** | Blameless format, timelines, contributing factors, tracked action items |
| **Toil** | Measuring toil, automating it away, the 50% rule |
| **Capacity planning** | Forecasting, headroom, autoscaling policies, load testing |

**Build:** SLOs with burn-rate alerts for a real service, plus a postmortem from a simulated incident.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Failure modes** | Cascading failures, retry storms, thundering herd, metastable failures, overload |
| **Resilience patterns** | Timeouts, retries with jitter, circuit breakers, load shedding, rate limiting, graceful degradation |
| **High availability** | Multi-zone and multi-region designs, failover, active-active vs active-passive |
| **Disaster recovery** | RPO/RTO, backup verification, region evacuation drills |
| **Chaos engineering** | Hypotheses, fault injection (Chaos Mesh, Gremlin), game days |
| **Release safety** | Progressive delivery, automated canary analysis, feature flags, rollback automation |
| **Performance and efficiency** | Profiling in production (continuous profiling), kernel/network tuning, cost per request |
| **Reliability culture** | Production readiness reviews, influencing product teams with SLO data |

**Build:** A multi-region service that survives a zone failure in a chaos experiment without breaking its SLO.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Alert triage, log summarisation, first-pass incident timelines |
| **Growing in value** | SLO design, deep debugging, judgment during incidents |
| **How to stay ahead** | Build AI-assisted runbooks while keeping humans in command of incidents |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Observability | Prometheus, Grafana, OpenTelemetry, Tempo/Jaeger, Loki, Datadog, Honeycomb |
| Incidents | PagerDuty, Opsgenie, incident.io, status pages |
| Chaos/load | Chaos Mesh, Gremlin, k6, Locust |
| Platform | Kubernetes, Terraform |

## ✅ You've mastered it when
- [ ] Your services have SLOs that drive real product decisions
- [ ] You can lead an incident calmly and write a postmortem that prevents a repeat
