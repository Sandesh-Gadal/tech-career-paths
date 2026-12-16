# Video and Real-Time Media Engineer

> Builds systems for video streaming, live broadcasting and real-time audio/video calls.

| | |
|---|---|
| **Builds on** | [Backend](02-backend.md) Intermediate, networking |
| **Common job titles** | Video Engineer, Streaming Engineer, WebRTC Engineer, Media Infrastructure Engineer |
| **Related paths** | [Audio/DSP](47-audio-dsp.md), [Network Engineer](41-network-engineering.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Video basics** | Frames, resolution, frame rate, bitrate, containers vs codecs |
| **Codecs** | H.264, H.265/HEVC, VP9, AV1, AAC, Opus |
| **FFmpeg** | Transcoding, trimming, scaling, extracting audio, thumbnails |
| **Playback** | HTML5 video, players (Video.js, hls.js) |

**Build:** A video upload site that transcodes with FFmpeg and plays back in the browser.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Adaptive streaming** | HLS, DASH, bitrate ladders, segments, manifests |
| **Live streaming** | RTMP/SRT ingest, live transcoding, latency trade-offs |
| **CDNs** | Caching video segments, origin shielding |
| **WebRTC** | Peer connections, signalling, ICE, STUN/TURN, SDP |
| **DRM** | Widevine, FairPlay, PlayReady, encryption |
| **Quality metrics** | Startup time, rebuffering, VMAF |

**Build:** A live-streaming pipeline with adaptive bitrate, and a 1:1 WebRTC video call app.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Scaling real-time** | SFUs vs MCUs, simulcast, SVC, multi-party calls (mediasoup, LiveKit) |
| **Low-latency streaming** | LL-HLS, WebRTC broadcast, CMAF |
| **Encoding optimisation** | Per-title encoding, hardware encoding (NVENC), codec tuning |
| **Network adaptation** | Congestion control, jitter buffers, packet loss handling |
| **Media pipelines** | GStreamer, AI on video (captions, moderation) |

**Build:** A scalable multi-party video conferencing service with an SFU.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | Encoding configs, captions |
| **Growing in value** | Real-time systems, quality at scale |
| **How to stay ahead** | AI video features (dubbing, captions, generation) add new pipeline work |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Processing | FFmpeg, GStreamer |
| Real-time | WebRTC, LiveKit, mediasoup, Janus, Pion |
| Streaming | Wowza, AWS MediaLive/MediaConvert, Mux, Cloudflare Stream |
| Players | hls.js, Shaka Player, Video.js, ExoPlayer, AVPlayer |

## ✅ You've mastered it when
- [ ] Your video starts fast, rarely buffers, and calls stay smooth on bad networks
