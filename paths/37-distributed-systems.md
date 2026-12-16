# Distributed Systems Engineer

**What the role does:** Builds the infrastructure that runs across many machines: databases, queues, storage and coordination services.

**Builds on:** Backend Developer and Systems Programmer

## Core concepts
- **Fallacies of distributed computing**: the network is unreliable
- **Time and ordering**: clocks, Lamport and vector clocks, hybrid logical clocks
- **Replication**: leader-based, multi-leader, leaderless, quorums
- **Consensus**: Paxos, Raft, leader election
- **Consistency models**: linearizability, serializability, eventual and causal consistency
- **Partitioning and sharding**: consistent hashing, rebalancing
- **Distributed transactions**: two-phase commit, sagas
- **Failure detection**: heartbeats, gossip protocols
- **Conflict resolution**: CRDTs
- **Testing distributed systems**: Jepsen, deterministic simulation, formal methods (TLA+)
- **Stream processing internals**: logs, exactly-once semantics

## Key tools
etcd, ZooKeeper, Kafka, Cassandra, CockroachDB, TLA+, Jepsen, Go/Rust/Java. Reading: *Designing Data-Intensive Applications*, the Raft paper

## You've mastered it when
- You can build a replicated key-value store and reason about what happens in a network partition
