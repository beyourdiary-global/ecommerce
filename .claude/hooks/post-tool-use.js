#!/usr/bin/env node
/**
 * PostToolUse hook — 捕获
 * 每次 Edit / Write 工具执行后，把"谁改了什么"自动 append 到 session-log.md。
 * 输入从 stdin 读取 (JSON)，格式由 Claude Code 决定。
 */
const fs   = require('fs');
const path = require('path');

const ROOT    = path.resolve(__dirname, '..');
const LOGFILE = path.join(ROOT, 'session-log.md');

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { raw += chunk; });
process.stdin.on('end', () => {
  let event;
  try { event = JSON.parse(raw); } catch { process.exit(0); }

  const tool   = event.tool_name || event.tool || '';
  const input  = event.tool_input || event.input || {};
  const output = event.tool_response || event.output || {};

  // 只关心写文件类操作
  if (!['Edit', 'Write', 'NotebookEdit'].includes(tool)) process.exit(0);

  const filePath = input.file_path || input.path || '?';
  const relPath  = path.relative(path.resolve(ROOT, '..'), filePath) || filePath;
  const ts       = new Date().toISOString().slice(0, 19).replace('T', ' ');

  const line = `- \`${ts}\` [${tool}] \`${relPath}\`\n`;

  try { fs.appendFileSync(LOGFILE, line, 'utf8'); } catch { /* best-effort */ }
  process.exit(0);
});
