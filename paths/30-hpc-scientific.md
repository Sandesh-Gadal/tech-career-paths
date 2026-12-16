# HPC / Scientific Computing Engineer

> Writes high-performance software for simulations, research and large-scale numerical computing.

| | |
|---|---|
| **Builds on** | Foundations, maths (calculus, linear algebra) |
| **Common job titles** | HPC Engineer, Research Software Engineer, Computational Scientist |
| **Related paths** | [Bioinformatics](53-bioinformatics.md), [Graphics](29-graphics.md), [Performance](32-performance-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Scientific Python** | NumPy (vectorisation, broadcasting), SciPy, matplotlib, Jupyter |
| **Numerical basics** | Floating-point precision, rounding error, numerical stability |
| **Linux and clusters** | SSH, modules, job schedulers (Slurm: `sbatch`, `squeue`), file systems |
| **Version control and reproducibility** | Git, environments (conda), documenting experiments |

**Build:** A vectorised simulation (e.g. heat diffusion) run as a batch job on a cluster.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Compiled languages** | C++, Fortran or Julia for performance |
| **Numerical methods** | Linear solvers, ODE/PDE solvers, finite differences/elements, FFTs, Monte Carlo |
| **Shared-memory parallelism** | OpenMP, threads, race conditions |
| **Distributed-memory parallelism** | MPI: point-to-point, collectives, domain decomposition |
| **Accelerating Python** | Numba, Cython, Dask |
| **Profiling** | Timing, profilers, scaling studies (strong vs weak scaling) |

**Build:** An MPI + OpenMP simulation with a scaling study across nodes.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **GPU computing** | CUDA/HIP: kernels, memory hierarchy, coalescing, streams; OpenACC; Kokkos |
| **Performance modelling** | Roofline model, cache blocking, vectorisation (SIMD), memory bandwidth |
| **Parallel I/O** | HDF5, NetCDF, parallel file systems (Lustre) |
| **Libraries** | BLAS, LAPACK, PETSc, cuBLAS |
| **Workflows** | Nextflow, Snakemake, containers (Apptainer) |
| **Verification** | Testing numerical code, reproducibility at scale |

**Build:** A GPU-accelerated solver that scales across a multi-GPU cluster.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Numerical code drafts, plotting |
| **Growing in value** | Parallel performance, numerical correctness, domain science |
| **How to stay ahead** | AI-for-science (surrogate models) is a growing area to add |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Parallelism | MPI, OpenMP, CUDA, HIP, Kokkos |
| Languages | C++, Fortran, Julia, Python |
| Clusters | Slurm, Apptainer, Lustre |
| Libraries | NumPy, SciPy, PETSc, HDF5 |

## ✅ You've mastered it when
- [ ] Your code scales efficiently across many nodes and produces trustworthy results
