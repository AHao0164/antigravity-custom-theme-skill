# Antigravity Custom Theme Skill (Enhanced Edition)

Turn any wallpaper, color palette, or custom character into a live, 60fps custom theme & interactive companion inside **Antigravity** — packaged as both a standalone cross-platform theme engine and a drop-in **AI Agent Skill** (`SKILL.md`), without ever modifying Antigravity Electron binaries.

> **Credits / Attribution:**
> This project is built upon and extends [**antigravity-custom-theme-skill**](https://github.com/giakiet22102006/antigravity-custom-theme-skill) originally created by [**@giakiet22102006**](https://github.com/giakiet22102006). All core architecture credit belongs to the original author; see the sections below for a clear breakdown of original features vs. new enhancements.

---

## Original Features (Credit: [@giakiet22102006](https://github.com/giakiet22102006/antigravity-custom-theme-skill))

- **Zero Live Blur Architecture (60fps Scroll):** Uses pre-baked offscreen canvas glass (`syncPrebakedGlass`) and gradient scrims instead of live CSS `backdrop-filter: blur()`, preventing GPU/Electron scroll lag.
- **Unified L-Glass + Split-Browser Safe:** Automatically detects Antigravity's split embedded browser (`data-has-browser-hole`) and cuts an `evenodd` `clip-path` window so embedded pages never get tinted or blurred.
- **Light & Dark Glass Modes:** Supports both dark themes and bright daytime themes (`isLight: true`) with adaptive ink, frosted pills, and titlebar controls.
- **Built-in Sample Presets (`themes/themes.json`):**
  - `WLOP Cosmic` — 2K starlight wallpaper + custom SVG flourishes (`themes/assets/wlop_cosmic_2k.webp`)
  - `Midnight Obsidian` — Ultra-light zero-image pure-CSS gradient preset
- **Data/Engine Separation:** Add custom themes inside `themes/themes.json` + `themes/assets/` and compile with `scripts/build_payload.py`.
- **Cross-Platform CDP Daemon (`daemon/theme_daemon.js`):** Windows, macOS, and Linux support using Node >= 22 built-in `WebSocket` (zero `npm install` needed), plus `install-win.ps1`, `install-unix.sh`, `agy-theme.bat`, `verify_cdp.js`, and `uninstall.js`.
- **AI Agent Skill (`SKILL.md`):** Drop-in skill definition + schema (`references/theme-schema.md`) for generating new presets via an AI agent.

---

## New Features & Enhancements Added

### 1. Security — Zero-TCP-Port Pipe Mode (`--remote-debugging-pipe`)
- Added **`daemon/theme_pipe_launcher.js`**, **`scripts/install-win-pipe.ps1`**, and **`agy-theme-pipe.bat`** to launch Antigravity using Chromium's inherited anonymous OS pipe (`--remote-debugging-pipe`, FD 3/FD 4).
- **Opens `0` TCP ports**, creates **no `DevToolsActivePort` file**, performs **zero background polling**, and exits automatically when Antigravity closes.
- `scripts/uninstall.js` cleanly uninstalls both legacy TCP daemon and Zero-Port Pipe shortcuts/processes.

### 2. Redesigned 5-Tab Custom Theme Studio (No Code Required)
- Rebuilt the settings modal into a compact, uncluttered **5-tab interface** with collapsible advanced drawers (`Export` / `Import` / `Reset` accessible from the top bar):
  - **🎨 Giao diện (Themes):** Preset gallery + collapsible **4-Color Palette Editor**, **Auto-Palette Extractor** (extracts harmonious colors from any wallpaper), and **Save / Update / Delete Custom Presets**.
  - **🖼️ Nền & Avatar (Media):** **Background Studio** (upload, drag & drop, image URL, framing position, dimming & blur sliders) + **Avatar Studio** (User & AI Agent avatars via upload/drag-drop/URL, hide/reset, size & border-radius sliders).
  - **💬 Chat & Ô nhập (Chat UI):** Live **User Chat Bubble** editor (colors, gradient, opacity, radius, border width, custom sticker) + live **Composer Style** editor (background, border sync, double border, opacity, radius, pill badge tone).
  - **🐾 Pet chính (Main Companion):** Full controls for **Interactive Chat Pet v2**.
  - **👾 Pixel Pet (Roof Companion):** Independent controls for **Mini Pixel Pet** + **Pixel Studio** editor.
- **Disk-Backed `user_assets/` Storage:** Uploaded & processed images are saved directly into gitignored `user_assets/` via daemon bindings (`agySaveUserAsset` / `agyLoadUserAssets`), keeping `localStorage` and `theme_config.json` tiny and fast.

### 3. Two Independent Interactive Chat Pets (60fps, 100% Local)
- **Interactive Chat Pet v2 (Bottom-Right Companion, 44px–200px):**
  - Built-in animated pets (`Mèo Đen`, `Shiba`, `Cáo Sakura`) plus custom PNG/WebP/GIF/SVG character support (preserving aspect ratio & transparency).
  - 4 selectable personalities (`Dịu dàng`, `Tsundere`, `Lầy lội`, `Chuyên nghiệp`), custom character name & custom dialogue lines, Bond EXP & Level 1–10 system.
  - Interactive behaviors: cursor eye-tracking, burst typing reaction, AI-finished celebration, approval/attention alert, 45-minute break reminder, click to pet, rapid-click tickle, double-click quick menu (Feed / Play / Sleep / Settings), and drag-and-drop repositioning.
- **Mini Pixel Pet (Independent Composer-Roof Walker, 28px–80px):**
  - Runs completely independently alongside the main pet, patrolling along the top edge of `.surface-composer` (`ResizeObserver`-anchored).
  - Built-in pixel pets (`Mèo Pixel`, `Corgi Pixel`, `Slime Pixel`), walk speed (`Chậm / Vừa / Nhanh`), crisp `image-rendering: pixelated` toggle, and horizontal spritesheet support (`1 / 2 / 4 / 6 / 8` frames).

### 4. Local AI Subject Cutout, Auto-Trim & Optional Pixel Studio Editor
- **CORS-Free Remote Image Fetch (`agyFetchImageUrl`):** Both daemons can safely fetch public `http/https` image URLs (with SSRF protection, magic-byte MIME verification, and 8 MB limit) so URL images can be processed and saved locally without browser CORS errors.
- **Local AI Subject Background Removal (`scripts/remove_bg.py` + `agyRemoveBg`):** Uses the lightweight **U²-NetP ONNX** model (~4.5 MB, auto-cached into gitignored `models/` on first run via `onnxruntime` + `numpy` + `Pillow`) to accurately separate people, anime characters, or objects from complex real-world photo backgrounds in ~0.4s with zero paid APIs. Falls back gracefully to built-in Canvas solid-background removal + auto-trim if `onnxruntime` is not installed, while preserving animated GIFs/SVGs.
- **Interactive Pixel Studio Modal (`🎨 Khung Pixel Studio`):**
  - Optional converter & pixel-art editor for Mini Pixel Pet: convert any image/URL onto a `16×16`, `24×24`, `32×32`, or `48×48` grid with one-click **✨ AI Subject Cutout**, background-removal sensitivity slider, color palette reduction (`Original / 32 / 16 / 8` colors), optional `1px` dark outline, and optional automatic **2-frame bounce-walk spritesheet export**.
  - Includes pixel-by-pixel drawing tools: Pencil, Eraser, Magic Wand BG Eraser, Bucket Fill, Eyedropper, auto-extracted swatches, 20-step Undo, Auto-Trim, Flip Horizontal, and live composer-bar preview.

### 5. Performance & Scroll Stability Overhaul
- Converted base64 data URIs to fast `Blob URLs` (`toFastAssetUrl`) and pre-baked wallpaper scrims into a single opaque layer (`syncPrebakedWallpaper`).
- Removed expensive `:has()` selectors, removed `content-visibility: auto` from chat messages (preventing Chromium scroll-anchoring jumps when `overflow-anchor: none` is active), added a pet-only fast path in `applyTheme()`, and preserved modal scroll position across UI updates.

---

## Prerequisites

- **Antigravity** installed on Windows, macOS, or Linux
- **Node.js >= 22** (uses built-in `WebSocket`, zero `npm install` required)
- **Python 3.9+** (`pip install pillow numpy onnxruntime` recommended for wallpaper compression and 100% local AI subject background removal)

---

## Quick Start

### 1. Build the Runtime Payload

```bash
python scripts/build_payload.py
```

Compiles `themes/themes.json` + `themes/assets/*` + `engine/core.js` into gitignored `dist/theme_payload.js`.

### 2. Install & Run

#### Option A — Zero-Port Pipe Mode (Recommended on Windows — 0 TCP Ports)

Double-click **`agy-theme-pipe.bat`** or run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-win-pipe.ps1
```

This builds `dist/theme_payload.js`, patches your Antigravity shortcuts to launch silently via `daemon/theme_pipe_launcher.js` (`--remote-debugging-pipe`), and removes any legacy `--remote-debugging-port=0` flags. Quit Antigravity from the System Tray and reopen it from your patched shortcut.

#### Option B — Legacy Local CDP Daemon (Windows / macOS / Linux)

- **Windows:** Double-click **`agy-theme.bat`** or run:
  ```powershell
  powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1
  ```
- **macOS / Linux:**
  ```bash
  bash scripts/install-unix.sh
  ```

### 3. Verify Live (CDP Mode)

```bash
node scripts/verify_cdp.js
```

### 4. Uninstall Cleanly

```bash
node scripts/uninstall.js
```

Stops any running daemon/launcher, removes startup entries, restores original Antigravity shortcuts, and resets open windows to default styling.

---

## Use as an Antigravity Skill (`SKILL.md`)

Clone or copy this repository into:
- **Global skill directory:** `~/.gemini/config/skills/antigravity-custom-theme/`
- **Workspace skill directory:** `.agents/skills/antigravity-custom-theme/`

---

## Repository Structure

```text
antigravity-custom-theme-skill/
├── SKILL.md                     # Agent skill definition & workflow
├── README.md
├── LICENSE                      # MIT License
├── .gitignore
├── agy-theme-pipe.bat           # 1-click Windows Zero-Port Pipe installer
├── agy-theme.bat                # 1-click Windows CDP daemon installer
├── references/
│   └── theme-schema.md          # themes.json schema & DOM notes
├── themes/
│   ├── themes.json              # Built-in sample presets (WLOP Cosmic, Midnight Obsidian)
│   └── assets/                  # Built-in sample wallpaper & SVG ornaments
├── engine/
│   └── core.js                  # Core engine (Zero Live Blur, 5-tab Studio, 2 Pets, Pixel Studio)
├── daemon/
│   ├── theme_pipe_launcher.js   # Zero-TCP-Port --remote-debugging-pipe launcher
│   └── theme_daemon.js          # Cross-platform CDP injector & asset/fetch bindings
├── scripts/
│   ├── build_payload.py         # Compiles themes.json + core.js -> dist/theme_payload.js
│   ├── remove_bg.py             # Local U2-NetP ONNX AI subject background removal
│   ├── install-win-pipe.ps1     # Windows Zero-Port Pipe shortcut setup
│   ├── install-win.ps1          # Windows legacy CDP daemon setup
│   ├── install-unix.sh          # macOS LaunchAgent / Linux systemd user setup
│   ├── uninstall.js             # Clean cross-platform removal
│   └── verify_cdp.js            # Live CDP diagnostic & assertion check
├── dist/                        # Gitignored compiled runtime payload
├── models/                      # Gitignored cached U2-NetP ONNX model (~4.5 MB)
└── user_assets/                 # Gitignored user-uploaded wallpapers, avatars & pets
```

---

## Credits & License

- Original repository & core engine architecture: [**giakiet22102006/antigravity-custom-theme-skill**](https://github.com/giakiet22102006/antigravity-custom-theme-skill)
- Licensed under the **MIT License** — see [LICENSE](LICENSE).
