# wiki.md — 共享墙（多 agent 共用的背景与约定）

> 多个 agent / session 看同一份背景。这里是**一切约定的唯一真相 (source of truth)**。
> 改约定 = 改这里。SessionStart 自动注入。

## 🛍️ 项目是什么
SHOPLINE/EasyStore-style Commerce OS：全渠道电商平台，支持多租户 SaaS、DTC 在线商店、社交电商（WhatsApp/IG/FB）、POS 收银、统一库存 + 订单引擎。

## 🧰 技术栈 (Stack)
- Framework: Next.js 15+ (App Router)
- Language: TypeScript
- DB: PostgreSQL + Prisma ORM
- 样式: Tailwind CSS v4
- 支付: Stripe (订阅 + webhook)
- 队列: BullMQ + Redis (ioredis)
- 校验: Zod
- Auth: NextAuth v5 (beta)

## 📂 目录约定 (Layout)
```
src/
  app/
    (admin)/admin/          # 管理后台（route group）
      products/ orders/ inventory/ social/ pos/ markets/ billing/
      settings/modules/     # 模块可见性控制
    (storefront)/shop/      # 前台商店（route group）
    (pos)/pos/              # POS 收银 App（route group）
    api/                    # API routes
      products/ orders/ markets/ pos/ social/ billing/ modules/ whatsapp/
  components/
    module-gate.tsx         # <ModuleGate> 可见性控制组件
  lib/
    prisma.ts               # Prisma 单例
    modules.ts              # 模块配置 CRUD + MODULE_DEFINITIONS
prisma/
  schema.prisma             # 所有数据模型
```

## 🔤 命名约定 (Conventions)
- 组件：PascalCase（文件名 kebab-case，如 `module-gate.tsx`）
- 路由文件：`page.tsx` / `layout.tsx` / `route.ts`（Next.js 约定）
- Server Action 文件：`actions.ts`（同目录）
- 变量 / 函数：camelCase
- 数据库模型：PascalCase（Prisma 生成）
- API 路由：REST，URL kebab-case

## 📖 术语表 (Glossary)
- **Tenant**：一个商家账号（多租户隔离单元）
- **Store**：Tenant 下的一个店铺（可多个）
- **Market**：跨国销售市场（独立货币/定价）
- **ModuleKey**：`STORE | SOCIAL_COMMERCE | POS | BILLING | MARKETS | INVENTORY`
- **ModuleGate**：React 组件，根据 `isEnabled` 控制渲染
- **POSSession**：收银员开档到关档的一次 POS 会话

## 🏛️ 架构决策 (ADR 简版)
- 2026-06-16 · 项目记忆系统用 in-repo 文件 + hooks —— 为了可提交、可共享、可强制执行
- 2026-06-16 · 模块可见性用 `ModuleConfig` 表（per tenant, per module）+ `ModuleGate` 组件；默认全部 ON，admin 可关闭
- 2026-06-16 · Route groups `(admin)` / `(storefront)` / `(pos)` 共享根 layout 但各用独立 layout，避免样式冲突
- 2026-06-16 · Server Actions（`actions.ts`）处理表单/toggle；API routes 处理外部 webhook（Stripe, WhatsApp）
