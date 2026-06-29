#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/src-tauri/resources/yt-dlp_macos"

mkdir -p "$(dirname "$DEST")"
curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_macos -o "$DEST"
chmod +x "$DEST"

echo "yt-dlp installed at $DEST"