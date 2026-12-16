# Cloud Engineer / Cloud Architect

> Designs, builds and runs systems on public cloud platforms, balancing cost, security and scale.

| | |
|---|---|
| **Builds on** | Foundations, [DevOps](05-devops.md) Beginner |
| **Common job titles** | Cloud Engineer, Cloud Architect, AWS/Azure/GCP Engineer |
| **Related paths** | [Platform](08-platform.md), [Solutions Architect](49-solutions-architect.md), [Security](14-security-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Cloud concepts** | IaaS, PaaS, SaaS, FaaS, regions, availability zones, shared responsibility model, pricing models |
| **Compute** | VMs (EC2, Azure VMs, Compute Engine), instance types, images, autoscaling groups |
| **Storage** | Object storage (S3, Blob, GCS), block storage, storage classes |
| **Networking** | VPC, subnets, route tables, internet and NAT gateways, security groups |
| **Identity** | Users, groups, roles, policies, MFA, root account protection |
| **Managed databases** | RDS/Cloud SQL, backups, multi-AZ |
| **CLI and console** | Doing everything from the CLI, not just the console |

**Build:** A static site on object storage + CDN, and a web app on VMs behind a load balancer with a managed database. Aim for an associate-level certification.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Infrastructure as Code** | Terraform, CloudFormation/Bicep, modules, environments, state |
| **Containers in the cloud** | ECS/Fargate, EKS/AKS/GKE, Cloud Run, container registries |
| **Serverless** | Lambda/Functions, API Gateway, event triggers, cold starts, limits |
| **Messaging and events** | SQS/SNS, EventBridge, Pub/Sub, Service Bus |
| **Advanced networking** | VPC peering, transit gateways, private endpoints, VPN, Direct Connect, DNS (Route 53) |
| **Security** | Least-privilege IAM, KMS encryption, secrets managers, WAF, security monitoring (GuardDuty, Defender) |
| **Monitoring** | CloudWatch/Azure Monitor/Cloud Monitoring, logs, alarms |
| **Cost** | Budgets, tagging, reserved instances, savings plans, spot |

**Build:** A serverless or container-based app fully provisioned with Terraform, with private networking and least-privilege IAM.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Well-Architected Framework** | Operational excellence, security, reliability, performance, cost, sustainability reviews |
| **Landing zones** | Multi-account/subscription structure, organisations, guardrails, service control policies |
| **High availability and DR** | Multi-region, backup and restore, pilot light, warm standby, active-active |
| **Data platforms** | Data lakes, warehouses (Redshift, BigQuery, Synapse), streaming (Kinesis) |
| **Migration** | The 6 Rs (rehost, replatform, refactor, ...), discovery, cutover planning |
| **Hybrid and multi-cloud** | Trade-offs, Anthos/Arc, egress cost, portability |
| **FinOps** | Unit economics, showback/chargeback, cost anomaly detection |
| **Governance and compliance** | Policy as code, audit logging, SOC 2, ISO 27001, HIPAA, GDPR controls |

**Build:** A documented multi-account, multi-region reference architecture with cost estimates. Aim for a professional-level certification.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Generating IaC, architecture drafts, cost reports |
| **Growing in value** | Trade-off decisions, governance, security and FinOps strategy |
| **How to stay ahead** | Learn to validate AI architectures against Well-Architected principles |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Providers | AWS, Microsoft Azure, Google Cloud |
| IaC | Terraform, CloudFormation, Bicep, Pulumi, CDK |
| Certifications | AWS SAA/SAP, Azure AZ-104/AZ-305, GCP ACE/PCA |
| Cost | Cost Explorer, Infracost, Kubecost |

## ✅ You've mastered it when
- [ ] You can design a secure, highly available, cost-aware architecture and draw it
- [ ] You can estimate its monthly bill before building it
