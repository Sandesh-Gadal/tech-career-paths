# DevSecOps Engineer

> Builds security into every step of how software is built and shipped, automating it in pipelines so it's fast and consistent.

| | |
|---|---|
| **Builds on** | [DevOps](05-devops.md) Intermediate, [Security Engineer](14-security-engineering.md) Beginner |
| **Common job titles** | DevSecOps Engineer, Product Security Engineer, Security Automation Engineer |
| **Related paths** | [Cloud Security](61-cloud-security.md), [Platform](08-platform.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Shift-left mindset** | Finding issues early, developer-friendly security, shared responsibility |
| **CI/CD security basics** | Pipeline stages, where to add security checks |
| **Secrets** | Never committing secrets, secret scanning (Gitleaks, GitHub secret scanning), secret managers |
| **Dependency scanning** | SCA tools (Dependabot, Snyk), CVEs, updating safely |
| **Container basics** | Minimal base images, non-root containers, image scanning (Trivy) |
| **OWASP Top 10** | The common web vulnerabilities developers introduce |

**Build:** A pipeline that blocks merges with leaked secrets, critical vulnerable dependencies or vulnerable images.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **SAST** | Semgrep, CodeQL, writing custom rules, triaging false positives |
| **DAST** | OWASP ZAP, Burp in pipelines, authenticated scanning |
| **IaC security** | Scanning Terraform and Kubernetes manifests (Checkov, tfsec, KICS) |
| **Kubernetes security** | RBAC, pod security standards, network policies, admission control |
| **Policy as code** | OPA/Rego, Kyverno, Conftest |
| **Threat modelling in sprints** | Lightweight threat modelling for new features |
| **Vulnerability management** | Prioritising by reachability and exploitability (EPSS, KEV), SLAs |

**Build:** A full security pipeline with SAST, DAST, IaC scanning and policy gates, with low false positives.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Software supply chain** | SBOMs (CycloneDX, SPDX), SLSA levels, signing and verifying artifacts (Sigstore/Cosign), provenance, dependency confusion |
| **Runtime security** | Falco, eBPF-based detection, admission and runtime policies |
| **Secure platforms** | Golden images, hardened base templates, paved roads |
| **Security metrics** | Mean time to remediate, vulnerability debt, coverage |
| **Security champions** | Training developers, building a security culture |
| **Compliance automation** | Continuous evidence for SOC 2, ISO 27001 |

**Build:** A signed, SLSA-compliant build pipeline with verified provenance enforced at deploy time.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Scanner setup, policy drafts |
| **Growing in value** | Supply-chain security, securing AI-generated code |
| **How to stay ahead** | AI writes more code than ever: securing that flow is the job |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Code | Semgrep, CodeQL, SonarQube, Snyk, Dependabot, Gitleaks |
| Containers/IaC | Trivy, Grype, Checkov, tfsec, KICS |
| Policy | OPA, Kyverno, Conftest |
| Supply chain | Cosign, Syft, in-toto, SLSA |
| Runtime | Falco, Tetragon |

## ✅ You've mastered it when
- [ ] Teams ship fast and securely because of the guardrails you built, not despite them
