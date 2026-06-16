#!/usr/bin/env node
/**
 * SessionStart hook — 回忆
 * 把 memory.md / learning.md / wiki.md 打印到 stdout，
 * Claude Code 会把它注入上下文，让 Claude 在开口前先"回忆"。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');   // .claude/
const PROJECT = path.resolve(ROOT, '..');     // project root

function readIfExists(filePath) {
  try { return fs.readFileSync(filePath, 'utf8'); }
  catch { return null; }
}

const memory  = readIfExists(path.join(ROOT, 'memory.md'));
const learning = readIfExists(path.join(ROOT, 'learning.md'));
const wiki    = readIfExists(path.join(ROOT, 'wiki.md'));

const sections = [];

if (memory)  sections.push(`## 📒 memory.md (长期记忆)\n${memory}`);
if (learning) sections.push(`## 📕 learning.md (错题本)\n${learning}`);
if (wiki)    sections.push(`## 📗 wiki.md (共享约定)\n${wiki}`);

if (sections.length) {
  console.log('<!-- MEMORY SYSTEM: session start recall -->');
  console.log(sections.join('\n\n---\n\n'));
  console.log('<!-- END MEMORY SYSTEM -->');
}
