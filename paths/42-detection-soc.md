# Detection Engineer / SOC Analyst

> Watches for attacks, builds detections and responds to security incidents.

| | |
|---|---|
| **Builds on** | [Security Engineer](14-security-engineering.md) Beginner |
| **Common job titles** | SOC Analyst, Detection Engineer, Incident Responder, Threat Hunter |
| **Related paths** | [Penetration Tester](15-offensive-security.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Security fundamentals** | Common attacks (phishing, malware, brute force), indicators of compromise |
| **Logs** | Windows event logs, Linux auth logs, web server logs, firewall logs |
| **SIEM basics** | Searching logs (Splunk SPL, KQL), dashboards, alert triage |
| **Networking** | Packet analysis with Wireshark, common protocols |
| **Triage** | True vs false positives, escalation, documenting findings |

**Build:** Triage alerts in a home SIEM lab (Splunk or Elastic) with simulated attacks. Practice on Blue Team Labs or LetsDefend.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **MITRE ATT&CK** | Tactics, techniques, mapping detections to coverage |
| **Detection rules** | Sigma rules, writing queries for real techniques, tuning false positives |
| **EDR** | Endpoint telemetry, process trees, isolating hosts |
| **Incident response** | NIST lifecycle: preparation, detection, containment, eradication, recovery, lessons learned |
| **Threat intelligence** | IOCs vs TTPs, enrichment, threat feeds |
| **Forensics basics** | Memory and disk artifacts, timelines |

**Build:** A set of Sigma detections mapped to ATT&CK and tested against attack simulations (Atomic Red Team).

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Detection-as-code** | Version-controlled detections, CI testing, deployment pipelines |
| **Threat hunting** | Hypothesis-driven hunts, anomaly detection |
| **Cloud detection** | CloudTrail, Azure/GCP logs, identity attacks |
| **Digital forensics** | Memory forensics (Volatility), malware analysis, evidence handling |
| **SOAR** | Automating response playbooks |
| **Purple teaming** | Working with red teams to close gaps |

**Build:** A detection-as-code pipeline with measured ATT&CK coverage and automated response.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Alert triage, enrichment, report drafting |
| **Growing in value** | Detection engineering, threat hunting, judgment |
| **How to stay ahead** | Build AI-assisted SOC workflows and detection-as-code |

## 🧰 Key tools
| Category | Tools |
|---|---|
| SIEM | Splunk, Microsoft Sentinel, Elastic Security, Chronicle |
| Detection | Sigma, YARA, Zeek, Suricata |
| Endpoint | CrowdStrike, Microsoft Defender, Velociraptor, Sysmon |
| Testing | Atomic Red Team, Caldera |
| Certifications | Security+, CySA+, BTL1, GCIH |

## ✅ You've mastered it when
- [ ] You can detect a simulated attack early, contain it, and explain exactly what happened
