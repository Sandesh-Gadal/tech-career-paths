# Systems Programmer

> Builds low-level software like operating systems, runtimes, databases, networking stacks and infrastructure.

| | |
|---|---|
| **Builds on** | Foundations Advanced |
| **Common job titles** | Systems Engineer, Kernel Engineer, Infrastructure Software Engineer |
| **Related paths** | [Compilers](28-compilers.md), [Distributed Systems](37-distributed-systems.md), [Performance](32-performance-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **C** | Pointers, manual memory (`malloc`/`free`), structs, the preprocessor, Makefiles |
| **A modern systems language** | Rust (ownership, borrowing, lifetimes, `Result`) or modern C++ (RAII, smart pointers) |
| **OS concepts** | Processes, threads, system calls, file descriptors, signals |
| **Unix tools** | `strace`, `ltrace`, `gdb`, `valgrind`, `man` pages |
| **Memory** | Stack vs heap, alignment, memory leaks, use-after-free |

**Build:** A Unix shell with pipes, redirection and background jobs.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Virtual memory** | Paging, page tables, TLB, `mmap`, copy-on-write |
| **Concurrency** | pthreads, mutexes, condition variables, atomics, thread pools |
| **Networking** | Sockets, non-blocking I/O, `epoll`/`kqueue`, writing an HTTP server |
| **File systems** | Inodes, journaling, buffering, `fsync` |
| **Allocators** | Arena, slab and pool allocators, writing `malloc` |
| **Tooling** | Sanitizers (ASan, TSan, UBSan), fuzzing (libFuzzer, AFL), profilers |
| **Linking** | Object files, static vs dynamic libraries, ELF, symbols, ABIs |

**Build:** A multi-threaded, event-driven HTTP server, and your own memory allocator.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Kernel development** | Linux kernel modules, schedulers, drivers, writing a toy OS (xv6, OSDev) |
| **Lock-free programming** | Memory ordering (acquire/release, seq_cst), CAS, ABA problem, lock-free queues |
| **CPU performance** | Cache lines, false sharing, branch prediction, SIMD, NUMA |
| **Modern I/O** | `io_uring`, zero-copy, kernel bypass (DPDK) |
| **eBPF** | Tracing, observability, networking programs |
| **Storage engines** | B-trees, LSM trees, write-ahead logs, buffer pools |
| **Virtualisation and containers** | Namespaces, cgroups, hypervisors, KVM |

**Build:** A toy OS kernel that boots, or a key-value store with a WAL and an LSM tree.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Boilerplate and simple data structures |
| **Growing in value** | Performance reasoning, memory safety, concurrency correctness |
| **How to stay ahead** | Deep understanding of how machines work becomes rarer and more valuable |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Languages | C, C++, Rust, Zig, assembly |
| Debugging | GDB, LLDB, Valgrind, sanitizers, rr |
| Performance | perf, flame graphs, bpftrace |
| Emulation | QEMU |
| Reading | *Operating Systems: Three Easy Pieces*, *Computer Systems: A Programmer's Perspective* |

## ✅ You've mastered it when
- [ ] You can write a kernel, shell or storage engine and explain every layer
