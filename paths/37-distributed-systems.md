# Distributed Systems Engineer

> Builds the infrastructure that runs across many machines: databases, queues, storage and coordination services.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Advanced or [Systems Programmer](19-systems-programming.md) |
| **Common job titles** | Distributed Systems Engineer, Infrastructure Engineer, Storage Engineer |
| **Related paths** | [Database](22-database-engineering.md), [SRE](06-sre.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Why distributed** | Scalability, fault tolerance, latency, the fallacies of distributed computing |
| **Networking** | RPC, timeouts, partial failure, message loss and duplication |
| **Replication basics** | Primary/replica, sync vs async |
| **Partitioning basics** | Hashing, range partitioning |
| **CAP theorem** | Consistency vs availability under partitions |

**Build:** A simple replicated key-value store over the network.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Time and ordering** | Physical clocks, Lamport clocks, vector clocks, happens-before |
| **Consistency models** | Linearizability, sequential, causal, eventual, read-your-writes |
| **Replication** | Leaderless replication, quorums, read repair, anti-entropy |
| **Consensus** | Raft (leader election, log replication), Paxos basics |
| **Consistent hashing** | Virtual nodes, rebalancing |
| **Failure detection** | Heartbeats, gossip (SWIM), phi accrual |
| **Transactions** | Two-phase commit, sagas |

**Build:** Implement Raft and pass the MIT 6.5840 (6.824) lab tests.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **CRDTs** | State- and operation-based CRDTs, collaborative editing |
| **Distributed transactions** | Spanner (TrueTime), Calvin, Percolator, serializable snapshot isolation |
| **Log-based systems** | Kafka internals, replicated logs, exactly-once semantics |
| **Byzantine fault tolerance** | PBFT basics |
| **Verification** | TLA+, model checking, Jepsen testing, deterministic simulation testing |
| **Performance at scale** | Tail latency, hedged requests, load balancing algorithms |
| **Papers** | Dynamo, Bigtable, Spanner, Raft, Chubby |

**Build:** A sharded, Raft-replicated database with a TLA+ spec and fault-injection tests.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Boilerplate RPC and config code |
| **Growing in value** | Correctness reasoning, failure analysis, formal methods |
| **How to stay ahead** | Formal verification and simulation testing become more valuable as AI writes code |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Systems | etcd, ZooKeeper, Kafka, Cassandra, CockroachDB |
| Verification | TLA+, Jepsen, Maelstrom |
| Languages | Go, Rust, Java |
| Learning | *Designing Data-Intensive Applications*, MIT 6.5840, Fly.io Gossip Glomers |

## ✅ You've mastered it when
- [ ] You can build a replicated system and reason precisely about what happens in a network partition
