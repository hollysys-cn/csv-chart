# CSV Chart Monorepo

## 简介

这是一个基于 Monorepo 架构的全栈项目，包含 Vue 3 前端和 Express 后端。

## 技术栈

- **包管理器**: pnpm (Workspaces)
- **前端**: Vue 3, TypeScript, Vite, Pinia, Element Plus
- **后端**: Node.js, TypeScript, Express
- **工具链**: Biome (Lint/Format), Vitest (Test)

## 快速开始

### 前置条件

- Node.js >= 18
- pnpm >= 8

### 安装

```bash
pnpm install
```

### 开发

启动所有服务:
```bash
pnpm dev
```

仅启动前端:
```bash
pnpm dev:frontend
```

仅启动后端:
```bash
pnpm dev:backend
```

### 测试与代码检查

运行测试:
```bash
pnpm test
```

运行代码检查:
```bash
pnpm lint
```

## 目录结构

- `apps/frontend`: 前端应用
- `apps/backend`: 后端应用
- `packages/`: 共享包
