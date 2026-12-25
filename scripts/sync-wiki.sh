#!/usr/bin/env bash
set -euo pipefail

LUMENDELVE_DIR="/Users/njorda/Developer/Lumendelve"
DATA_DEST_DIR="/Users/njorda/Developer/lumendelve.com/wiki/data"
ICON_SRC_DIR="${LUMENDELVE_DIR}/apps/godot/assets/ui/icons/"
ICON_DEST_DIR="/Users/njorda/Developer/lumendelve.com/wiki/assets/icons/"

mkdir -p "$DATA_DEST_DIR" "$ICON_DEST_DIR"

(
  cd "$LUMENDELVE_DIR"
  pnpm exec tsx scripts/wiki/export-web.ts --out "$DATA_DEST_DIR"
)

rsync -av --delete --include='skill_*.jpg' --exclude='*' "$ICON_SRC_DIR" "$ICON_DEST_DIR"

# Post-sync sanitizer: strip internal/competitor tags (e.g. "flyff_weapon") from public wiki JSON
# without touching the upstream Lumendelve repo.
DATA_DEST_DIR="$DATA_DEST_DIR" node -e '
const fs = require("node:fs");
const path = require("node:path");

const root = process.env.DATA_DEST_DIR;
const forbiddenTagRe = /(?:flyff|totk|botw|zelda|gw2|guild_?wars|ffxiv|dark_?souls|zusapi|luminary)/i;
const auditRe = /\b(?:flyff|totk|botw|zelda|gw2|guild\s*wars|ffxiv|dark\s*souls|zusapi|luminary)\b/i;

function walkJson(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJson(full));
    else if (entry.name.endsWith(".json")) out.push(full);
  }
  return out;
}

let removedCount = 0;
function stripTags(val) {
  if (Array.isArray(val)) {
    const next = [];
    for (const item of val) {
      if (typeof item === "string" && forbiddenTagRe.test(item)) {
        removedCount++;
        continue;
      }
      next.push(stripTags(item));
    }
    return next;
  }
  if (val && typeof val === "object") {
    for (const k of Object.keys(val)) {
      val[k] = stripTags(val[k]);
    }
  }
  return val;
}

const files = walkJson(root);
const modifiedFiles = [];
const remaining = [];

for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  if (!forbiddenTagRe.test(raw)) continue;
  const before = removedCount;
  const data = JSON.parse(raw);
  const cleaned = stripTags(data);
  const out = file.endsWith("search-index.json")
    ? JSON.stringify(cleaned)
    : JSON.stringify(cleaned, null, 2);
  fs.writeFileSync(file, out + "\n", "utf8");
  modifiedFiles.push(`${path.relative(root, file)} (-${removedCount - before})`);
  if (auditRe.test(out) || /flyff_weapon/i.test(out)) {
    remaining.push(path.relative(root, file));
  }
}

console.log(`[OK] Sanitized ${removedCount} internal/competitor tag(s) across ${modifiedFiles.length} file(s): ${modifiedFiles.join(", ") || "none"}`);
if (remaining.length > 0) {
  console.error(`[ERROR] Forbidden terms remain in: ${remaining.join(", ")}`);
  process.exit(1);
}
console.log("[OK] Wiki data sanitizer audit passed (0 remaining hits).");
'
