// Run: node --test hooks/
// Repo consistency checks for agents, departments, skills and commands.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const mdFiles = (dir) =>
  fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.md'));

function frontmatter(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

test('every department agent has a file and every agent file is in a department', () => {
  const depts = readJson('departments.json');
  const listed = new Set();
  const missing = [];
  for (const [dept, names] of Object.entries(depts)) {
    for (const name of names) {
      listed.add(name);
      if (!fs.existsSync(path.join(ROOT, 'agents', `${name}.md`))) {
        missing.push(`${dept}/${name}`);
      }
    }
  }
  assert.deepStrictEqual(missing, [], `missing agent files: ${missing.join(', ')}`);
  const orphans = mdFiles('agents')
    .map((f) => f.replace(/\.md$/, ''))
    .filter((n) => !listed.has(n));
  assert.deepStrictEqual(orphans, [], `agents in no department: ${orphans.join(', ')}`);
});

test('agent frontmatter is valid', () => {
  const problems = [];
  for (const f of mdFiles('agents')) {
    const fm = frontmatter(path.join(ROOT, 'agents', f));
    if (!fm) {
      problems.push(`${f}: no frontmatter`);
      continue;
    }
    if (fm.name !== f.replace(/\.md$/, '')) problems.push(`${f}: name "${fm.name}" != file name`);
    if (!fm.description) problems.push(`${f}: empty description`);
    if (!fm.tools) problems.push(`${f}: missing tools`);
    if (!['haiku', 'sonnet', 'opus'].includes(fm.model)) problems.push(`${f}: bad model "${fm.model}"`);
  }
  assert.deepStrictEqual(problems, [], problems.join('\n'));
});

test('skill-departments has no duplicate skills and no empty department', () => {
  const depts = readJson('skill-departments.json');
  const seen = new Map();
  const problems = [];
  for (const [dept, skills] of Object.entries(depts)) {
    if (!Array.isArray(skills) || skills.length === 0) problems.push(`${dept}: empty`);
    for (const s of skills || []) {
      if (seen.has(s)) problems.push(`${s}: in ${seen.get(s)} and ${dept}`);
      else seen.set(s, dept);
    }
  }
  assert.deepStrictEqual(problems, [], problems.join('\n'));
});

test('every command has a description in frontmatter', () => {
  const problems = [];
  for (const f of mdFiles('commands')) {
    const fm = frontmatter(path.join(ROOT, 'commands', f));
    if (!fm || !fm.description) problems.push(`${f}: no description`);
  }
  assert.deepStrictEqual(problems, [], problems.join('\n'));
});

// Drift guard for the live team map (separate project). Skipped when the map folder is absent.
test('every repo agent is listed in the team map (ekip-dallari.ts)', (t) => {
  const mapFile = process.env.EKIP_HARITASI_DALLARI ||
    path.join(os.homedir(), 'claude-modlari', 'ekip-haritasi', 'hooks', 'ekip-dallari.ts');
  if (!fs.existsSync(mapFile)) return t.skip('team map folder not found');
  const mapped = new Set([...fs.readFileSync(mapFile, 'utf8').matchAll(/'([a-z0-9-]+)'/g)].map(m => m[1]));
  const root = path.join(__dirname, '..', 'agents');
  const missing = fs.readdirSync(root).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3))
    .filter(a => !mapped.has(a));
  assert.deepStrictEqual(missing, []);
});
