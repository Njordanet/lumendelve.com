#!/usr/bin/env node
/**
 * Parses /Users/njorda/Developer/Lumendelve/CHANGELOG.md into public
 * releases-data.json for lumendelve.com/releases/ with strict confidentiality,
 * competitor-name, and lore-spoiler sanitization.
 *
 * NEVER modifies the source CHANGELOG.md.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_INPUT = '/Users/njorda/Developer/Lumendelve/CHANGELOG.md';
const DEFAULT_OUTPUT = path.resolve(__dirname, '../releases/releases-data.json');

const args = process.argv.slice(2);
function getArg(flag, fallback) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return fallback;
}

const INPUT_PATH = getArg('--input', DEFAULT_INPUT);
const OUTPUT_PATH = getArg('--output', DEFAULT_OUTPUT);

// Confidentiality, competitor, and lore-spoiler sanitization rules.
// Word boundaries (\b) prevent false positives like "switcher" matching "witcher".
const SANITIZE_RULES = [
  // Competitor / external game names
  { label: 'TOTK', re: /\bTOTK\b/gi, replace: 'classic action-adventure' },
  { label: 'BotW', re: /\bBotW\b/gi, replace: 'open-world adventure' },
  { label: 'Zelda', re: /\bZelda\b/gi, replace: 'action-adventure' },
  { label: 'Flyff', re: /\bFlyff\b/gi, replace: 'classic MMORPG' },
  { label: 'GW2', re: /\bGW2\b/gi, replace: 'MMORPG' },
  { label: 'Guild Wars', re: /\bGuild\s+Wars(?:\s*2)?\b/gi, replace: 'MMORPG' },
  { label: 'WoW', re: /\bWoW\b/gi, replace: 'MMORPG' },
  { label: 'World of Warcraft', re: /\bWorld\s+of\s+Warcraft\b/gi, replace: 'MMORPG' },
  { label: 'FFXIV', re: /\bFFXIV\b/gi, replace: 'MMORPG' },
  { label: 'Final Fantasy', re: /\bFinal\s+Fantasy(?:\s+\w+)?\b/gi, replace: 'RPG' },
  { label: 'Dark Souls', re: /\bDark\s+Souls\b/gi, replace: 'action RPG' },
  { label: 'Elden Ring', re: /\bElden\s+Ring\b/gi, replace: 'action RPG' },
  { label: 'Witcher', re: /\b(?:The\s+)?Witcher\b/gi, replace: 'fantasy RPG' },
  { label: 'Diablo', re: /\bDiablo\b/gi, replace: 'action RPG' },
  { label: 'RuneScape', re: /\bRuneScape\b/gi, replace: 'MMORPG' },
  { label: 'Genshin', re: /\bGenshin(?:\s+Impact)?\b/gi, replace: 'action RPG' },
  { label: 'Monster Hunter', re: /\bMonster\s+Hunter\b/gi, replace: 'hunting RPG' },
  { label: 'MapleStory', re: /\bMapleStory\b/gi, replace: 'MMORPG' },
  { label: 'Ragnarok', re: /\bRagnarok\b/gi, replace: 'MMORPG' },
  { label: 'Valheim', re: /\bValheim\b/gi, replace: 'survival RPG' },
  { label: 'Skyrim', re: /\bSkyrim\b/gi, replace: 'open-world RPG' },
  { label: 'Panda', re: /\bPanda\b/gi, replace: 'companion' },

  // Cross-project proprietary backend / competitor terms
  { label: 'ZusAPI', re: /\bZ[uü]sAPI\b/gi, replace: 'realm services' },
  { label: 'Diurnal Harmonic MOS', re: /\bDiurnal\s+Harmonic(?:\s+MOS)?\b/gi, replace: 'forecast modeling' },
  { label: 'Multi-Horizon RLS', re: /\bMulti-Horizon\s+RLS\b/gi, replace: 'adaptive tuning' },
  { label: 'IDERW', re: /\bIDERW\b/gi, replace: 'weighting model' },
  { label: 'Runge-Kutta', re: /\bRunge-Kutta\b/gi, replace: 'simulation step' },
  { label: 'Kuchera', re: /\bKuchera\b/gi, replace: 'snow ratio' },
  { label: 'Dark Sky', re: /\bDark\s+Sky\b/gi, replace: 'weather service' },
  { label: 'AccuWeather', re: /\bAccuWeather\b/gi, replace: 'weather service' },
  { label: 'CARROT', re: /\bCARROT\b/g, replace: 'weather app' },
  { label: 'Windy', re: /\bWindy\b/g, replace: 'weather map' },

  // Lore spoilers (never reveal simulation twist in public notes)
  { label: 'Luminary', re: /\b(?:the\s+)?Luminary\b/gi, replace: 'the Ancient Order' },
  { label: 'proving ground', re: /\bproving\s+ground\b/gi, replace: 'battleground' },
  { label: 'Loop Sync', re: /\bLoop\s+Sync\b/gi, replace: 'realm sync' },
  { label: 'memory-wipe', re: /\bmemory[- ]wipe(?:d|s)?\b/gi, replace: 'forgotten memory' },
  { label: 'abducted souls', re: /\babducted\s+souls?\b/gi, replace: 'lost travelers' },
  { label: 'simulation', re: /\bsimulation\b/gi, replace: 'realm' },

  // Internal tooling / infrastructure terms scrubbed for clean public notes
  { label: 'LD Studio', re: /\bLD\s+Studio\b/gi, replace: 'Codex & Data Tools' },
  { label: 'Godot data registries', re: /\bGodot\s+data\s+registries\b/gi, replace: 'game data registries' },
  { label: 'Godot', re: /\bGodot\b/gi, replace: 'game engine' },
  { label: 'Postgres', re: /\bPostgres\s*\(`[^`]+`\)/gi, replace: 'the realm server' },
  { label: 'Postgres', re: /\bPostgres(?:QL)?\b/gi, replace: 'the realm server' },
  { label: 'EAS OTA', re: /\bEAS\s+OTA\b/gi, replace: 'Over-the-Air' },
  { label: 'local EAS', re: /\blocal\s+EAS\b/gi, replace: 'local release' },
  { label: 'iOS TestFlight', re: /\biOS\s+TestFlight\b/gi, replace: 'iOS beta' },
  { label: 'TestFlight', re: /\bTestFlight\b/gi, replace: 'early beta' },
  { label: 'containerized', re: /\band\s+containerized\s+Codex\s*&\s*Data\s*Tools\s+for\s+24\/7\s+remote\s+hosting/gi, replace: 'with improved cloud reliability' },
];

// Hard-flag check after sanitization for anything unexpected
const AUDIT_PATTERNS = [
  { label: 'TOTK', re: /\bTOTK\b/i },
  { label: 'BotW', re: /\bBotW\b/i },
  { label: 'Zelda', re: /\bZelda\b/i },
  { label: 'Flyff', re: /\bFlyff\b/i },
  { label: 'GW2', re: /\bGW2\b/i },
  { label: 'Guild Wars', re: /\bGuild\s+Wars\b/i },
  { label: 'WoW', re: /\bWoW\b/i },
  { label: 'FFXIV', re: /\bFFXIV\b/i },
  { label: 'Dark Souls', re: /\bDark\s+Souls\b/i },
  { label: 'Panda', re: /\bPanda\b/i },
  { label: 'ZusAPI', re: /\bZ[uü]sAPI\b/i },
  { label: 'Luminary', re: /\bLuminary\b/i },
  { label: 'simulation', re: /\bsimulation\b/i },
  { label: 'proving ground', re: /\bproving\s+ground\b/i },
  { label: 'Loop Sync', re: /\bLoop\s+Sync\b/i },
  { label: 'memory-wipe', re: /\bmemory[- ]wipe/i },
  { label: 'abducted souls', re: /\babducted\s+souls?\b/i },
];

const sanitizationLog = [];

function sanitizeText(text, context) {
  if (!text) return text;
  let result = text;
  for (const rule of SANITIZE_RULES) {
    if (rule.re.test(result)) {
      const before = result;
      rule.re.lastIndex = 0;
      result = result.replace(rule.re, rule.replace);
      if (result !== before) {
        sanitizationLog.push({
          context,
          rule: rule.label,
          before: before.trim().slice(0, 140),
          after: result.trim().slice(0, 140),
        });
      }
    }
    rule.re.lastIndex = 0;
  }
  return result;
}

function parseBulletText(rawLine, context) {
  const cleaned = sanitizeText(rawLine.trim(), context);
  // Match leading **Bold Lead-In**: rest OR **Bold Lead-In** — rest OR **Bold Lead-In** rest
  const m = cleaned.match(/^\*\*([^*]+?)\*\*\s*(?::|—|-)?\s*(.*)$/);
  if (m) {
    return {
      lead: m[1].trim(),
      text: m[2].trim(),
      raw: cleaned,
    };
  }
  return {
    lead: null,
    text: cleaned,
    raw: cleaned,
  };
}

function compareSemverParts(version, prevVersion) {
  const parse = (v) => v.split('.').map((n) => parseInt(n, 10) || 0);
  const cur = parse(version);
  if (!prevVersion) {
    return cur[0] >= 1 && cur[1] === 0 && cur[2] === 0 ? 'major' : 'minor';
  }
  const prev = parse(prevVersion);
  if (cur[0] > prev[0]) return 'major';
  if (cur[1] > prev[1]) return 'minor';
  return 'patch';
}

function stripInlineMarkdownForSearch(str) {
  return String(str || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

function parseChangelog(markdown) {
  const lines = markdown.split(/\r?\n/);
  const releases = [];
  let current = null;
  let currentSection = null;
  let currentBullet = null;
  let skipUnreleased = false;

  const headerRe = /^## \[([^\]]+)\](?:\s+\(Build\s+(\d+)\))?(?:\s+-\s+(\d{4}-\d{2}-\d{2}))?/;
  const sectionRe = /^###\s+(.+)$/;
  const topBulletRe = /^-\s+(.+)$/;
  const subBulletRe = /^(?: {2,}|\t)-\s+(.+)$/;

  for (const line of lines) {
    const headerMatch = line.match(headerRe);
    if (headerMatch) {
      const label = headerMatch[1].trim();
      if (/^unreleased$/i.test(label)) {
        skipUnreleased = true;
        current = null;
        currentSection = null;
        currentBullet = null;
        continue;
      }
      skipUnreleased = false;
      currentSection = null;
      currentBullet = null;
      current = {
        version: label,
        build: headerMatch[2] ? parseInt(headerMatch[2], 10) : null,
        date: headerMatch[3] || null,
        sections: [],
      };
      releases.push(current);
      continue;
    }

    if (skipUnreleased || !current) continue;

    const sectionMatch = line.match(sectionRe);
    if (sectionMatch) {
      const heading = sanitizeText(sectionMatch[1].trim(), `v${current.version} heading`);
      currentSection = { heading, items: [] };
      current.sections.push(currentSection);
      currentBullet = null;
      continue;
    }

    const subMatch = line.match(subBulletRe);
    if (subMatch && currentSection) {
      const parsed = parseBulletText(subMatch[1], `v${current.version}${current.build ? ` b${current.build}` : ''}`);
      if (currentBullet) {
        if (!currentBullet.subItems) currentBullet.subItems = [];
        currentBullet.subItems.push(parsed);
      } else {
        currentSection.items.push(parsed);
      }
      continue;
    }

    const bulletMatch = line.match(topBulletRe);
    if (bulletMatch) {
      if (!currentSection) {
        currentSection = { heading: 'Highlights', items: [] };
        current.sections.push(currentSection);
      }
      currentBullet = parseBulletText(bulletMatch[1], `v${current.version}${current.build ? ` b${current.build}` : ''}`);
      currentSection.items.push(currentBullet);
      continue;
    }

    // Ignore blank lines or stray horizontal rules
    if (!line.trim() || /^---+$/.test(line.trim())) continue;

    // Handle wrapped continuation lines inside a bullet
    if (currentBullet && /^\s+\S/.test(line)) {
      const cont = sanitizeText(line.trim(), `v${current.version}`);
      if (currentBullet.subItems && currentBullet.subItems.length > 0) {
        const lastSub = currentBullet.subItems[currentBullet.subItems.length - 1];
        lastSub.text = lastSub.text ? `${lastSub.text} ${cont}` : cont;
        lastSub.raw = `${lastSub.raw} ${cont}`;
      } else {
        currentBullet.text = currentBullet.text ? `${currentBullet.text} ${cont}` : cont;
        currentBullet.raw = `${currentBullet.raw} ${cont}`;
      }
    }
  }

  // Assign unique IDs and release type (major / minor / patch) comparing oldest -> newest
  const versionCounts = new Map();
  for (const rel of releases) {
    versionCounts.set(rel.version, (versionCounts.get(rel.version) || 0) + 1);
  }

  // Determine semver type from oldest to newest
  const chronological = [...releases].reverse();
  let prevSemver = null;
  for (const rel of chronological) {
    if (prevSemver === rel.version) {
      rel.type = 'patch';
    } else {
      rel.type = compareSemverParts(rel.version, prevSemver);
    }
    prevSemver = rel.version;
  }

  // Build unique URL-safe anchor IDs (newest entry with duplicate version without build gets base id or -bN)
  const usedIds = new Set();
  for (const rel of releases) {
    const isDup = (versionCounts.get(rel.version) || 0) > 1;
    let id = `v${rel.version}`;
    if (isDup && rel.build !== null) {
      id = `v${rel.version}-b${rel.build}`;
    } else if (usedIds.has(id)) {
      let suffix = 2;
      while (usedIds.has(`${id}-${suffix}`)) suffix++;
      id = `${id}-${suffix}`;
    }
    usedIds.add(id);
    rel.id = id;

    // Count items and compact display metadata
    let itemCount = 0;
    for (const sec of rel.sections) {
      for (const item of sec.items) {
        itemCount += 1 + (item.subItems ? item.subItems.length : 0);
      }
    }
    rel.itemCount = itemCount;

    // Clean out raw strings from output to keep JSON compact
    rel.sections = rel.sections.map((sec) => ({
      heading: sec.heading,
      items: sec.items.map((item) => {
        const clean = {
          ...(item.lead ? { lead: item.lead } : {}),
          text: item.text,
        };
        if (item.subItems && item.subItems.length) {
          clean.subItems = item.subItems.map((sub) => ({
            ...(sub.lead ? { lead: sub.lead } : {}),
            text: sub.text,
          }));
        }
        return clean;
      }),
    }));

    // Build concise summary snippet from first bullet for collapsed/jump preview
    const firstSec = rel.sections[0];
    const firstItem = firstSec && firstSec.items[0];
    rel.headline = firstItem
      ? stripInlineMarkdownForSearch(firstItem.lead || firstItem.text).slice(0, 72)
      : `Release ${rel.version}`;
  }

  return releases;
}

function main() {
  if (!fs.existsSync(INPUT_PATH)) {
    console.error(`[ERROR] Input changelog not found: ${INPUT_PATH}`);
    process.exit(1);
  }

  const markdown = fs.readFileSync(INPUT_PATH, 'utf8');
  const releases = parseChangelog(markdown);

  // Final hard-audit pass on serialized output
  const outputObj = {
    generatedAt: new Date().toISOString(),
    latestVersion: releases[0] ? releases[0].version : null,
    latestDate: releases[0] ? releases[0].date : null,
    totalReleases: releases.length,
    counts: {
      major: releases.filter((r) => r.type === 'major').length,
      minor: releases.filter((r) => r.type === 'minor').length,
      patch: releases.filter((r) => r.type === 'patch').length,
    },
    releases,
  };

  const json = JSON.stringify(outputObj, null, 2);

  const remainingFlags = [];
  for (const check of AUDIT_PATTERNS) {
    if (check.re.test(json)) {
      remainingFlags.push(check.label);
    }
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, json + '\n', 'utf8');

  console.log(
    `[OK] Wrote ${outputObj.totalReleases} releases (major=${outputObj.counts.major}, minor=${outputObj.counts.minor}, patch=${outputObj.counts.patch}) to ${OUTPUT_PATH}`
  );
  console.log(`[OK] Latest version: v${outputObj.latestVersion} (${outputObj.latestDate})`);
  console.log(`[OK] Sanitized ${sanitizationLog.length} occurrence(s):`);
  for (const entry of sanitizationLog) {
    console.log(`  - [${entry.context}] (${entry.rule}) "${entry.before}" -> "${entry.after}"`);
  }

  if (remainingFlags.length > 0) {
    console.error(`[ERROR] Remaining forbidden terms detected in output: ${remainingFlags.join(', ')}`);
    process.exit(1);
  }
  console.log('[OK] Confidentiality & spoiler audit passed with 0 remaining hits.');
}

main();
