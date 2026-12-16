# DevOps Engineer

> Automates how software is built, tested, released and run, closing the gap between development and operations.

| | |
|---|---|
| **Builds on** | Foundations, [Linux Administration](43-linux-sysadmin.md) basics |
| **Common job titles** | DevOps Engineer, Build and Release Engineer, Infrastructure Engineer |
| **Related paths** | [SRE](06-sre.md), [Cloud](07-cloud.md), [Platform](08-platform.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Linux** | File system hierarchy, permissions, users/groups, processes, `systemd` services, package managers, SSH and keys, logs in `/var/log` |
| **Scripting** | Bash (variables, loops, conditionals, exit codes), Python for automation |
| **Networking** | IP, subnets, CIDR, ports, DNS, HTTP, firewalls, `curl`, `dig`, `netstat`/`ss` |
| **Git** | Branching strategies (trunk-based, GitFlow), tags, protected branches |
| **Docker** | Images, layers, Dockerfile best practices, volumes, networks, Compose, registries |
| **CI basics** | Pipelines, jobs, stages, triggers, running tests and builds (GitHub Actions) |
| **Web servers** | Nginx as reverse proxy, TLS certificates (Let's Encrypt) |
| **A cloud provider** | Launching VMs, storage buckets, security groups, IAM users |

**Build:** A CI pipeline that tests, builds a Docker image and deploys an app to a cloud VM behind Nginx with HTTPS.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Kubernetes** | Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, namespaces, probes, resource requests/limits, HPA |
| **Helm and Kustomize** | Charts, values, templating, overlays per environment |
| **Infrastructure as Code** | Terraform: providers, resources, variables, outputs, modules, remote state and locking, plan/apply workflow |
| **Configuration management** | Ansible playbooks, roles, inventories, idempotency |
| **CD and deployment strategies** | Rolling, blue-green, canary, rollback, environment promotion, artifact versioning |
| **Monitoring** | Prometheus metrics and exporters, Grafana dashboards, alerting rules |
| **Logging** | Centralised logs (Loki, ELK/OpenSearch), log levels, retention |
| **Secrets** | Vault, cloud secret managers, sealed secrets, rotation |
| **Cloud networking** | VPCs, public/private subnets, NAT, load balancers, DNS |

**Build:** A Terraform-provisioned Kubernetes cluster running an app via Helm, with monitoring, logging and canary deploys.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **GitOps** | Argo CD/Flux, declarative environments, drift detection, app-of-apps |
| **DevSecOps** | SAST/DAST in pipelines, image scanning (Trivy), SBOMs, signing (Cosign), SLSA, policy as code (OPA, Kyverno) |
| **Kubernetes depth** | Operators and CRDs, RBAC, network policies, pod security, autoscaling (Karpenter, KEDA), multi-cluster |
| **Service mesh** | Istio/Linkerd, mTLS, traffic splitting, retries |
| **Pipeline engineering** | Monorepo pipelines, caching, parallelism, self-hosted runners, reusable workflows |
| **Reliability** | SLOs, incident response, disaster recovery, backup and restore drills |
| **Cost** | Right-sizing, spot instances, cost allocation |
| **Metrics that matter** | DORA: deployment frequency, lead time, change failure rate, time to restore |

**Build:** A GitOps multi-environment platform with signed images, policy enforcement and automated rollback.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Writing YAML pipelines, Dockerfiles and Terraform from prompts |
| **Growing in value** | Designing safe delivery systems, debugging production, security |
| **How to stay ahead** | Treat AI output as untrusted infra code: review, test and policy-check it |

## 🧰 Key tools
| Category | Tools |
|---|---|
| CI/CD | GitHub Actions, GitLab CI, Jenkins, CircleCI, Argo CD, Flux |
| Containers | Docker, Kubernetes, Helm, Kustomize |
| IaC/config | Terraform/OpenTofu, Pulumi, Ansible, CloudFormation |
| Observability | Prometheus, Grafana, Loki, ELK |
| Security | Vault, Trivy, Cosign, OPA |

## ✅ You've mastered it when
- [ ] A commit can reach production automatically, safely and reversibly
- [ ] You can rebuild any environment from code
