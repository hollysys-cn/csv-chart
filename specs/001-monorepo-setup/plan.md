# 实施计划：Monorepo 仓库搭建与框架初始化

**分支**: `001-monorepo-setup` | **日期**: 2025-12-30 | **规格**: [specs/001-monorepo-setup/spec.md](../spec.md)
**输入**: 来自 `/specs/001-monorepo-setup/spec.md` 的功能规格说明书

**注意**: 此模板由 `/speckit.plan` 命令填充。执行工作流请参见 `.specify/templates/commands/plan.md`。

## 摘要

使用 `pnpm` workspaces 建立 Monorepo 结构，配置阿里镜像源以实现快速依赖安装。初始化一个 Vue 3 + TypeScript 前端应用（使用 Vite, Pinia, Element Plus）和一个 Node.js + TypeScript 后端应用（使用 Express）。配置 Biome 用于代码检查/格式化，配置 Vitest 用于跨工作区的测试。

## 技术背景

**语言/版本**: Node.js >= 18, TypeScript
**主要依赖**: Vue 3, Express, Vite, Pinia, Element Plus, Biome, Vitest
**存储**: N/A (搭建阶段)
**测试**: Vitest
**目标平台**: Web (前端), Node.js Server (后端)
**项目类型**: Monorepo (pnpm workspaces)
**性能目标**: `pnpm install` < 2 分钟
**约束**: 必须使用阿里镜像源 (`https://registry.npmmirror.com`)
**规模/范围**: 初始项目骨架

## 宪章检查

*门禁: 必须在阶段 0 研究前通过。在阶段 1 设计后重新检查。*

- [x] **前端**: Vue 3 + TypeScript (规格确认)
- [x] **后端**: Node.js + TypeScript (规格确认)
- [x] **TDD**: 配置 Vitest 用于测试 (规格确认)
- [x] **分层**: 结构将支持 Service/Controller/View 分离 (规格暗示标准框架)
- [x] **版本控制**: 语义化版本 (宪章要求)

## 项目结构

### 文档 (本功能)

```text
specs/001-monorepo-setup/
├── plan.md              # 本文件
├── research.md          # 阶段 0 输出
├── data-model.md        # 阶段 1 输出 (搭建阶段不适用)
├── quickstart.md        # 阶段 1 输出
├── contracts/           # 阶段 1 输出 (搭建阶段不适用)
└── tasks.md             # 阶段 2 输出
```

### 源代码 (仓库根目录)

```text
/
├── package.json          # 根 package.json (workspaces 配置)
├── pnpm-workspace.yaml   # pnpm workspace 定义
├── .npmrc                # 镜像源配置
├── biome.json            # 代码检查/格式化配置
├── apps/
│   ├── frontend/         # Vue 3 应用
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── backend/          # Express 应用
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
└── packages/             # 共享包 (占位符)
```

**结构决策**: 使用 `pnpm` 管理的 Monorepo，`apps/` 用于应用，`packages/` 用于共享库。

## 复杂度追踪

> **仅当宪章检查有必须证明合理的违规时填写**

| 违规 | 为何需要 | 拒绝更简单替代方案的原因 |
|-----------|------------|-------------------------------------|
| 无 | N/A | N/A |
