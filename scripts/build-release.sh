#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

./scripts/download-ytdlp.sh
source "$HOME/.cargo/env" 2>/dev/null || true
npm run tauri build

echo ""
echo "Release build complete:"
ls -lh "$ROOT/src-tauri/target/release/bundle/dmg/"*.dmg