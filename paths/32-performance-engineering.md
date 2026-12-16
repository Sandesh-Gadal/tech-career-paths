# Performance Engineer

> Measures and improves the speed, efficiency and scalability of software across the stack.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Intermediate |
| **Common job titles** | Performance Engineer, Performance Test Engineer, Efficiency Engineer |
| **Related paths** | [SRE](06-sre.md), [Systems Programmer](19-systems-programming.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Metrics** | Latency, throughput, percentiles (p50/p95/p99), error rate, utilisation |
| **Load testing** | k6/JMeter/Locust scripts, ramp-up, think time, virtual users |
| **Profiling basics** | CPU and memory profilers in your language |
| **Frontend performance** | Lighthouse, Core Web Vitals |
| **Benchmarking** | Warm-up, repeatability, comparing runs fairly |

**Build:** A load test that finds the breaking point of a web app, with a written report.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Profiling** | Flame graphs, sampling vs instrumentation, allocation profiling, async profiling |
| **Database performance** | Query plans, indexing, N+1, connection pools |
| **Caching** | Where to cache, hit rates, cache stampedes |
| **Concurrency** | Lock contention, thread pool sizing, async bottlenecks |
| **Garbage collection** | GC types and tuning (JVM, .NET, Go) |
| **APM** | Distributed tracing to find slow spans |
| **Workload modelling** | Realistic traffic mixes from production data |

**Build:** Cut a real service's p99 latency in half with profiling evidence for each change.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Queueing theory** | Little's Law, utilisation vs latency curve, Universal Scalability Law |
| **CPU microarchitecture** | Caches, branch prediction, SIMD, hardware counters (`perf stat`) |
| **Linux performance** | USE method, eBPF tools, kernel tuning, I/O schedulers |
| **Continuous performance** | Regression detection in CI, continuous profiling in production |
| **Capacity planning** | Modelling growth, cost per request |
| **Network performance** | TCP tuning, HTTP/2 and HTTP/3, compression |

**Build:** A CI performance regression gate, and a capacity model that predicts real behaviour.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Load-test scripts, profile summaries |
| **Growing in value** | Finding real bottlenecks, capacity reasoning |
| **How to stay ahead** | AI inference cost is the new big performance problem to master |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Load | k6, JMeter, Gatling, Locust |
| Profiling | perf, flame graphs, async-profiler, pprof, py-spy, Pyroscope |
| APM | Datadog, New Relic, Grafana Tempo |
| Frontend | Lighthouse, WebPageTest |
| Reading | *Systems Performance* (Brendan Gregg) |

## ✅ You've mastered it when
- [ ] You can find the real bottleneck with data, fix it, and prove the improvement
