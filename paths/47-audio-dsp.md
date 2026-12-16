# Audio / DSP Software Engineer

> Builds software that creates, processes and analyses sound: plugins, music apps, voice and communications.

| | |
|---|---|
| **Builds on** | Foundations, C++, maths (trigonometry, complex numbers) |
| **Common job titles** | Audio Software Engineer, DSP Engineer, Audio Plugin Developer, Speech Engineer |
| **Related paths** | [Game Developer](16-game-development.md), [Embedded](17-embedded.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Digital audio** | Sampling, sample rate, bit depth, Nyquist, aliasing, decibels |
| **Signals** | Sine waves, frequency, amplitude, phase |
| **Audio buffers** | Blocks, channels, latency |
| **Simple effects** | Gain, panning, mixing, delay |
| **A framework** | JUCE (C++) or Web Audio API |

**Build:** A simple synthesiser or delay plugin that runs in a DAW.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Fourier analysis** | DFT, FFT, spectrograms, windowing |
| **Filters** | FIR, IIR, biquads, EQ design |
| **Effects** | Reverb, compression, distortion, modulation (chorus, flanger) |
| **Synthesis** | Oscillators, envelopes, LFOs, subtractive and FM synthesis |
| **Real-time constraints** | No allocations or locks on the audio thread, lock-free queues |
| **Plugin formats** | VST3, AU, AAX, CLAP |

**Build:** A multi-effect plugin with EQ, compressor and reverb, with no audio dropouts.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Advanced DSP** | Oversampling, anti-aliased oscillators, convolution, virtual analog modelling |
| **Spatial audio** | HRTFs, ambisonics, binaural rendering |
| **Speech** | Speech recognition, noise suppression, echo cancellation, codecs (Opus) |
| **ML audio** | Neural audio effects, source separation, voice synthesis |
| **Performance** | SIMD optimisation, embedded DSP chips |

**Build:** A commercial-quality plugin or a real-time noise-suppression system.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Standard effects code, basic processing |
| **Growing in value** | Sound design judgment, real-time DSP, ML audio |
| **How to stay ahead** | Neural audio and voice AI are fast-growing |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | JUCE, Web Audio API, Faust, SuperCollider |
| Analysis | Python (NumPy, SciPy, librosa), MATLAB |
| Reading | *The Scientist and Engineer's Guide to DSP*, *Designing Audio Effect Plugins in C++* |

## ✅ You've mastered it when
- [ ] You can design an effect from theory and ship it as a glitch-free plugin
