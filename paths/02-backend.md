# Backend Developer

**What the role does:** Builds the server-side logic, APIs and data layers that power applications.

**Builds on:** Foundations

## Core concepts

### Server programming
- **A backend language in depth**: Node.js/TypeScript, Python, Go, Java/Kotlin, C# or Rust
- **HTTP in depth**: methods, status codes, headers, caching headers, cookies, keep-alive
- **Web frameworks**: routing, middleware, request lifecycle, dependency injection
- **Async and concurrency**: thread pools, async I/O, goroutines, back-pressure

### APIs
- **REST design**: resources, versioning, pagination, idempotency, error formats
- **GraphQL**: schemas, resolvers, N+1 problem, DataLoader
- **gRPC and Protocol Buffers**: service contracts, streaming
- **Real-time**: WebSockets, Server-Sent Events, long polling
- **API documentation**: OpenAPI/Swagger, contract-first design

### Data
- **Relational databases**: schema design, normalization, joins, indexes, query plans
- **Transactions**: ACID, isolation levels, locking, optimistic concurrency
- **ORMs and query builders**: when to use them and when to write raw SQL
- **NoSQL**: document, key-value, wide-column and graph stores, and when to choose each
- **Migrations**: versioned schema changes, zero-downtime migrations
- **Caching**: Redis, cache-aside, write-through, invalidation, TTLs

### Security
- **Authentication**: sessions, JWTs, OAuth 2.0, OpenID Connect, passkeys
- **Authorization**: RBAC, ABAC, least privilege
- **OWASP Top 10**: injection, broken access control, SSRF and their defences
- **Secrets management**: environment variables, vaults, rotation
- **Rate limiting and input validation**

### Scaling and reliability
- **Message queues and events**: RabbitMQ, Kafka, SQS, pub/sub, at-least-once delivery
- **Background jobs**: workers, retries, dead-letter queues, scheduling
- **Scaling**: horizontal vs vertical, load balancing, statelessness, read replicas, sharding
- **Architecture styles**: monolith, modular monolith, microservices, serverless
- **Observability**: structured logging, metrics, tracing
- **Testing**: unit, integration with real databases, contract tests, load tests

## Key tools
Express/Fastify/NestJS, Django/FastAPI, Spring Boot, Go net/http or Gin, PostgreSQL, MySQL, MongoDB, Redis, Kafka/RabbitMQ, Docker, Postman, OpenAPI

## You've mastered it when
- You can design a secure, documented API and its database schema from requirements
- You can find and fix a slow query using its execution plan
- You can explain how your service behaves under failure and under 10x load
