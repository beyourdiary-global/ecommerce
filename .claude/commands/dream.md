# /dream — 复盘·压缩·归纳

> **目的**：把 `session-log.md` 的原始流水整理成干净的长期记忆。
> memory 负责**存下来**，/dream 负责**整理好**。

---

## 执行步骤（Claude 按顺序完成）

### 1. 读取原材料

读取以下三个文件的**当前内容**：
- `.claude/session-log.md` — 原始流水（主要输入）
- `.claude/memory.md` — 现有长期记忆（要合并进去）
- `.claude/learning.md` — 现有错题本（要合并进去）
- `.claude/wiki.md` — 共享约定（可能需要更新）

### 2. 分析 & 归纳

对 `session-log.md` 的内容做以下判断：

**→ memory.md 需要更新什么？**
- 本次 session 完成了哪些事 → 更新"当前焦点"或移入"已完成"
- 做了哪些关键决策（为什么） → 加入"关键决策"
- 留下了哪些未了的线 → 更新"未了的线"
- 原则：**精炼**，删掉能从代码 / git 推断的内容

**→ learning.md 需要 append 什么？**
- 踩过的坑、被纠正的操作、aha moment
- 格式固定：`### YYYY-MM-DD · <标题>` + trigger / what / lesson
- **只 append，永远不删旧条目**

**→ wiki.md 需要更新什么？**
- 确认了新技术选型 → 补充到"技术栈"
- 确认了目录 / 命名约定 → 补充对应章节
- 做了架构决策 → 加一条 ADR

### 3. 写回文件

用 Edit 工具把分析结果写回对应文件。**不要重写整个文件**，只改需要改的部分。

### 4. 清空流水

把 `.claude/session-log.md` 重置为初始状态（保留头部注释，清空所有 entries）：

```markdown
# session-log.md — 原始流水（机器自动写，勿手改）

> PostToolUse hook 自动 append 文件改动；SessionEnd 标记 session 边界。
> 这是 `/dream` 的输入。`/dream` 消化后会把内容归档并清空本文件。

<!-- entries below -->
```

### 5. 汇报

用 2-3 句话告诉用户：
- 这次 session 做了什么（一句话）
- memory / learning / wiki 各更新了什么（各一条）
- 下次 session 从哪里接着做

---

## 💡 设计原则

- **压缩**：10 条流水可能只值 1 条 memory。提炼结论，不搬运流水。
- **分层**：事实性的"做了什么"→ memory；教训类的"踩了什么坑"→ learning；约定类 → wiki。
- **不失真**：learning 的教训永远不改，只加。memory 可以覆盖/精简。
- **减负**：每个文件只存"以后真的会用到"的东西。
