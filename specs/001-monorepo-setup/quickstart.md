# 快速开始：Monorepo 搭建

**功能**: Monorepo 搭建
**分支**: `001-monorepo-setup`

## 前置条件

- Node.js >= 18
- pnpm >= 8 (`npm install -g pnpm`)

## 安装

1. 克隆仓库:
   ```bash
   git clone <repo-url>
   cd csv-chart
   ```

2. 安装依赖 (自动使用阿里镜像源):
   ```bash
   pnpm install
   ```

## 开发

### 启动所有服务
```bash
pnpm dev
```

### 仅启动前端
```bash
pnpm dev:frontend
# 访问 http://localhost:5173
```

### 仅启动后端
```bash
pnpm dev:backend
# 访问 http://localhost:3000
```

## 测试与质量

### 运行测试
```bash
pnpm test
```

### 运行代码检查
```bash
pnpm lint
```

## 项目结构

- `apps/frontend`: Vue 3 应用
- `apps/backend`: Express 应用
- `packages/`: 共享库 (未来使用)
