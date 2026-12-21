// Run: node --test hooks/
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const SCRIPT = path.join(__dirname, 'ekip-modu.js');
const { modeFromPrompt } = require('./ekip-modu.js');

function tmpState() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ekip-modu-'));
  return path.join(dir, 'state', 'ekip-modu');
}

function run(cmd, file, input) {
  return spawnSync(process.execPath, [SCRIPT, cmd], {
    input: JSON.stringify(input || {}),
    env: { ...process.env, EKIP_MODU_FILE: file },
    encoding: 'utf8',
  });
}

test('parses team commands', () => {
  assert.strictEqual(modeFromPrompt('/ekip-baslat'), 'otomatik');
  assert.strictEqual(modeFromPrompt('/ekip-baslat otomatik'), 'otomatik');
  assert.strictEqual(modeFromPrompt('/ekip-baslat orta'), 'orta');
  assert.strictEqual(modeFromPrompt('/ekip-baslat kucuk'), 'kucuk');
  assert.strictEqual(modeFromPrompt('/ekip-baslat küçük'), 'kucuk');
  assert.strictEqual(modeFromPrompt('  /ekip-baslat BUYUK'), 'buyuk');
  assert.strictEqual(modeFromPrompt('/ekip-bitir'), 'kapali');
  assert.strictEqual(modeFromPrompt('/ekip-baslat orta login ekranına doğrulama ekle'), 'orta');
  assert.strictEqual(modeFromPrompt('/prompt şunu yap'), null);
  assert.strictEqual(modeFromPrompt('/ekip-baslat dev'), null);
  assert.strictEqual(modeFromPrompt('/ekip'), null);
  assert.strictEqual(modeFromPrompt('/ekip-baslatma'), null);
  assert.strictEqual(modeFromPrompt('bir şey yap /ekip-bitir'), null);
  assert.strictEqual(modeFromPrompt(undefined), null);
});

test('default mode is otomatik when no state file', () => {
  const file = tmpState();
  const r = run('prompt', file, { prompt: 'merhaba' });
  const out = JSON.parse(r.stdout);
  assert.match(out.hookSpecificOutput.additionalContext, /^EKİP MODU: otomatik/);
  assert.ok(!fs.existsSync(file));
});

test('command saves mode and later prompts keep it', () => {
  const file = tmpState();
  run('prompt', file, { prompt: '/ekip-baslat kucuk' });
  assert.strictEqual(fs.readFileSync(file, 'utf8').trim(), 'kucuk');
  const r = run('prompt', file, { prompt: 'şunu düzelt' });
  assert.match(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /^EKİP MODU: kucuk/);
});

test('guard blocks subagents only when kapali', () => {
  const file = tmpState();
  assert.strictEqual(run('guard', file).status, 0);
  run('prompt', file, { prompt: '/ekip-bitir' });
  const r = run('guard', file, { tool_name: 'Agent' });
  assert.strictEqual(r.status, 2);
  assert.match(r.stderr, /Ekip kapalı/);
  run('prompt', file, { prompt: '/ekip-baslat buyuk' });
  assert.strictEqual(run('guard', file).status, 0);
});

test('invalid state file falls back to otomatik', () => {
  const file = tmpState();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, 'garbage');
  assert.strictEqual(run('get', file).stdout.trim(), 'otomatik');
});

test('bad stdin never fails the prompt hook', () => {
  const file = tmpState();
  const r = spawnSync(process.execPath, [SCRIPT, 'prompt'], {
    input: 'not json',
    env: { ...process.env, EKIP_MODU_FILE: file },
    encoding: 'utf8',
  });
  assert.strictEqual(r.status, 0);
  assert.match(r.stdout, /EKİP MODU: otomatik/);
});

test('prompt hook still prints the mode line when the state file cannot be written', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ekip-modu-'));
  const blocker = path.join(dir, 'blocker');
  fs.writeFileSync(blocker, 'x');
  const r = run('prompt', path.join(blocker, 'state', 'ekip-modu'), { prompt: '/ekip-bitir' });
  assert.strictEqual(r.status, 0);
  const ctx = JSON.parse(r.stdout).hookSpecificOutput.additionalContext;
  assert.match(ctx, /EKİP MODU: kapali/);
  assert.match(ctx, /UYARI/);
});

test('mode is per project: /ekip-bitir in one folder does not block another', () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'ekip-home-'));
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  delete env.EKIP_MODU_FILE;
  const hook = (cmd, input) => spawnSync(process.execPath, [SCRIPT, cmd], {
    input: JSON.stringify(input), env, encoding: 'utf8',
  });
  const a = path.join(home, 'projA');
  const b = path.join(home, 'projB');
  hook('prompt', { prompt: '/ekip-bitir', cwd: a });
  assert.strictEqual(hook('guard', { cwd: a }).status, 2);
  assert.strictEqual(hook('guard', { cwd: b }).status, 0);
  assert.match(JSON.parse(hook('prompt', { prompt: 'x', cwd: b }).stdout).hookSpecificOutput.additionalContext, /EKİP MODU: otomatik/);
  assert.match(JSON.parse(hook('prompt', { prompt: 'x', cwd: a }).stdout).hookSpecificOutput.additionalContext, /EKİP MODU: kapali/);
});

test('a project without its own file falls back to the global mode file', () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'ekip-home-'));
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  delete env.EKIP_MODU_FILE;
  fs.mkdirSync(path.join(home, '.claude', 'state'), { recursive: true });
  fs.writeFileSync(path.join(home, '.claude', 'state', 'ekip-modu'), 'orta\n');
  const r = spawnSync(process.execPath, [SCRIPT, 'prompt'], {
    input: JSON.stringify({ prompt: 'x', cwd: path.join(home, 'new-project') }), env, encoding: 'utf8',
  });
  assert.match(JSON.parse(r.stdout).hookSpecificOutput.additionalContext, /EKİP MODU: orta/);
});
