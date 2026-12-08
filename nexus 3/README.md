# NEXUS — AI Command Center (v0.1.0)

A local-first, dark, macOS-style AI command center. This version wraps the existing React + TypeScript + Vite
interface in a **Tauri 2** desktop shell for **macOS on Apple Silicon (ARM64)**.

> **Status: not compiled or tested.** The desktop configuration was written without access to a Mac, a Rust
> toolchain or the internet, so `tauri dev` and `tauri build` have **never been run**. Section 6 is a testing
> checklist for you. If any step fails, send me the exact error text and I will fix it.

NEXUS v0.1 is still a UI foundation: Dashboard, Settings and Logs work; every other module is an honest
"planned" page. There is no AI engine, backend or database yet.

---

## 1. What you need on your Mac (the double-click script handles Rust; the rest you install once)

You need four things. Open **Terminal** (⌘ Space → "Terminal") for the commands below.

### 1.1 Xcode Command Line Tools (compiler and linker)

```bash
xcode-select --install
```

Click **Install** in the dialog and wait for it to finish. If it says they are already installed, that is fine.
You do **not** need the full Xcode app from the App Store for this project.

### 1.2 Rust (Tauri's native side)

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Press **Enter** to accept the default install. Then **close Terminal and open a new window** and check:

```bash
rustc --version
cargo --version
rustup target add aarch64-apple-darwin
```

The last command is normally a no-op on an Apple Silicon Mac ("up to date"); it makes sure the ARM64 target exists.

### 1.3 Node.js 18.18 or newer (20 or 22 LTS recommended)

```bash
node -v
```

If this prints `v18.18` or higher, you are done. Otherwise install the **LTS** version from https://nodejs.org
or with `brew install node`.

### 1.4 Visual Studio Code (optional but recommended)

