# Desktop Application Developer

> Builds applications that run on Windows, macOS and Linux.

| | |
|---|---|
| **Builds on** | Foundations |
| **Common job titles** | Desktop Developer, .NET Developer, macOS Developer, Electron Developer |
| **Related paths** | [Frontend](01-frontend.md), [Developer Tools](38-developer-tools.md) |

## 🟢 Beginner
| Topic | What to master |
|---|---|
| **Pick a stack** | Electron or Tauri (web skills), .NET (WPF/WinUI/MAUI), SwiftUI (macOS), Qt (C++/Python) |
| **UI basics** | Windows, layouts, menus, dialogs, keyboard shortcuts |
| **Events and state** | Event handlers, data binding |
| **Local files** | Reading and writing files, file dialogs, app data folders |
| **Settings** | Persisting user preferences |

**Build:** A Markdown editor or note app that saves files locally.

## 🟡 Intermediate
| Topic | What to master |
|---|---|
| **Architecture** | MVVM, separating UI from logic, dependency injection |
| **Threading** | Keeping the UI thread responsive, background workers, async |
| **IPC** | Main vs renderer processes (Electron), commands (Tauri), named pipes |
| **OS integration** | System tray, notifications, clipboard, drag and drop, file associations, protocol handlers |
| **Local databases** | SQLite, migrations |
| **Packaging** | Installers (MSI, DMG, AppImage), code signing, macOS notarisation |
| **Auto-update** | Update channels, Sparkle, electron-updater |

**Build:** A signed, auto-updating app shipped on Windows and macOS.

## 🔴 Advanced
| Topic | What to master |
|---|---|
| **Performance** | Startup time, memory footprint, rendering large lists, native modules |
| **Security** | Sandboxing, Electron context isolation, CSP, safe IPC |
| **Native interop** | Calling native APIs (Rust from Tauri, Node native addons, P/Invoke) |
| **Accessibility** | Screen readers on each OS, keyboard-only use |
| **Distribution** | Mac App Store, Microsoft Store, enterprise deployment (MDM) |
| **Cross-platform polish** | Respecting each OS's conventions |

**Build:** A polished cross-platform app with native integrations, distributed through an app store.

## 🤖 How AI is changing this role
| | |
|---|---|
| **Being automated** | UI boilerplate, packaging scripts |
| **Growing in value** | Native integration, performance, security |
| **How to stay ahead** | Focus on what users feel: speed, polish and OS integration |

## 🧰 Key tools
| Category | Tools |
|---|---|
| Frameworks | Electron, Tauri, .NET (WPF, WinUI, MAUI, Avalonia), SwiftUI/AppKit, Qt, Flutter desktop |
| Packaging | electron-builder, Tauri bundler, WiX, Sparkle |

## ✅ You've mastered it when
- [ ] You've shipped a signed app that installs and updates itself on all three OSes
