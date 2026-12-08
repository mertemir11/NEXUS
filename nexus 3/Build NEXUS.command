#!/bin/bash
# Double-click this file to build NEXUS.app and NEXUS.dmg on your Apple Silicon Mac.
# It checks the required tools, installs the ones it can, builds, and opens the result folder.
cd "$(dirname "$0")" || exit 1

say() { printf "\n\033[1;36m==> %s\033[0m\n" "$1"; }
fail() { printf "\n\033[1;31mSTOPPED: %s\033[0m\n\n" "$1"; read -r -p "Press Enter to close…" _; exit 1; }

if [ "$(uname -m)" != "arm64" ]; then fail "This build is for Apple Silicon (arm64) Macs only."; fi

say "1/5 Checking Xcode Command Line Tools"
if ! xcode-select -p >/dev/null 2>&1; then
  xcode-select --install
  fail "Finish the Command Line Tools installation that just opened, then double-click this file again."
fi

say "2/5 Checking Node.js"
if ! command -v node >/dev/null 2>&1; then
  fail "Node.js is not installed. Install the LTS version from https://nodejs.org, then double-click this file again."
fi
NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$NODE_MAJOR" -lt 18 ]; then fail "Node.js $(node -v) is too old. Install the current LTS from https://nodejs.org."; fi

say "3/5 Checking Rust"
[ -f "$HOME/.cargo/env" ] && . "$HOME/.cargo/env"
if ! command -v cargo >/dev/null 2>&1; then
  echo "Rust not found. Installing with rustup (official installer)…"
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y || fail "Rust installation failed."
  . "$HOME/.cargo/env"
fi
rustup target add aarch64-apple-darwin || fail "Could not add the aarch64-apple-darwin Rust target."

say "4/5 Installing JavaScript dependencies"
npm install || fail "npm install failed. Check your internet connection."

say "5/5 Building NEXUS (first build takes several minutes)"
if npm run desktop:build; then
  echo; echo "Build finished."
else
  echo; echo "Full build failed (often the DMG step). Trying the .app only…"
  npm run desktop:build:app || fail "Build failed. Copy the error text above and send it to Claude."
fi

OUT="src-tauri/target/aarch64-apple-darwin/release/bundle"
say "Done. Opening the output folder"
ls -1 "$OUT/macos" "$OUT/dmg" 2>/dev/null
open "$OUT"
read -r -p "Press Enter to close…" _
