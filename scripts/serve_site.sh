#!/bin/zsh

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$PROJECT_DIR" || exit 1

exec /opt/homebrew/bin/python3 -m http.server 8766 --directory site

