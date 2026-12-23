# SepulchreGate architecture

## Runtime boundaries

The Vue frontend owns presentation, interaction, responsive layout, and theme
tokens. Rust owns operating-system integration, file metadata, and durable
application settings. Frontend calls cross this boundary through typed Tauri
commands. Native events will use Tauri events when background observation is
introduced.

The P0 desktop is one stage window. Settings, menus, search, notifications, and
drag previews stay inside that window. Additional native windows require a
concrete behavior that cannot be implemented safely inside the stage.

## Frontend map

```text
src/
├── App.vue                 Stage composition and accessible interactions
├── ipc/commands.ts         Typed invoke wrappers and browser fallback
├── stores/desktop.ts       Pinia state and persistence boundary
├── styles/
│   ├── _tokens.scss        Gothic palette and panel mixins
│   └── global.scss         Stage, tiles, storage, dock, and settings styles
└── types/desktop.ts        Shared tile and storage records
```

Browser preview data uses local storage. The native settings command and
platform service will become the persistence source when the Rust settings
module is introduced. File records must retain paths and metadata without
moving or deleting the original files.

## Native module plan

```text
src-tauri/src/
├── lib.rs                  Builder wiring and command registration
├── commands/               Typed IPC grouped by feature
├── core/                   Settings persistence and shared errors
└── platform/windows/       Isolated Win32 and Shell integrations
```

Windows API work stays behind `platform/windows`. The frontend must not call
Win32 APIs. Rust modules report capability and operation results without
deciding colors, layout, animation, or other visual details.

## Feature sequence

| Stage | Scope | Completion signal |
| --- | --- | --- |
| P0 | Tauri shell, stage window, and typed IPC | Native window launches and a command returns typed status |
| P1 | Theme tokens and dark gothic visual system | Theme changes apply without reloading the interface |
| P2 | Tile records, grid editing, and persistence | Tile changes survive a restart |
| P3 | Storage paths and edge behavior | Original files remain in place and edge cards reveal reliably |
| P4 | Custom dock and optional native taskbar material | Dock remains usable and taskbar changes restore on exit |
| P5 | Widgets and theme packages | Widgets share grid behavior and themes import/export |

P3 and P4 require focused Windows integration tests. WorkerW discovery must be
asynchronous and must not block the main thread. Native taskbar appearance
changes must be reversible on normal exit and handled defensively when the
Explorer taskbar restarts.

## Current implementation notes

- P0 and a visual slice of P1-P2 are implemented in the browser preview.
- Tile edits, theme choice, and storage-box records currently use browser local
  storage. They are not yet written by Rust.
- Storage boxes are presentation records and do not scan, move, or delete files.
- The `stage` Tauri window is configured as transparent and undecorated. The
  current theme still draws a dark canvas across the window.
- Native taskbar styling, WorkerW embedding, icon extraction, drag-to-grid, and
  filesystem-backed settings remain future work.
