#!/usr/bin/env node
// Validate the agentcompanies.io v1 wrapper layered on top of the SKILL.md files.
// Walks COMPANY/TEAM/AGENTS/PROJECT/TASK manifests, indexes by slug, then checks
// every reference (team, manager, reportsTo, skills, assignee, project, dependsOn,
// includes) resolves to an existing manifest or SKILL folder.
//
// Usage: node scripts/validate-agentcompanies.js
// Exit code: 0 = ok, 1 = errors found.

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const fail = (file, msg) => errors.push(`${path.relative(ROOT, file)}: ${msg}`);

// ─── tiny targeted YAML reader (we control the shape, avoid deps) ────────────

function readFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  return m[1];
}

// Strip a trailing YAML comment (` # ...`) from an unquoted scalar.
// Comments must be preceded by whitespace per YAML spec; we don't quote `#` in values.
const stripComment = v => v.replace(/\s+#.*$/, '').trim();

function getScalar(yaml, key) {
  const m = yaml.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'));
  if (!m) return null;
  return stripComment(m[1]).replace(/^['"]|['"]$/g, '').trim();
}

function getList(yaml, key) {
  // matches:
  //   key:
  //     - item1
  //     - item2
  // returns string[] of plain scalar items, ignoring object items.
  const re = new RegExp(`^${key}:\\s*\\n((?:[ \\t]+-[^\\n]*\\n?)+)`, 'm');
  const m = yaml.match(re);
  if (!m) return [];
  return m[1]
    .split('\n')
    .map(line => line.match(/^\s+-\s+(.+?)\s*$/))
    .filter(Boolean)
    .map(mm => stripComment(mm[1]).replace(/^['"]|['"]$/g, '').trim())
    .filter(item => item && !item.includes(':')); // drop kv-object items like `- repository: ...`
}

function getNestedList(yaml, parent, child) {
  // matches `parent:` block, then within it `  child:\n    - item`
  const blockRe = new RegExp(`^${parent}:\\s*\\n((?:[ \\t]+[^\\n]*\\n?)+)`, 'm');
  const m = yaml.match(blockRe);
  if (!m) return [];
  // dedent the block by one level so getList works at the new top
  const block = m[1].replace(/^  /gm, '');
  return getList(block, child);
}

// ─── walk the repo ───────────────────────────────────────────────────────────

function walk(dir, accept) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    let entries;
    try { entries = fs.readdirSync(cur, { withFileTypes: true }); }
    catch { continue; }
    for (const e of entries) {
      if (e.name.startsWith('.') || e.name === 'node_modules') continue;
      // Skip template scaffolding (placeholder slugs aren't meant to resolve).
      if (e.name === '_template') continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) stack.push(full);
      else if (accept(e.name, full)) out.push(full);
    }
  }
  return out;
}

const manifestFiles = walk(ROOT, name =>
  ['COMPANY.md', 'TEAM.md', 'AGENTS.md', 'PROJECT.md', 'TASK.md', 'SKILL.md'].includes(name),
);

// ─── index by kind + slug ────────────────────────────────────────────────────

const index = { company: new Map(), team: new Map(), agent: new Map(), project: new Map(), task: new Map(), skill: new Map() };

const KIND_BY_FILENAME = {
  'COMPANY.md': 'company',
  'TEAM.md': 'team',
  'AGENTS.md': 'agent',
  'PROJECT.md': 'project',
  'TASK.md': 'task',
  'SKILL.md': 'skill',
};

const parsed = []; // { file, kind, yaml, slug, dir }

for (const file of manifestFiles) {
  const filename = path.basename(file);
  const kind = KIND_BY_FILENAME[filename];
  const yaml = readFrontmatter(file);
  if (!yaml) {
    if (kind !== 'skill') fail(file, 'missing or malformed frontmatter');
    continue;
  }
  const slug = getScalar(yaml, 'slug') || getScalar(yaml, 'name');
  if (!slug) {
    fail(file, 'missing slug (and no name fallback)');
    continue;
  }
  // SKILL slug = upstream skill name; trust the filename's parent dir
  const effectiveSlug = kind === 'skill' ? path.basename(path.dirname(file)) : slug;

  if (index[kind].has(effectiveSlug)) {
    fail(file, `duplicate ${kind} slug "${effectiveSlug}" (also in ${path.relative(ROOT, index[kind].get(effectiveSlug).file)})`);
  } else {
    const entry = { file, kind, yaml, slug: effectiveSlug, dir: path.dirname(file) };
    index[kind].set(effectiveSlug, entry);
    parsed.push(entry);
  }
}

// ─── checks ──────────────────────────────────────────────────────────────────

function mustExist(file, kind, slug, label) {
  if (!slug) return;
  if (!index[kind].has(slug)) fail(file, `${label} → unknown ${kind} "${slug}"`);
}

for (const m of parsed) {
  if (m.kind === 'company') {
    for (const t of getList(m.yaml, 'teams')) mustExist(m.file, 'team', t, 'teams[]');
  }

  if (m.kind === 'team') {
    mustExist(m.file, 'agent', getScalar(m.yaml, 'manager'), 'manager');
    for (const inc of getList(m.yaml, 'includes')) {
      const full = path.resolve(ROOT, inc);
      if (!fs.existsSync(full)) fail(m.file, `includes[] → missing path "${inc}"`);
    }
  }

  if (m.kind === 'agent') {
    mustExist(m.file, 'team', getScalar(m.yaml, 'reportsTo'), 'reportsTo');
    for (const s of getList(m.yaml, 'skills')) mustExist(m.file, 'skill', s, 'skills[]');
  }

  if (m.kind === 'project') {
    const projectSlug = m.slug;
    for (const t of getList(m.yaml, 'tasks')) {
      const task = index.task.get(t);
      if (!task) { fail(m.file, `tasks[] → unknown task "${t}"`); continue; }
      const taskProject = getScalar(task.yaml, 'project');
      if (taskProject !== projectSlug) {
        fail(m.file, `tasks[] → "${t}" has project="${taskProject}" (expected "${projectSlug}")`);
      }
    }
  }

  if (m.kind === 'task') {
    mustExist(m.file, 'agent', getScalar(m.yaml, 'assignee'), 'assignee');
    const projectSlug = getScalar(m.yaml, 'project');
    mustExist(m.file, 'project', projectSlug, 'project');
    // dependsOn lives under metadata: as a list
    for (const dep of getNestedList(m.yaml, 'metadata', 'dependsOn')) {
      const depTask = index.task.get(dep);
      if (!depTask) { fail(m.file, `metadata.dependsOn[] → unknown task "${dep}"`); continue; }
      const depProject = getScalar(depTask.yaml, 'project');
      if (depProject !== projectSlug) {
        fail(m.file, `metadata.dependsOn[] → "${dep}" belongs to project "${depProject}", not "${projectSlug}"`);
      }
    }
  }
}

// ─── report ──────────────────────────────────────────────────────────────────

const counts = Object.fromEntries(Object.entries(index).map(([k, v]) => [k, v.size]));
const summary = Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(', ');
console.log(`Indexed: ${summary}`);

if (errors.length) {
  console.error(`\n✗ ${errors.length} error${errors.length > 1 ? 's' : ''}:\n`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

console.log('✓ all references resolve');
