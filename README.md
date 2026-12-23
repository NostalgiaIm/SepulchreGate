<div align="center">

# SepulchreGate

### A Gothic Desktop Sanctuary for Windows

An atmospheric desktop customization framework inspired by live tiles, with a
customizable dark dock, desktop organization, and a carefully separated native
system layer.

[English](README.md) · [简体中文](README.zh-CN.md)

<br />

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tauri](https://img.shields.io/badge/Tauri-2-24c8db?style=flat-square&logo=tauri&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-native%20core-b74135?style=flat-square&logo=rust&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-c9a84c?style=flat-square)

</div>

> [!NOTE]
> SepulchreGate is currently a project framework and early-stage foundation.
> The gothic desktop interface is available as a browser preview. Native
> taskbar customization and desktop embedding are still under development.

## Overview

SepulchreGate is a gothic desktop customization framework for Windows. Its goal
is to bring the convenience of Windows 10-style live tiles together with a
customizable dark dock and practical desktop organization.

This repository currently provides the project framework, visual foundation,
frontend interaction prototypes, and a Tauri/Rust integration boundary. It is
not yet a complete desktop customization product.

The project separates visual design from operating-system integration. Vue
handles the interface, themes, and layout. Rust and Tauri provide a boundary
for native Windows capabilities. System integration will be introduced as
isolated, reversible modules.

## Project status

| Area | Status | Current scope |
| --- | --- | --- |
| Project framework | Foundation | Initial Vue, TypeScript, SCSS, Tauri, and Rust structure |
| Desktop stage | Preview | Gothic dark canvas with a responsive tile layout |
| Tiles | Preview | Search, selection, add and remove interaction prototypes |
| Desktop organization | Preview | Storage-box records that do not move original files |
| Themes | Preview | Two runtime-switchable dark palettes |
| Settings and dock | Preview | In-window settings panel and custom quick-launch dock |
| Tauri shell and IPC | Foundation | Transparent stage configuration and a typed Rust status command |
| Windows taskbar | Planned | Optional material customization with restore behavior |
| WorkerW embedding | Planned | Isolated desktop embedding with asynchronous discovery |

The current preview stores tile, theme, and storage-box state in browser local
storage. Native settings persistence, icon extraction, drag-to-grid editing,
file scanning, taskbar effects, and WorkerW embedding are not implemented yet.

## Technology

- **Frontend:** Vue 3, TypeScript, Pinia, SCSS, and Vite
- **Desktop shell:** Tauri 2 and Rust
- **Target platform:** Windows
- **Visual direction:** Gothic architecture, stone-dark surfaces, restrained
  gold accents, and readable serif typography

## Getting started

### Requirements

- Node.js 20 or later and npm
- Rust stable for the native Tauri application
- Windows WebView2 and a supported C++ build toolchain for native builds

### Browser preview

```powershell
npm install
npm run dev
```

Open the local Vite URL printed in the terminal. Browser preview mode does not
require launching the Tauri shell.

### Tauri desktop development

```powershell
npm run tauri dev
```

### Production frontend build

```powershell
npm run build
```

## Repository layout

```text
src/                         Vue stage, state, IPC wrappers, and SCSS themes
src-tauri/                   Tauri configuration and Rust native shell
docs/ARCHITECTURE.md         Runtime boundaries and implementation roadmap
```

## Design principles

- Keep visual decisions in the frontend and Windows API calls in Rust.
- Use typed IPC for native commands and Tauri events for future system updates.
- Keep secondary interface elements inside the stage until a native window is
  required by a concrete behavior.
- Treat desktop organization as path references. Never move or delete original
  files as a side effect of organizing them.
- Make native visual changes optional and restore system state when the app
  exits.

## Roadmap

1. **P0 — Foundation:** Tauri stage window, Vue application, and typed IPC.
2. **P1 — Visual system:** Gothic tokens, theme switching, and refined desktop
   surfaces.
3. **P2 — Tiles:** Tile records, grid editing, icon handling, and persistence.
4. **P3 — Organization:** Path-based storage boxes and edge behavior.
5. **P4 — Dock and taskbar:** Custom dock, followed by optional native taskbar
   materials.
6. **P5 — Widgets:** Clock, calendar, system information, and theme packages.

See [the architecture notes](docs/ARCHITECTURE.md) for module boundaries and
implementation details.

## Contributing

Issues and pull requests are welcome. Please keep changes focused, follow the
existing readable code style, and include validation steps when submitting a
change.

## License

SepulchreGate is available under the [MIT License](LICENSE).

---

<div align="center">
  Built for quiet nights and carefully arranged desktops.
</div>
