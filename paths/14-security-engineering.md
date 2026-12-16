# Security Engineer (Application and Cloud Security)

**What the role does:** Protects software and infrastructure by building secure systems and finding and fixing weaknesses.

**Builds on:** Backend Developer, networking and Linux

## Core concepts

### Security fundamentals
- **CIA triad**: confidentiality, integrity, availability
- **Threat modelling**: STRIDE, attack trees, trust boundaries
- **Cryptography**: hashing, symmetric and asymmetric encryption, signatures, PKI, TLS, key management
- **Identity**: authentication, MFA, OAuth/OIDC, SAML, zero trust

### Application security
- **OWASP Top 10 and API Security Top 10**: injection, XSS, broken auth and access control, SSRF, deserialization
- **Secure code review**
- **Testing**: SAST, DAST, SCA, fuzzing
- **Secure SDLC**: security requirements, shift-left, security champions
- **Supply-chain security**: dependency risk, SBOMs, signed builds (SLSA, Sigstore)

### Infrastructure and cloud security
- **Network security**: firewalls, segmentation, VPNs, IDS/IPS
- **Cloud security**: IAM misconfigurations, CSPM, container and Kubernetes security
- **Secrets management**
- **Hardening**: CIS benchmarks, patching

### Detection and response
- **Logging and SIEM**: detection rules, correlation
- **Incident response**: containment, forensics basics, lessons learned
- **Vulnerability management**: CVEs, CVSS, prioritisation

### Governance
- **Compliance frameworks**: SOC 2, ISO 27001, PCI DSS, GDPR, HIPAA
- **Risk assessment**

## Key tools
Burp Suite, OWASP ZAP, Semgrep, CodeQL, Snyk/Dependabot, Trivy, Wireshark, Nmap, Vault, SIEMs (Splunk, Elastic), cloud security tools

## You've mastered it when
- You can threat-model a system and get its riskiest issues fixed
- You can find real vulnerabilities in code review and explain the fix
