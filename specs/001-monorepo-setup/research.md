# 研究报告：Monorepo 仓库搭建与框架初始化

**功能**: Monorepo 搭建
**日期**: 2025-12-30

## 1. Monorepo 工具

### 决策: pnpm workspaces
**理由**:
- 原生支持 workspaces。
- 高效的磁盘空间使用 (内容寻址存储)。
- 严格的依赖管理 (防止幽灵依赖)。
- 快速的安装速度 (对 SC-001 至关重要)。

**配置**:
- `pnpm-workspace.yaml`: 定义工作区根目录。
- `.npmrc`: `shamefully-hoist=true` (可选，但某些工具可能需要), `registry=https://registry.npmmirror.com/`。

## 2. 前端技术栈

### 决策: Vue 3 + Vite + Pinia + Element Plus
**理由**:
- **Vue 3**: 宪章要求。
- **Vite**: 快速开发服务器，Vue 3 的标准配置。
- **Pinia**: Vue 3 的标准状态管理。
- **Element Plus**: 宪章要求的 UI 库。

**最佳实践**:
- 使用 `create-vue` 或 `npm create vite` 作为起点，但需适配 Monorepo。
- 尽可能将通用的 devDependencies (如 `typescript`, `vite`, `vitest`) 提升到根目录，或者为了避免版本冲突保持在本地。对于此 MVP，保持本地隔离更安全。

## 3. 后端技术栈

### 决策: Node.js + Express + TypeScript
**理由**:
- **Express**: 成熟，广泛使用，适合 MVP 的简单性。
- **TypeScript**: 宪章要求。

**最佳实践**:
- 使用 `ts-node-dev` 或 `tsx` 进行开发 (快速重启)。
- 严格的 `tsconfig.json` 设置 (`strict: true`)。

## 4. 工具与质量

### 决策: Biome
**理由**:
- 快速 (基于 Rust)。
- 统一的 Lint 和 Format (替代 ESLint + Prettier)。
- 零配置理念符合“简单性”原则。

### 决策: Vitest
**理由**:
- 原生 Vite 支持。
- 执行速度快。
- 兼容 Jest API。
- 支持浏览器环境 (前端) 和 Node 环境 (后端)。

## 5. 镜像源配置

### 决策: 阿里镜像源
**理由**:
- 国内访问速度要求。
- URL: `https://registry.npmmirror.com/`

**实施**:
- 在项目级 `.npmrc` 中设置，确保所有开发者自动使用。
