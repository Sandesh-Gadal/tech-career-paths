# Fintech / Payments Engineer

> Builds software that moves money: payments, ledgers, banking, trading and compliance.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Intermediate |
| **Common job titles** | Payments Engineer, Fintech Engineer, Ledger Engineer, Trading Systems Developer |
| **Related paths** | [Security](14-security-engineering.md), [Blockchain](20-blockchain.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Money in code** | Never use floats, integer minor units, decimal types, currencies and rounding |
| **Payment flows** | Authorisation, capture, settlement, refunds, chargebacks |
| **Payment APIs** | Stripe/Adyen/PayPal: checkout, payment intents, webhooks |
| **Idempotency** | Idempotency keys so payments never happen twice |
| **Basic compliance** | PCI DSS scope, KYC, AML concepts |

**Build:** A checkout with Stripe handling payments, refunds and webhooks idempotently.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Double-entry ledgers** | Debits and credits, accounts, journal entries, immutability, balances |
| **Reconciliation** | Matching internal records to bank/processor reports, handling mismatches |
| **Subscriptions and billing** | Proration, invoicing, dunning, tax |
| **Card networks** | Issuers, acquirers, interchange, 3-D Secure, tokenisation |
| **Bank rails** | ACH, SEPA, wires, real-time payments, ISO 20022 |
| **Fraud** | Risk rules, velocity checks, machine-learning fraud scoring |
| **Audit trails** | Event logs, traceability |

**Build:** A double-entry ledger service with automated daily reconciliation.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Correctness at scale** | Exactly-once processing, distributed transactions, consistency for money |
| **Regulation** | PSD2/open banking, SOC 2, data residency, licensing implications |
| **Payment orchestration** | Multi-processor routing, retries, failover |
| **Trading systems** | Order books, matching engines, low-latency design, FIX protocol |
| **Risk and compliance systems** | Transaction monitoring, sanctions screening |
| **Security** | HSMs, tokenisation vaults, PCI scope reduction |

**Build:** A multi-currency payments platform with a ledger, routing and full audit trail.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Integration code, reports |
| **Growing in value** | Correctness, compliance, fraud and risk reasoning |
| **How to stay ahead** | AI fraud detection and agent payments are emerging areas |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Payments | Stripe, Adyen, Braintree, PayPal |
| Banking | Plaid, open banking APIs |
| Ledgers | TigerBeetle, Postgres, Formance |
| Languages | Java, Kotlin, Go, Python, C++ (trading) |

## ✅ You've mastered it when
- [ ] Your system never loses or duplicates money, and you can prove every balance
