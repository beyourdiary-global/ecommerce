#!/usr/bin/env node
/**
 * SessionEnd hook — 封档
 * 在 session-log.md 打一条分隔线 + 时间戳，提示需要 /dream。
 * 让每次 session 的边界清晰可见，方便 /dream 知道从哪切割。
 */
const fs   = require('fs');
const path = require('path');

const ROOT    = path.resolve(__dirname, '..');
const LOGFILE = path.join(ROOT, 'session-log.md');

const ts  = new Date().toISOString().slice(0, 19).replace('T', ' ');
const sep = `\n<!-- SESSION END ${ts} — run /dream to consolidate -->\n---\n`;

try { fs.appendFileSync(LOGFILE, sep, 'utf8'); } catch { /* best-effort */ }
process.exit(0);
