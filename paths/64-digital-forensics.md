# Digital Forensics and Incident Response (DFIR)

> Investigates breaches and crimes: collects evidence, reconstructs what happened and helps organisations recover.

| | |
|---|---|
| **Builds on** | [Security Engineer](14-security-engineering.md) Beginner, OS internals |
| **Common job titles** | DFIR Analyst, Incident Responder, Forensic Investigator |
| **Related paths** | [Detection/SOC](42-detection-soc.md), [Malware Analysis](63-malware-analysis.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **IR lifecycle** | Preparation, identification, containment, eradication, recovery, lessons learned |
| **Evidence handling** | Chain of custody, write blockers, hashing, order of volatility |
| **File systems** | NTFS, FAT, ext4, deleted files, timestamps (MACB) |
| **Windows artifacts** | Event logs, registry, prefetch, LNK files, browser history |
| **Disk imaging** | FTK Imager, dd |

**Build:** Investigate a forensic challenge image and write a timeline of what happened.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Memory forensics** | Volatility, processes, network connections, injected code |
| **Timeline analysis** | Super timelines (Plaso), correlating sources |
| **Linux and macOS forensics** | Logs, shell history, persistence locations |
| **Network forensics** | PCAP analysis, Zeek logs |
| **Ransomware response** | Containment, scoping, recovery, negotiation awareness |
| **Live response at scale** | Velociraptor, KAPE, EDR queries |

**Build:** A complete incident report for a simulated ransomware case, from initial access to recovery.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Cloud forensics** | Cloud logs, snapshots, identity-based attacks |
| **Mobile forensics** | iOS and Android extraction and analysis |
| **Enterprise IR leadership** | Running large incidents, legal and executive communication, regulators |
| **Legal** | Expert testimony, evidence admissibility |
| **Threat hunting** | Proactive compromise assessments |

**Build:** Lead an end-to-end enterprise incident response exercise with legal and executive reporting.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Log parsing, timeline building |
| **Growing in value** | Investigation judgment, legal rigour |
| **How to stay ahead** | AI-assisted forensics speeds triage; testimony stays human |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Disk | Autopsy, FTK, EnCase, X-Ways, KAPE |
| Memory | Volatility, MemProcFS |
| Timeline/live | Plaso, Timesketch, Velociraptor |
| Certifications | GCFA, GCFE, GCIH, CHFI |

## ✅ You've mastered it when
- [ ] You can reconstruct an attack from evidence that would hold up in court
