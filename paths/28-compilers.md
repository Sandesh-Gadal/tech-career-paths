# Compiler / Programming Language Engineer

> Builds compilers, interpreters, language runtimes and language tooling.

| | |
|---|---|
| **Builds on** | [Systems Programmer](19-systems-programming.md) Beginner |
| **Common job titles** | Compiler Engineer, Language Engineer, Runtime Engineer, Toolchain Engineer |
| **Related paths** | [Developer Tools](38-developer-tools.md), [Performance](32-performance-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Pipeline overview** | Lexing, parsing, semantic analysis, IR, optimisation, code generation |
| **Lexing** | Tokens, regular expressions, finite automata |
| **Parsing** | Grammars (BNF), recursive descent, operator precedence (Pratt parsing) |
| **ASTs** | Building and walking syntax trees, visitor pattern |
| **Tree-walking interpreters** | Evaluating expressions, variables, scopes, functions |

**Build:** A tree-walking interpreter for a small language (follow *Crafting Interpreters*).

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Bytecode VMs** | Stack-based vs register VMs, instruction design, dispatch |
| **Semantic analysis** | Symbol tables, name resolution, type checking |
| **Type systems** | Static vs dynamic, type inference (Hindley-Milner), generics, subtyping |
| **Memory management** | Reference counting, mark-and-sweep, generational GC |
| **Code generation** | Targeting x86/ARM assembly or LLVM IR, calling conventions |
| **Language tooling** | Language Server Protocol, formatters, linters, syntax highlighting (tree-sitter) |

**Build:** A compiler for your language that emits LLVM IR or WebAssembly, plus a language server.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **IR and SSA** | Control-flow graphs, SSA form, dominators, phi nodes |
| **Optimisation** | Constant propagation, inlining, dead code elimination, loop optimisations, escape analysis |
| **Register allocation** | Graph colouring, linear scan |
| **JIT compilation** | Tracing vs method JITs, deoptimisation, inline caches |
| **Advanced GC** | Concurrent and incremental collectors |
| **MLIR and ML compilers** | Compiling for GPUs and accelerators |
| **PL theory** | Lambda calculus, operational semantics, formal verification |

**Build:** Contribute to LLVM, a major language runtime, or build an optimising compiler.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Parser and boilerplate generation |
| **Growing in value** | Optimisation, type systems, ML compilers |
| **How to stay ahead** | ML compilers (MLIR, GPU kernels) are a fast-growing niche |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | LLVM, MLIR, GCC, Cranelift |
| Parsing | ANTLR, tree-sitter, lalrpop |
| Languages | C++, Rust, OCaml, Haskell |
| Reading | *Crafting Interpreters*, *Engineering a Compiler*, *Types and Programming Languages* |

## ✅ You've mastered it when
- [ ] You've built a working language with a parser, type checker and optimising code generator
