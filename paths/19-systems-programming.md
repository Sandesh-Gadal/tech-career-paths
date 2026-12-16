# Systems Programmer

**What the role does:** Builds low-level software like operating systems, runtimes, databases, networking stacks and developer infrastructure.

**Builds on:** Foundations, deep CS

## Core concepts
- **Systems languages**: C, C++, Rust (ownership, borrowing, lifetimes), Zig
- **Memory management**: allocators, alignment, memory safety, smart pointers
- **Operating system internals**: kernels, scheduling, virtual memory, paging, system calls, file systems
- **Concurrency at a low level**: atomics, memory ordering, lock-free data structures
- **Networking stacks**: sockets, epoll/kqueue/io_uring, zero-copy
- **CPU architecture**: pipelines, branch prediction, SIMD, cache lines, NUMA
- **Performance engineering**: profiling (perf, flame graphs), benchmarking
- **Linkers, loaders and ABIs**: static vs dynamic linking, calling conventions
- **Storage engines**: B-trees, LSM trees, write-ahead logs
- **Virtualisation and containers internals**: namespaces, cgroups, hypervisors
- **Kernel modules and eBPF**
- **Debugging**: GDB, LLDB, Valgrind, sanitizers

## Key tools
GCC/Clang, Rust/Cargo, GDB/LLDB, perf, Valgrind, sanitizers, strace, eBPF tools, QEMU

## You've mastered it when
- You can write a small OS kernel, shell or database and explain every layer
