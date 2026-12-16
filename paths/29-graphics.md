# Graphics / Rendering Engineer

> Builds rendering engines and GPU code for games, film, visualisation and UI.

| | |
|---|---|
| **Builds on** | [Game Developer](16-game-development.md) or [Systems Programmer](19-systems-programming.md), linear algebra |
| **Common job titles** | Graphics Engineer, Rendering Engineer, GPU Engineer, Technical Artist |
| **Related paths** | [XR](23-xr.md), [HPC](30-hpc-scientific.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **3D maths** | Vectors, matrices, transforms, model/view/projection matrices |
| **Rendering pipeline** | Vertices, primitives, rasterisation, fragments, depth buffer |
| **An API** | OpenGL or WebGL (Three.js first is fine): buffers, shaders, draw calls |
| **Shaders** | GLSL vertex and fragment shaders, uniforms |
| **Lighting** | Ambient, diffuse, specular (Phong/Blinn-Phong), normals |
| **Textures** | UV mapping, sampling, filtering |

**Build:** A 3D model viewer with lighting, textures and camera controls (learnopengl.com).

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Modern APIs** | Vulkan, DirectX 12, Metal or WebGPU: command buffers, pipelines, synchronisation |
| **Shadows** | Shadow mapping, cascaded shadow maps |
| **PBR** | Physically based rendering, BRDFs, metallic/roughness, image-based lighting |
| **Rendering techniques** | Deferred vs forward rendering, HDR, tone mapping, bloom, anti-aliasing (MSAA, TAA) |
| **Ray tracing** | Ray-scene intersection, writing a CPU ray tracer |
| **Profiling** | RenderDoc, Nsight, GPU timing |

**Build:** A Vulkan/WebGPU renderer with PBR, shadows and post-processing, plus a CPU path tracer.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Global illumination** | Path tracing, denoising, real-time GI, hardware ray tracing |
| **GPU architecture** | Warps/wavefronts, occupancy, memory bandwidth, divergence |
| **GPU compute** | Compute shaders, CUDA, GPU-driven rendering |
| **Advanced techniques** | Virtualised geometry, clustered lighting, volumetrics, temporal techniques |
| **Engine architecture** | Render graphs, frame graphs, asset streaming |
| **Research** | Reading SIGGRAPH papers and implementing them |

**Build:** A real-time renderer with a render graph and hardware ray-traced effects.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Shader snippets, asset creation |
| **Growing in value** | GPU performance, rendering architecture, neural rendering |
| **How to stay ahead** | Learn neural rendering and Gaussian splatting alongside classic graphics |

## 🧰 Key tools
| Category | Tools |
|---|---|
| APIs | Vulkan, DirectX 12, Metal, WebGPU, OpenGL |
| Shading | GLSL, HLSL, WGSL, Slang |
| Debugging | RenderDoc, Nsight, PIX, Xcode GPU tools |
| Learning | learnopengl.com, *Real-Time Rendering*, *Ray Tracing in One Weekend*, Shadertoy |

## ✅ You've mastered it when
- [ ] You can write a renderer from scratch and find a GPU bottleneck in a frame capture
