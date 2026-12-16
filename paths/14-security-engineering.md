# Security Engineer (Application and Cloud Security)

> Protects software and infrastructure by building secure systems and finding and fixing weaknesses.

| | |
|---|---|
| **Builds on** | Foundations, [Backend](02-backend.md) Beginner, networking, Linux |
| **Common job titles** | Security Engineer, AppSec Engineer, Cloud Security Engineer, DevSecOps Engineer |
| **Related paths** | [Penetration Tester](15-offensive-security.md), [Detection Engineer](42-detection-soc.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Security principles** | CIA triad, defence in depth, least privilege, attack surface, zero trust |
| **Networking for security** | TCP/IP, ports, firewalls, TLS, VPNs, Wireshark basics |
| **Linux and Windows basics** | Permissions, users, logs, services |
| **Cryptography basics** | Hashing, salting, symmetric vs asymmetric encryption, digital signatures, certificates |
| **Web vulnerabilities** | OWASP Top 10: injection, XSS, broken access control, misconfiguration |
| **Authentication** | Password storage, MFA, sessions, common auth mistakes |
| **Practice labs** | PortSwigger Web Security Academy, TryHackMe |

**Build:** Find and fix the OWASP Top 10 in a deliberately vulnerable app (Juice Shop, DVWA) and write up each fix.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Threat modelling** | STRIDE, data flow diagrams, trust boundaries, attack trees |
| **Secure code review** | Spotting injection, auth bugs, IDOR, unsafe deserialisation, SSRF in real code |
| **Security testing** | SAST (Semgrep, CodeQL), DAST (ZAP, Burp), SCA (Snyk, Dependabot), secrets scanning |
| **Identity** | OAuth 2.0, OIDC, SAML, JWT pitfalls, SSO |
| **Cloud security** | IAM misconfigurations, public buckets, security groups, CSPM tools |
| **Container security** | Image scanning, minimal images, running as non-root, Kubernetes RBAC |
| **Vulnerability management** | CVEs, CVSS, prioritising by exploitability, patch SLAs |
| **Secure SDLC** | Security requirements, shift-left, security champions |

**Build:** A CI pipeline with SAST, SCA, secrets and image scanning, plus a threat model for a real app.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Applied cryptography** | Key management (KMS, HSMs), envelope encryption, TLS internals, PKI, post-quantum migration |
| **Supply-chain security** | SBOMs, SLSA, artifact signing (Sigstore), dependency confusion |
| **Detection and response** | SIEM, detection rules, incident response, forensics basics |
| **Cloud security architecture** | Landing-zone guardrails, policy as code, network segmentation, workload identity |
| **Kubernetes security** | Pod security standards, network policies, admission control, runtime security (Falco) |
| **AI security** | Prompt injection, model supply chain, data leakage |
| **Governance, risk and compliance** | SOC 2, ISO 27001, PCI DSS, GDPR, HIPAA, risk registers |
| **Security program building** | Bug bounties, metrics, security culture |

**Build:** A secure-by-default platform blueprint, or valid bug bounty findings on real programs.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Scanning, first-pass code review, report drafting |
| **Growing in value** | Threat modelling, judging real risk, securing AI systems |
| **How to stay ahead** | Learn AI security (prompt injection, agent permissions) early |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Testing | Burp Suite, OWASP ZAP, Semgrep, CodeQL, Snyk, Trivy |
| Network | Wireshark, Nmap |
| Cloud | Prowler, ScoutSuite, cloud-native security services |
| Secrets/keys | Vault, KMS |
| Certifications | Security+, CISSP, OSCP, cloud security certs |

## ✅ You've mastered it when
- [ ] You can threat-model a system and get its riskiest issues fixed
- [ ] You can find real vulnerabilities in code review and explain the fix
