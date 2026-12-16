# Site Reliability Engineer (SRE)

**What the role does:** Applies software engineering to operations to keep large systems reliable, fast and efficient.

**Builds on:** DevOps Engineer and Backend Developer

## Core concepts

### Reliability targets
- **SLIs, SLOs and SLAs**: choosing indicators users care about, setting targets
- **Error budgets**: balancing reliability work against feature velocity
- **Toil reduction**: measuring and automating repetitive operational work

### Observability
- **Three pillars**: metrics, logs, traces, and how they connect
- **OpenTelemetry**: instrumentation, collectors, context propagation
- **Golden signals**: latency, traffic, errors, saturation (and RED/USE methods)
- **Alerting**: symptom-based alerts, alert fatigue, runbooks

### Incidents
- **Incident response**: on-call, roles, communication, mitigation before root cause
- **Blameless postmortems**: timelines, contributing factors, follow-up actions
- **Chaos engineering**: fault injection, game days

### Systems at scale
- **Capacity planning**: load forecasting, headroom, autoscaling
- **Distributed systems failure modes**: cascading failures, retries with backoff, circuit breakers, timeouts, load shedding
- **High availability**: redundancy, multi-zone and multi-region, failover
- **Disaster recovery**: backups, RPO/RTO, restore testing
- **Performance tuning**: profiling, kernel and network tuning
- **Release safety**: progressive rollouts, automated rollback

## Key tools
Prometheus, Grafana, OpenTelemetry, Jaeger/Tempo, Datadog/New Relic, PagerDuty, Kubernetes, Terraform, k6, Chaos Mesh/Gremlin

## You've mastered it when
- Your services have SLOs that drive real decisions
- You can lead an incident calmly and write a postmortem that prevents recurrence
