# CLAUDE.md — 项目规矩 (auto-loaded every session)

> 这是 **Next.js ecommerce** 项目。本文件每次对话自动加载，定义"规矩"与"记忆系统"协议。
> memory 负责**存下来**，dreaming 负责**整理好**。记忆不是越多越好，而是**该想起来时能想起来**。

## 🗺️ 记忆系统地图

| 文件 | 角色 | 谁写 | 何时读 |
|---|---|---|---|
| `CLAUDE.md` | 立规矩 | 人 | 每次自动加载 |
| `.claude/memory.md` | 记笔记（长期·精炼） | `/dream` 整理 | SessionStart hook 自动注入 |
| `.claude/learning.md` | 错题本（踩坑/纠正/aha） | 随手 append | SessionStart hook 自动注入 |
| `.claude/wiki.md` | 共享墙（约定/架构） | 人 + agent | SessionStart hook 自动注入 |
| `.claude/session-log.md` | 原始流水（自动捕获） | hook 自动写 | `/dream` 时读 |

## 🪝 三个 hook（靠流程，不靠自觉）

- **SessionStart** → 把 memory + learning + wiki 注入上下文（**回忆**）
- **PostToolUse** → 每次改文件自动写一条流水到 `session-log.md`（**捕获**）
- **SessionEnd** → 在流水里标记 session 边界、提示需要 `/dream`（**封档**）

## 📏 规矩 (rules)

1. **先回忆**：SessionStart 已把 memory/learning/wiki 注入上下文 —— 动手前先看，别重复踩过的坑。
2. **守约定**：写代码遵守 `.claude/wiki.md` 的约定（命名、目录、技术选型）。冲突以 wiki 为准；要改约定先改 wiki。
3. **错就记**：被纠正、踩坑、或有 "aha" 时，**立刻** append 一条到 `.claude/learning.md`（格式见该文件）。不要等到最后。
4. **该想起来时想起来**：只记"以后还会用到、且无法从代码/git 推断"的东西。能从代码读出来的别记。
5. **定期做梦**：阶段收尾或 session 结束时跑 `/dream`，把 `session-log.md` 压缩进 memory/learning/wiki，再清空流水。

## ⌨️ 编码约定（占位 — 详见 `.claude/wiki.md`）

- 框架：Next.js (App Router) + TypeScript
- 包管理 / DB / 样式 / 支付：待定
- 一切技术约定的**唯一真相**在 `.claude/wiki.md`
