# Platform Engineer

> Builds internal developer platforms so product teams can ship without fighting infrastructure.

| | |
|---|---|
| **Builds on** | [DevOps](05-devops.md) and [Cloud](07-cloud.md) |
| **Common job titles** | Platform Engineer, Developer Platform Engineer, Infrastructure Engineer |
| **Related paths** | [Developer Tools](38-developer-tools.md), [SRE](06-sre.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **DevOps foundations** | CI/CD, Docker, Kubernetes basics, Terraform basics |
| **Developer workflows** | How teams build, test, deploy and debug, and where they lose time |
| **Templates** | Service templates and scaffolding (cookiecutter, Yeoman) |
| **Documentation** | Writing clear internal docs and getting-started guides |

**Build:** A service template that gives a new repo CI, a Dockerfile and a deploy pipeline in one command.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Platform as a product** | Developer personas, surveys, roadmaps, adoption metrics, treating developers as customers |
| **Golden paths** | Opinionated, supported ways to build common service types |
| **Internal developer portals** | Backstage: software catalog, templates, TechDocs, plugins |
| **Kubernetes as a platform** | Multi-tenancy, namespaces per team, quotas, RBAC |
| **Self-service infrastructure** | Terraform modules, Crossplane compositions, platform APIs instead of tickets |
| **Ephemeral environments** | Preview environments per pull request |
| **Secrets and config delivery** | External Secrets, Vault, config per environment |

**Build:** A Backstage portal where a developer can create a service, get infrastructure and deploy, without help.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Platform architecture** | Control planes, Kubernetes operators, CRDs, reconciliation loops |
| **Policy as code** | OPA/Gatekeeper, Kyverno, guardrails over gates |
| **Developer experience metrics** | DORA, SPACE, DevEx framework, cognitive load |
| **Platform reliability** | SLOs for the platform itself, upgrade strategies, multi-cluster fleets |
| **Cost visibility** | Per-team and per-service cost reporting |
| **Large migrations** | Moving hundreds of services to new tooling, codemods, deprecation |
| **Team Topologies** | Platform team interaction modes, thinnest viable platform |

**Build:** An operator-based platform API (e.g. `kind: Database`) that provisions real cloud resources safely.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Template and scaffolding code, docs for golden paths |
| **Growing in value** | Developer experience design, platform APIs, adoption |
| **How to stay ahead** | Add AI agents and MCP servers to your platform as first-class tools |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Portals | Backstage, Port, Cortex |
| Infrastructure | Kubernetes, Crossplane, Terraform, Argo CD |
| Policy | OPA, Kyverno |
| Mesh/secrets | Istio, Linkerd, Vault, External Secrets |

## ✅ You've mastered it when
- [ ] A new team can go from zero to a production service in hours, without asking you
