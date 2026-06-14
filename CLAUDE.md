# Command Center — Project Context

## Project
Claude dev dashboard. Electron + React + Vite. OLED dark design with green accent.

## Stack
Electron + React + Vite · contextBridge IPC · Node.js main process

## Design System
- Background: `#000000` (OLED black)
- Accent: `text-emerald-400` / `border-emerald-500/30`
- Font: monospace throughout
- Cards: `bg-[#111111] border border-[#1a1a1a] rounded-xl`

## Architecture
- **Main process:** `electron/main.js` — IPC handlers, tool status, API keys
- **Renderer:** `src/App.jsx` + panels in `src/components/`
- **Build:** Vite (`base: './'` for file:// loading) → `dist/`
- **Plugin verification:** reads `~/.claude/plugins/installed_plugins.json` dynamically

## How to Run
```bash
npm run dev      # Dev: vite on localhost
npm run build    # Build dist/
npx electron .   # Launch Electron
```

## Critical Rules
- **Vite base: './'** — mandatory for file:// protocol in Electron prod
- **contextBridge** — all Node.js access goes through `ipcMain.handle` / `window.electronAPI`
- **Dynamic plugin status** — use `pluginOk()` function, never hardcode `ok: true`

## Vault
Project notes → `C:\Users\olive\OneDrive\Desktop\CLAUDE\Projects\Active\Command Center.md`
Roadmap → `C:\Users\olive\OneDrive\Desktop\CLAUDE\Roadmaps\Command Center Roadmap.md`
