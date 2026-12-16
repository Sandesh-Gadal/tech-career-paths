# Developer Tools Engineer

> Builds the tools other developers use: build systems, CLIs, IDE extensions, SDKs and CI infrastructure.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Intermediate |
| **Common job titles** | Developer Tools Engineer, Developer Productivity Engineer, Build Engineer, SDK Engineer |
| **Related paths** | [Platform](08-platform.md), [Compilers](28-compilers.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **CLI design** | Argument parsing, subcommands, help text, exit codes, stdout vs stderr, config files |
| **Scripting and automation** | Git hooks, Makefiles, task runners |
| **Packaging** | Publishing to npm/PyPI/crates.io, semantic versioning |
| **Developer empathy** | Watching how developers work and where they get stuck |

**Build:** A published CLI tool with good help text, tests and releases.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Build systems** | Dependency graphs, incremental builds, caching, Turborepo, Nx, Gradle |
| **Static analysis** | ASTs, writing lint rules (ESLint, Ruff), codemods (jscodeshift) |
| **Editor extensions** | VS Code extension API, Language Server Protocol |
| **SDK design** | Ergonomic APIs, error messages, generated clients, versioning |
| **CI tooling** | Reusable workflows, caching, test selection |

**Build:** A VS Code extension or lint plugin with a custom rule and auto-fix.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Hermetic builds** | Bazel/Buck2, remote caching, remote execution |
| **Monorepos at scale** | Code ownership, affected-target detection, large-scale refactors |
| **Fast tooling** | Writing tools in Rust/Go (SWC, esbuild, Ruff style), parallelism |
| **Productivity measurement** | Build times, CI wait times, DevEx surveys |
| **AI developer tools** | Code completion, coding agents, MCP servers, evaluating AI tools |

**Build:** A build or CI improvement that measurably cuts developer wait time across a team.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Lint rules, CLI boilerplate, codemods |
| **Growing in value** | Developer experience, AI-native tools, agent integrations |
| **How to stay ahead** | Build tools and MCP servers that AI agents use |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Build | Bazel, Buck2, Nx, Turborepo, Gradle |
| Analysis | tree-sitter, Babel, SWC, ESLint, Ruff |
| Editors | VS Code API, LSP, JetBrains plugins |
| CLI | Commander, Click/Typer, Cobra, clap |

## ✅ You've mastered it when
- [ ] Developers choose your tool because it makes their day faster
