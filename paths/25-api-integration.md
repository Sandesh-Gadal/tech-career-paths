# API and Integration Engineer

> Designs APIs and connects systems, SaaS products and partners so data flows between them reliably.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Beginner |
| **Common job titles** | Integration Engineer, API Engineer, Integration Developer |
| **Related paths** | [Enterprise Platforms](33-enterprise-platforms.md), [Solutions Architect](49-solutions-architect.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **REST and HTTP** | Methods, status codes, headers, JSON, pagination, query params |
| **Calling APIs** | API keys, Postman, curl, reading API docs |
| **Data formats** | JSON, XML, CSV, mapping fields between systems |
| **Webhooks** | Receiving events, exposing endpoints, testing with ngrok |
| **Automation tools** | Zapier, Make, n8n |

**Build:** Sync data between two SaaS apps (e.g. form submissions into a CRM) with error notifications.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **API design** | Resource modelling, versioning, idempotency keys, error formats (RFC 9457), filtering |
| **Specifications** | OpenAPI, JSON Schema, AsyncAPI, contract-first design, SDK generation |
| **OAuth for integrations** | Authorization code, client credentials, refresh tokens, scopes |
| **Webhook reliability** | Signature verification, retries, deduplication, ordering, replay |
| **Rate limits** | Respecting limits, backoff, quota management |
| **Other styles** | GraphQL, gRPC, SOAP for legacy systems |
| **Queues** | Decoupling integrations with queues, dead-letter queues |

**Build:** A public API with OpenAPI docs, OAuth, webhooks with signatures and a generated SDK.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **API gateways** | Kong, Apigee, AWS API Gateway: auth, throttling, transformation, analytics |
| **Enterprise integration patterns** | Message router, translator, aggregator, ESB vs event mesh |
| **iPaaS** | MuleSoft, Boomi, Workato |
| **Event-driven integration** | Kafka, CDC, event schemas and registries |
| **Data consistency** | Reconciliation jobs, sagas, eventual consistency across systems |
| **API governance** | Style guides, linting (Spectral), breaking-change detection, deprecation policies |
| **Developer experience** | Developer portals, sandboxes, API analytics |
| **Industry standards** | EDI, HL7/FHIR (health), ISO 20022 (payments) |

**Build:** An integration platform connecting several systems with monitoring, reconciliation and governance.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Mapping fields, writing connectors and API clients |
| **Growing in value** | API design, reliability, governance, designing APIs for AI agents |
| **How to stay ahead** | Learn MCP and how agents consume APIs |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Design/testing | Postman, Insomnia, Stoplight, Spectral, Pact |
| Gateways | Kong, Apigee, AWS API Gateway, Tyk |
| iPaaS | MuleSoft, Boomi, Workato, n8n, Zapier |
| Messaging | Kafka, RabbitMQ |

## ✅ You've mastered it when
- [ ] Partners can integrate from your docs alone, and integrations recover by themselves after outages
