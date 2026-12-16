# Cloud Security Engineer

> Secures cloud accounts, workloads, identities and data on AWS, Azure and GCP.

| | |
|---|---|
| **Builds on** | [Cloud](07-cloud.md) Intermediate, [Security Engineer](14-security-engineering.md) Beginner |
| **Common job titles** | Cloud Security Engineer, Cloud Security Architect, CSPM Engineer |
| **Related paths** | [DevSecOps](60-devsecops.md), [IAM Engineer](65-iam-engineer.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Shared responsibility** | What the provider secures vs what you secure, per service model |
| **IAM basics** | Users, roles, policies, MFA, root account lockdown, access keys |
| **Network security** | Security groups, NACLs, private subnets, bastions vs SSM |
| **Data protection** | Encryption at rest and in transit, KMS, public bucket risks |
| **Logging** | CloudTrail, Azure Activity Log, GCP Audit Logs |

**Build:** A secured cloud account baseline: MFA, no public buckets, logging on, least-privilege roles.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Least privilege** | Policy analysis, permission boundaries, access analyzers, removing unused permissions |
| **CSPM** | Misconfiguration scanning (Prowler, Security Hub, Defender for Cloud, Wiz-style tools), CIS benchmarks |
| **Threat detection** | GuardDuty, Defender, Security Command Center, alert triage |
| **Container and Kubernetes security** | EKS/AKS/GKE hardening, workload identity |
| **Secrets** | Secrets managers, rotation |
| **IaC security** | Secure Terraform modules, scanning |

**Build:** Automated CSPM with alerts and auto-remediation for the most common misconfigurations.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Multi-account security architecture** | Organisations, SCPs, guardrails, security accounts, landing zones |
| **Cloud attack paths** | IAM privilege escalation, cross-account abuse, metadata attacks, how attackers move |
| **Incident response in cloud** | Forensics, isolation, evidence collection, playbooks |
| **Data security** | DSPM, data classification, DLP |
| **Zero trust** | Identity-aware proxies, private access, workload identity federation |
| **Compliance** | SOC 2, ISO 27001, PCI, HIPAA, FedRAMP controls in cloud |

**Build:** A multi-account security architecture with guardrails, detection and tested IR playbooks.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Misconfiguration detection and fixes |
| **Growing in value** | Architecture, attack-path reasoning, IR |
| **How to stay ahead** | Learn to secure AI workloads and agent identities in cloud |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Native | AWS Security Hub, GuardDuty, IAM Access Analyzer, Defender for Cloud, Security Command Center |
| Open source | Prowler, ScoutSuite, Pacu (for testing), CloudSploit |
| Certifications | AWS Security Specialty, AZ-500, GCP Security Engineer, CCSP |

## ✅ You've mastered it when
- [ ] You can secure a multi-account cloud estate and respond to a cloud breach with confidence
