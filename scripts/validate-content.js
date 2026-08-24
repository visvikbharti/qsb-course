#!/usr/bin/env node
// Content contract checker, run in CI before every build:
//   - session frontmatter matches the schema (mirrors src/content/config.ts)
//   - session numbers unique and complete, statuses valid
//   - referenced widgets exist in the registry
//   - notebook / problem_set paths exist under public/
//   - stats collection has one checkpoint per session
//   - absolute internal links in content bodies point at real routes
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const errors = [];
const warnings = [];

function readFrontmatter(file) {
  const src = fs.readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return { fm: null, body: src };
  try {
    return { fm: YAML.parse(m[1]), body: src.slice(m[0].length) };
  } catch (e) {
    errors.push(`${file}: frontmatter does not parse: ${e.message}`);
    return { fm: null, body: '' };
  }
}

function listContent(dir) {
  const full = path.join(root, 'src/content', dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => /\.(md|mdx)$/.test(f))
    .map((f) => path.join(full, f));
}

// Widget slugs from the registry.
const registrySrc = fs.readFileSync(
  path.join(root, 'src/components/widgets/registry.ts'),
  'utf8',
);
const widgetSlugs = new Set(
  [...registrySrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]),
);

// Known routes for internal-link checking.
const knownRoutes = new Set([
  '/', '/about', '/sessions', '/stats', '/widgets', '/capstone', '/resources',
]);
for (let i = 1; i <= 12; i++) knownRoutes.add(`/sessions/${i}`);

const STATUSES = new Set(['draft', 'ready', 'delivered']);
const seenNumbers = new Map();
const sessionFiles = listContent('sessions');

for (const file of sessionFiles) {
  const rel = path.relative(root, file);
  const { fm, body } = readFrontmatter(file);
  if (!fm) {
    errors.push(`${rel}: missing frontmatter`);
    continue;
  }
  const req = (field, type) => {
    if (fm[field] === undefined || fm[field] === null) {
      errors.push(`${rel}: missing required field "${field}"`);
      return false;
    }
    if (type && typeof fm[field] !== type) {
      errors.push(`${rel}: field "${field}" should be ${type}`);
      return false;
    }
    return true;
  };

  req('number', 'number');
  req('title', 'string');
  req('module', 'string');
  req('stats_checkpoint', 'string');
  req('concept_summary', 'string');
  req('verification_exercise', 'string');

  if (fm.number !== undefined) {
    if (seenNumbers.has(fm.number))
      errors.push(`${rel}: duplicate session number ${fm.number} (also in ${seenNumbers.get(fm.number)})`);
    seenNumbers.set(fm.number, rel);
  }
  if (fm.status === undefined || !STATUSES.has(fm.status))
    errors.push(`${rel}: status must be one of draft|ready|delivered, got "${fm.status}"`);

  if (!Array.isArray(fm.biologies) || fm.biologies.length < 1) {
    errors.push(`${rel}: biologies must be a non-empty list`);
  } else {
    for (const b of fm.biologies)
      if (!b || typeof b.field !== 'string' || typeof b.example !== 'string')
        errors.push(`${rel}: each biology needs { field, example }`);
  }

  for (const p of fm.prework ?? []) {
    if (!p.source || !p.locator)
      errors.push(`${rel}: prework entry needs source and locator: ${JSON.stringify(p)}`);
    if (p.url && !/^https?:\/\//.test(p.url))
      errors.push(`${rel}: prework url not absolute: ${p.url}`);
  }

  for (const r of fm.readings ?? []) {
    if (!r.title || !r.authors || !r.year)
      errors.push(`${rel}: reading needs title, authors, year: ${JSON.stringify(r)}`);
    if (r.url && !/^https?:\/\//.test(r.url))
      errors.push(`${rel}: reading url not absolute: ${r.url}`);
    if (!r.url && !r.doi)
      warnings.push(`${rel}: reading "${r.title ?? '?'}" has neither url nor doi`);
  }
  if ((fm.readings ?? []).length && !(fm.readings ?? []).some((r) => r.required))
    warnings.push(`${rel}: no reading marked required`);

  for (const w of fm.widgets ?? [])
    if (!widgetSlugs.has(w))
      errors.push(`${rel}: widget "${w}" not in registry.ts`);

  for (const field of ['notebook', 'problem_set']) {
    const p = fm[field];
    if (p && !fs.existsSync(path.join(root, 'public', p)))
      errors.push(`${rel}: ${field} file missing under public/: ${p}`);
  }

  // Internal links in the body.
  for (const m of body.matchAll(/\]\((\/[^)#?\s]*)/g)) {
    const target = m[1].replace(/\/$/, '') || '/';
    if (target.startsWith('/notebooks/') || target.startsWith('/problems/')) {
      if (!fs.existsSync(path.join(root, 'public', target)))
        errors.push(`${rel}: linked file missing under public/: ${target}`);
    } else if (!knownRoutes.has(target)) {
      errors.push(`${rel}: internal link to unknown route ${target}`);
    }
  }
}

// Completeness: sessions 1..12 present.
for (let n = 1; n <= 12; n++)
  if (!seenNumbers.has(n)) warnings.push(`sessions: session ${n} not yet written`);

// Stats spine: one checkpoint per session.
const statsNumbers = new Map();
for (const file of listContent('stats')) {
  const rel = path.relative(root, file);
  const { fm } = readFrontmatter(file);
  if (!fm) continue;
  if (typeof fm.number !== 'number' || !fm.title || !fm.summary)
    errors.push(`${rel}: stats checkpoint needs number, title, summary`);
  if (statsNumbers.has(fm.number))
    errors.push(`${rel}: duplicate stats checkpoint for session ${fm.number}`);
  statsNumbers.set(fm.number, rel);
}
for (const [n] of seenNumbers)
  if (n >= 1 && !statsNumbers.has(n))
    warnings.push(`stats: no standalone checkpoint file for session ${n}`);

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);
console.log(
  `\n${sessionFiles.length} session file(s), ${statsNumbers.size} stats checkpoint(s): ` +
    `${errors.length} error(s), ${warnings.length} warning(s)`,
);
process.exit(errors.length ? 1 : 0);
