# SepulchreGate

SepulchreGate is a gothic desktop workspace prototype built with Vue 3, TypeScript,
SCSS, Tauri 2, and a small Rust native shell.

## Current scope

- P0 desktop shell configuration and typed Tauri IPC foundation.
- P1 gothic visual tokens, responsive dark stage, and live theme switching.
- P2 local tile editing, search, selection, and storage-box prototypes.
- Browser preview mode for visual development without starting the native shell.

Windows taskbar material changes and WorkerW desktop embedding are not enabled
in this foundation. They need isolated platform modules and restore behavior.

## Development

```powershell
npm install
npm run dev
```

Open the local Vite URL to preview the desktop canvas in a browser. To launch
the Tauri shell on a configured Windows build environment, run:

```powershell
npm run tauri dev
```

## Project map

```text
src/                 Vue interface, Pinia state, IPC wrappers, and SCSS
src-tauri/           Tauri configuration and Rust application entry point
```

Tile and storage-box changes are currently saved in browser local storage.
Storage cards only represent path organization. They never move or delete files.