https://code.visualstudio.com. Helpful extensions: **Tauri** (`tauri-apps.tauri-vscode`),
**rust-analyzer** (`rust-lang.rust-analyzer`), **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`).

> You need internet for the first `npm install` and the first Rust build (it downloads about 300–500 crates).

---

## 2. Quick start: build the app with a double-click

This ZIP is the **complete** project. Nothing to merge.

1. Unzip it and move the `nexus` folder somewhere permanent (e.g. `~/Developer/nexus`).
2. Double-click **`Build NEXUS.command`**.
   - macOS may refuse the first time ("unidentified developer"). Right-click the file → **Open** → **Open**.
   - It checks Xcode Command Line Tools, Node.js and Rust, installs Rust if missing, installs dependencies,
     builds the app and opens the folder containing `NEXUS.app` and the `.dmg`.
   - It stops with a plain message if you still need to install Xcode Command Line Tools or Node.js.
3. Open the `.dmg` and drag NEXUS to Applications (or open `NEXUS.app` directly).

The first build takes several minutes. **This script has never been run** (see section 9).

**No toolchain on your Mac?** `.github/workflows/build-macos.yml` builds the same app on GitHub's Apple Silicon
runners: push the project to a GitHub repo, run **Actions → Build macOS**, download the `NEXUS-macos-arm64` artifact.

## 3. Run the desktop app in development

```bash
cd ~/Developer/nexus
npm run desktop:dev
```

- **The first run takes several minutes** because Rust compiles everything. Later runs start in seconds.
- A native **NEXUS** window opens. Edits to React files reload instantly.
- Stop with **Ctrl + C** in the terminal.
- Make sure no other program is using port **5173** (a plain `npm run dev` left running will conflict).

Browser-only development is unchanged: `npm run dev`, then open http://localhost:5173 in Chrome.

---

## 4. Build the standalone `.app` and `.dmg` (Apple Silicon)

```bash
npm run desktop:build
```

This runs the TypeScript check, builds the frontend, compiles Rust in release mode, and creates both bundles.
The first build takes several minutes (release builds with link-time optimization are slow by design).

Output (relative to the project folder):

```
src-tauri/target/aarch64-apple-darwin/release/bundle/macos/NEXUS.app
src-tauri/target/aarch64-apple-darwin/release/bundle/dmg/NEXUS_0.1.0_aarch64.dmg
```

Open the folder in Finder:

```bash
open src-tauri/target/aarch64-apple-darwin/release/bundle
```

**Only want the `.app` (skips the DMG step)?**

```bash
npm run desktop:build:app
```

### Installing

1. Double-click the `.dmg`.
2. Drag **NEXUS** onto **Applications**.
3. Eject the disk image and open NEXUS from Launchpad or Applications.

### About macOS security prompts

The app is **ad-hoc signed** (`signingIdentity: "-"`), not signed with an Apple Developer ID and not notarized.

- An app you **built yourself** on this Mac normally opens without warnings.
- If you copy the `.dmg`/`.app` to **another Mac** or download it, macOS Gatekeeper may say it "can't be opened".
  Right-click the app → **Open** → **Open**, or run:

  ```bash
  xattr -dr com.apple.quarantine /Applications/NEXUS.app
  ```

- Distributing to other people without warnings requires an Apple Developer account (paid), a Developer ID
  certificate, and notarization. That is out of scope for this version; tell me when you want it.

---

## 5. Project structure

```
nexus/
├── src/                      React + TypeScript frontend (unchanged design)
│   └── lib/runtime.ts        desktop vs browser detection
├── src-tauri/                Tauri 2 desktop shell
│   ├── Cargo.toml            Rust dependencies
│   ├── tauri.conf.json       app, window, security and bundle settings
│   ├── capabilities/         what the web UI is allowed to ask the native side to do
│   ├── src/main.rs           native entry point
│   └── icons/                app icons
├── app-icon.png              1024px icon source
└── package.json              scripts (desktop:dev, desktop:build, …)
```

**Replace the icon later:** put a 1024×1024 PNG at `app-icon.png`, then run `npm run icons`.

**Security defaults:** the window gets only `core:default` permissions, there are no Tauri plugins, no custom
native commands, and a Content-Security-Policy restricts the app to its own files plus a probe to
`127.0.0.1:8765` (the future local backend). API keys will go in the macOS Keychain in a later phase.

---

## 6. Testing checklist (please run these)

Mark each as pass or fail and send me anything that fails.

**A. Dev mode** (`npm run desktop:dev`)
1. A native window titled NEXUS opens in dark theme with the Dashboard visible.
2. Sidebar items navigate; **⌘K** opens the command palette; Esc closes it.
3. Sidebar collapse button works; narrow the window to ≤1000 px and the drawer menu appears.
4. Dashboard "Runtime" row says **macOS desktop app**.
5. Settings: change the name and accent color, quit and relaunch, they should persist.
6. Settings → "Reset…" shows "Yes, delete / Cancel"; Yes clears settings and reloads.
7. Logs shows entries. **Export JSON**: see note below.
8. Quit with ⌘Q; the terminal process ends cleanly.

**B. Production build** (`npm run desktop:build`)
1. The build finishes and prints the paths of the `.app` and `.dmg`.
2. Open `NEXUS.app` directly: the same interface appears (**a blank white or black window is a failure**).
3. Open the `.dmg`, drag to Applications, launch from there; check it appears in the Dock with the icon.
4. Repeat checks A2–A8 in the built app.
5. Settings → About says **macOS desktop app (Tauri 2)**.

**Known uncertainty to report on:** **Logs → Export JSON** uses a browser-style download. It may not save a
file inside the desktop webview. I deliberately did not add Tauri's dialog/filesystem plugins (to avoid extra
dependencies). If it does nothing, tell me and I will add a native save dialog.

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `command not found: cargo` | Close and reopen Terminal, or run `source "$HOME/.cargo/env"` |
| `xcrun: error` / `linker 'cc' not found` | Run `xcode-select --install` |
| `Port 5173 is already in use` | Stop the other dev server: `lsof -ti:5173 \| xargs kill` |
| First build is very slow | Normal. Rust compiles all dependencies once; later builds are much faster |
| `tauri: command not found` | Run `npm install` in the project folder first |
| Built app opens a **blank window** | Most likely the Content-Security-Policy in `src-tauri/tauri.conf.json`. As a test, set `"csp": null`, rebuild, and tell me |
| DMG step fails or Finder asks permission | Allow Terminal under System Settings → Privacy & Security → Automation (Finder), or use `npm run desktop:build:app` |
| `failed to bundle project` about icons | Run `npm run icons`, then build again |
| "Backend offline" on the Dashboard | Expected; the Python backend does not exist yet |
| TypeScript error during `desktop:build` | Copy the message to me; the build stops at the type check on purpose |

To start clean: delete `node_modules` and `src-tauri/target`, then `npm install` and rebuild.

---

## 8. What works today vs. what is a placeholder

**Works:** sidebar with 7 sections and 31 modules, command palette, Dashboard, Settings (name, accent, motion,
sidebar), Logs (filter, export, clear), backend status probe, desktop window and bundles (configured, untested).

**Placeholder (clearly marked in the UI):** every module except Dashboard, Settings and Logs. Dashboard panels for
projects, providers, agents, workflows, the video queue and costs show empty states. Nothing is simulated.

**Claude subscriptions vs API:** NEXUS is designed to use official API keys and local models. A claude.ai subscription
is not an API connection and cannot be connected.

## 9. Verification status (honest)

- Written without a Mac, Rust toolchain or internet access.
- **Not run:** `Build NEXUS.command`, `npm install`, `tauri dev`, `tauri build`, the GitHub workflow, the `.app`, the `.dmg`. No compiled app exists yet.
- **Done:** JSON configuration files parse; the TypeScript sources were parse-checked earlier (no syntax errors); the
  icon set was generated and visually inspected.
- Rust code and the Tauri configuration were written from knowledge of Tauri 2 and have not been compiled. A config
  field may need adjusting once the real tools run.
