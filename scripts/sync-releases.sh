#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LUMENDELVE_DIR="/Users/njorda/Developer/Lumendelve"
DEST_FILE="${SCRIPT_DIR}/../releases/releases-data.json"

node "${SCRIPT_DIR}/build-releases.mjs" \
  --input "${LUMENDELVE_DIR}/CHANGELOG.md" \
  --output "${DEST_FILE}"
