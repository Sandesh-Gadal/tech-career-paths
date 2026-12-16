# Database Engineer / DBA

> Designs, tunes, secures and keeps databases available.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Beginner |
| **Common job titles** | Database Administrator, Database Engineer, Database Reliability Engineer |
| **Related paths** | [Data Engineering](09-data-engineering.md), [Distributed Systems](37-distributed-systems.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **SQL** | DDL and DML, joins, aggregations, subqueries, views |
| **Relational design** | Keys, constraints, normalisation (1NF-3NF), ER diagrams |
| **A database** | Install and run PostgreSQL or MySQL, users, roles, privileges |
| **Indexes** | B-tree indexes, when they help and hurt |
| **Backups** | Logical dumps (`pg_dump`, `mysqldump`) and restores |

**Build:** A normalised schema for a real domain with indexes, roles and a tested backup-restore.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Query optimisation** | `EXPLAIN ANALYZE`, scans vs seeks, join algorithms, statistics, rewriting queries |
| **Index types** | Composite, covering, partial, GIN, GiST, BRIN, hash |
| **Advanced SQL** | Window functions, CTEs, recursive queries, stored procedures, triggers |
| **Transactions** | ACID, isolation levels, MVCC, locking, deadlocks |
| **Replication** | Primary/replica, streaming replication, replication lag, read scaling |
| **High availability** | Failover (Patroni), connection pooling (PgBouncer, ProxySQL) |
| **Backup and recovery** | Physical backups, point-in-time recovery, WAL archiving, RPO/RTO |
| **Monitoring** | Slow query logs, `pg_stat_statements`, bloat, vacuum, connection counts |
| **Managed databases** | RDS, Cloud SQL, Aurora, their limits |

**Build:** An HA Postgres cluster with automatic failover, PITR and a slow-query fix you measured.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Internals** | Pages, buffer pools, WAL, checkpoints, vacuum and autovacuum tuning, query planner |
| **Scaling** | Partitioning, sharding (Citus, Vitess), logical replication, multi-region |
| **Distributed SQL** | CockroachDB, Spanner, YugabyteDB, consensus-based replication |
| **NoSQL** | MongoDB, Cassandra, DynamoDB: modelling for access patterns, consistency trade-offs |
| **Specialised databases** | Time-series, graph (Neo4j), columnar (ClickHouse), vector |
| **Zero-downtime operations** | Online schema changes (gh-ost, pg_repack), major version upgrades |
| **Security** | Encryption at rest/in transit, row-level security, auditing, data masking |
| **Capacity planning** | Growth forecasting, hardware and storage tuning |

**Build:** A sharded or distributed database setup with a zero-downtime migration and DR runbook.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Query writing, index suggestions, routine admin |
| **Growing in value** | Architecture, performance at scale, recovery and data safety |
| **How to stay ahead** | Use AI tuning advisors; own correctness, backups and migrations |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Relational | PostgreSQL, MySQL, SQL Server, Oracle |
| NoSQL | MongoDB, Cassandra, DynamoDB, Redis |
| Operations | Patroni, PgBouncer, pgBackRest, Percona Toolkit, gh-ost |
| Distributed | CockroachDB, Vitess, Citus, YugabyteDB |

## ✅ You've mastered it when
- [ ] You can recover from failure within RPO/RTO and make the slowest queries fast
