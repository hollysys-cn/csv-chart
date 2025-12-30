---
description: "Task list template for feature implementation"
---

# 任务列表：Monorepo 仓库搭建与框架初始化

**输入**: 来自 `/specs/001-monorepo-setup/` 的设计文档
**前置条件**: plan.md (必需), spec.md (必需), research.md, data-model.md, contracts/

**测试**: 以下示例包含测试任务。测试是可选的 - 仅在功能规格说明书中明确要求时才包含。

**组织**: 任务按用户故事分组，以便独立实施和测试每个故事。

## 格式: `[ID] [P?] [Story] 描述`

- **[P]**: 可并行执行 (不同文件，无依赖)
- **[Story]**: 该任务所属的用户故事 (例如 US1, US2, US3)
- 在描述中包含确切的文件路径

## 路径约定

- **Monorepo**: `apps/frontend/`, `apps/backend/`, `packages/`
- 路径基于 plan.md 结构

## 阶段 1: 搭建 (共享基础设施)

**目的**: 项目初始化和基本结构

- [ ] T001 创建项目根目录结构和 pnpm-workspace.yaml
- [ ] T002 配置 .npmrc 使用阿里镜像源
- [ ] T003 初始化根 package.json (包含 engines 字段限制 node >=18) 并安装基础开发依赖 (typescript, biome, vitest)
- [ ] T004 配置根目录 biome.json
- [ ] T005 配置根目录 tsconfig.base.json
- [ ] T022 配置 Vitest 根配置并添加示例测试

## 阶段 2: 基础 (阻塞性前置条件)

**目的**: 在任何用户故事实施前必须完成的核心基础设施

- [ ] T006 [US1] 验证 pnpm install 和镜像源配置 (手动或脚本验证)

## 阶段 3: 用户故事 1 - Monorepo 结构与镜像源配置 (P1)

**目标**: 建立工作区和镜像源
**独立测试**: `pnpm install` 成功且速度快，目录结构正确

- [ ] T007 [US1] 创建 apps/ 和 packages/ 目录占位符
- [ ] T008 [US1] 在根 package.json 中添加基础脚本 (dev, build, test, lint)

## 阶段 4: 用户故事 2 - 前端框架初始化 (P2)

**目标**: 初始化 Vue 3 + Vite + Pinia + Element Plus 应用
**独立测试**: `pnpm dev:frontend` 启动欢迎页

- [ ] T009 [US2] 使用 Vite 初始化 apps/frontend (Vue 3 + TS)
- [ ] T010 [US2] 安装前端依赖 (pinia, element-plus, sass 等)
- [ ] T011 [US2] 配置 apps/frontend/vite.config.ts (别名, 插件)
- [ ] T012 [US2] 配置 apps/frontend/tsconfig.json 继承根配置
- [ ] T013 [US2] 创建基础 Vue 组件和 Pinia store 示例
- [ ] T014 [US2] 集成 Element Plus 并创建示例页面
- [ ] T015 [US2] 在根 package.json 添加 dev:frontend 脚本

## 阶段 5: 用户故事 3 - 后端框架初始化 (P2)

**目标**: 初始化 Node.js + Express + TypeScript 应用
**独立测试**: `pnpm dev:backend` 响应健康检查

- [ ] T016 [US3] 初始化 apps/backend (package.json)
- [ ] T017 [US3] 安装后端依赖 (express, cors, dotenv) 和开发依赖 (tsx, @types/node, @types/express)
- [ ] T018 [US3] 配置 apps/backend/tsconfig.json
- [ ] T019 [US3] 创建 apps/backend/src/index.ts 和基础 Express 应用结构
- [ ] T020 [US3] 实现健康检查接口 (GET /)
- [ ] T021 [US3] 在根 package.json 添加 dev:backend 脚本

## 阶段 6: 收尾与跨领域关注点

**目的**: 最终集成检查和清理

- [ ] T023 运行全量 lint 和 test 确保通过
- [ ] T024 更新 README.md (基于 quickstart.md)

## 依赖关系

- US1 (Monorepo 基础) 必须首先完成
- US2 (前端) 和 US3 (后端) 可以并行开发，依赖于 US1

## 并行执行示例

- 开发者 A 完成 US1 后，开发者 B 可以开始 US2，开发者 C 可以开始 US3
