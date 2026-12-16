# Backend Developer

> Builds the server-side logic, APIs and data layers that power applications.

| | |
|---|---|
| **Builds on** | Foundations |
| **Common job titles** | Backend Developer, Software Engineer, API Developer, Server Engineer |
| **Related paths** | [Full-Stack](03-fullstack.md), [API and Integration](25-api-integration.md), [Distributed Systems](37-distributed-systems.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **A backend language** | Node.js/TypeScript, Python, Go, Java/Kotlin or C#: syntax, packages, project structure, async basics |
| **HTTP** | Methods (GET, POST, PUT, PATCH, DELETE), status codes, headers, request body, query params, cookies |
| **A web framework** | Express/Fastify, FastAPI/Django, Gin, Spring Boot or ASP.NET: routing, handlers, middleware, request validation |
| **REST APIs** | Resource naming, CRUD endpoints, JSON responses, error responses, pagination basics |
| **SQL databases** | Tables, data types, CRUD queries, joins, primary/foreign keys, one-to-many and many-to-many |
| **Connecting to a database** | Drivers, connection strings, ORMs (Prisma, SQLAlchemy, Hibernate), migrations |
| **Auth basics** | Password hashing (bcrypt/argon2), sessions vs tokens, login/logout flow |
| **Config** | Environment variables, `.env` files, keeping secrets out of Git |
| **API testing** | Postman/curl, writing basic endpoint tests |

**Build:** A REST API for a blog or task manager with users, auth, a Postgres database and tests.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Database design** | Normalisation (1NF-3NF), indexes and when they help, composite indexes, constraints, `EXPLAIN` plans |
| **Transactions** | ACID, isolation levels, row locks, optimistic locking with versions, avoiding N+1 queries |
| **API design** | Versioning, cursor pagination, filtering/sorting, idempotency keys, consistent error format, OpenAPI docs |
| **Authentication** | JWT (access + refresh tokens), OAuth 2.0 flows, OpenID Connect, social login, MFA |
| **Authorization** | RBAC, ownership checks, middleware guards, least privilege |
| **Caching** | Redis, cache-aside, TTLs, invalidation strategies, HTTP caching (ETag, Cache-Control) |
| **Background jobs** | Queues (BullMQ, Celery, Sidekiq), workers, retries, scheduled jobs (cron) |
| **Other APIs** | GraphQL (schemas, resolvers, DataLoader), WebSockets, Server-Sent Events |
| **Security** | OWASP Top 10, SQL injection, rate limiting, input validation, CORS, secure headers |
| **Testing** | Integration tests with a real database (Testcontainers), fixtures, mocking external services |
| **Deployment** | Docker, environment config, health checks, logging, a CI pipeline |

**Build:** A multi-user SaaS backend with roles, background jobs, caching, OpenAPI docs and a Docker deployment.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Scaling** | Stateless services, horizontal scaling, load balancing, read replicas, connection pooling, partitioning, sharding |
| **Messaging** | Kafka/RabbitMQ/SQS, pub/sub, at-least-once vs exactly-once, ordering, dead-letter queues, outbox pattern |
| **Architecture** | Modular monolith vs microservices, service boundaries, event-driven design, CQRS, sagas, API gateways |
| **Reliability** | Timeouts, retries with backoff and jitter, circuit breakers, bulkheads, graceful shutdown, idempotent consumers |
| **Observability** | Structured logging, metrics (RED), distributed tracing (OpenTelemetry), SLOs |
| **Data at scale** | NoSQL modelling (DynamoDB, MongoDB, Cassandra), zero-downtime migrations, search (Elasticsearch) |
| **Performance** | Profiling, query tuning, connection and thread tuning, load testing (k6) |
| **gRPC** | Protocol Buffers, streaming, service contracts, backward compatibility |
| **Security depth** | Secrets management (Vault), mTLS, SSRF, audit logs, multi-tenancy isolation |

**Build:** An event-driven system of 2-3 services with a queue, tracing across services and a load test proving it handles 10x traffic.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | CRUD endpoints, ORM models, migrations and API docs |
| **Growing in value** | System design, data modelling, security and reliability under load |
| **How to stay ahead** | Let AI write handlers; you design schemas, failure modes and scaling |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Languages/frameworks | Node.js (NestJS, Fastify), Python (FastAPI, Django), Go, Java (Spring Boot), C# (ASP.NET Core) |
| Databases | PostgreSQL, MySQL, MongoDB, Redis, DynamoDB |
| Messaging | Kafka, RabbitMQ, SQS, BullMQ, Celery |
| API | OpenAPI/Swagger, Postman, GraphQL, gRPC |
| Ops | Docker, OpenTelemetry, Grafana, k6 |

## ✅ You've mastered it when
- [ ] You can design a secure, documented API and its schema from requirements
- [ ] You can find and fix a slow query using its execution plan
- [ ] You can explain how your service behaves when a dependency fails and under 10x load
