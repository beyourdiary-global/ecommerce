# learning.md — 错题本（append-only）

> 踩坑、被纠正、aha moment —— **随手 append，不删旧的**。
> `/dream` 只做合并去重，**从不丢教训**。最值钱的记忆都在这。

## 格式

```
### YYYY-MM-DD · <一句话标题>
- **触发 (trigger)**：当时在做什么
- **坑 / 纠正 (what)**：发生了什么 / 错在哪
- **教训 (lesson)**：下次怎么做
```

---

### 2026-06-16 · 记忆系统初始化（示例条目）
- **触发**：搭建 CLAUDE.md / memory / learning / wiki + 3 个 hook
- **坑 / 纠正**：项目目录是空的，记忆系统得从零自举；hook 路径要对 Windows 鲁棒
- **教训**：hook 脚本用 Node + `__dirname` 定位文件，不依赖 cwd；本示例条目保留作格式参考，真实教训往下 append
