#!/usr/bin/env node
// Team mode hook for the agent team.
//
// Usage:
//   node ekip-modu.js prompt   UserPromptSubmit: reads /ekip-baslat [mode] and /ekip-bitir
//                              from the prompt, saves the mode, and adds one context line.
//   node ekip-modu.js guard    PreToolUse (Agent|Task): blocks subagents when the mode is "kapali".
//   node ekip-modu.js get      Prints the current mode.
//
// The mode lives in ~/.claude/state/ekip-modu. A missing or invalid file means "otomatik".
// Any error is swallowed: a broken hook must never block the user's prompt.

const fs = require('fs');
const path = require('path');
const os = require('os');

const MODES = ['otomatik', 'kucuk', 'orta', 'buyuk', 'kapali'];
const SWITCHABLE = ['otomatik', 'kucuk', 'orta', 'buyuk'];
const DEFAULT_MODE = 'otomatik';
const STATE_FILE = process.env.EKIP_MODU_FILE ||
  path.join(os.homedir(), '.claude', 'state', 'ekip-modu');

const RULES = {
  otomatik: 'tembel ekip; işi önce ana oturum yapar, ilk satırda "Mod · MCP · Bütçe" duyurur; agent yalnızca kanıtla (test 2 kez kırık, 3+ dosya, hassas alan) ve ilgili departmandan 1 kişi; L iş için sor.',
  kucuk: 'en çok 1 uzman agent (sonnet/haiku); dispatcher, orchestrator ve inceleme zinciri yok; testi ana oturum çalıştırır.',
  orta: 'ilgili uzman, ardından code-reviewer; dispatcher yalnızca /yap ile.',
  buyuk: 'tam akış: orchestrator → advisor → test-engineer → uzman → code-reviewer + security-auditor → docs-writer.',
  kapali: 'alt agent başlatma; ana oturum işi tek başına yapar.',
};

function readMode() {
  try {
    const m = fs.readFileSync(STATE_FILE, 'utf8').trim();
    return MODES.includes(m) ? m : DEFAULT_MODE;
  } catch {
    return DEFAULT_MODE;
  }
}

function writeMode(mode) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, mode + '\n', 'utf8');
}

// Returns the mode a prompt switches to, or null if the prompt is not a team command.
function modeFromPrompt(prompt) {
  const text = String(prompt || '').trim().toLowerCase();
  if (/^\/ekip-bitir\b/.test(text)) return 'kapali';
  const m = text.match(/^\/ekip-baslat\b\s*(\S*)/);
  if (!m) return null;
  const arg = m[1]
    .replace(/ü/g, 'u').replace(/ç/g, 'c').replace(/ı/g, 'i').replace(/ö/g, 'o');
  if (!arg) return DEFAULT_MODE;
  return SWITCHABLE.includes(arg) ? arg : null;
}

function readStdin() {
  try {
    return JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  } catch {
    return {};
  }
}

function contextLine(mode) {
  return `EKİP MODU: ${mode} — ${RULES[mode]}`;
}

function runPrompt() {
  const input = readStdin();
  const next = modeFromPrompt(input.prompt);
  let warn = '';
  if (next) {
    try {
      writeMode(next);
    } catch {
      warn = ' (UYARI: mod dosyası yazılamadı; sonraki mesajda eski mod geçerli olabilir)';
    }
  }
  const mode = next || readMode();
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: contextLine(mode) + warn,
    },
  }));
}

function runGuard() {
  readStdin();
  if (readMode() !== 'kapali') return;
  process.stderr.write('Ekip kapalı (/ekip-bitir). Alt agent başlatma; işi ana oturumda yap. Açmak için: /ekip-baslat [otomatik|kucuk|orta|buyuk]\n');
  process.exit(2);
}

if (require.main === module) {
  const cmd = process.argv[2];
  try {
    if (cmd === 'prompt') runPrompt();
    else if (cmd === 'guard') runGuard();
    else if (cmd === 'get') process.stdout.write(readMode() + '\n');
  } catch {
    // Never block the user on a hook failure.
  }
}

module.exports = { modeFromPrompt, readMode, writeMode, contextLine, MODES, DEFAULT_MODE };
