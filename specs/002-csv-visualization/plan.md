# 实施计划：CSV 可视化

**分支**: `002-csv-visualization` | **日期**: 2025-12-30 | **规格**: [spec.md](spec.md)
**输入**: 来自 `/specs/002-csv-visualization/spec.md` 的功能规格说明书

**注意**: 此模板由 `/speckit.plan` 命令填充。执行工作流请参阅 `.specify/templates/commands/plan.md`。

## 摘要

本功能实现了一个 CSV 可视化工具，允许用户上传 CSV 文件、预览数据并生成柱状图/折线图。它包含一个全栈实现，包括文件持久化 (Multer + 磁盘)、元数据存储 (Prisma + SQLite) 以及使用 Echarts 的 Vue 3 前端。

## 技术背景

**语言/版本**: Node.js 18+, TypeScript 5.x
**主要依赖**: Express 5, Vue 3, Element Plus, Echarts, Prisma, Multer
**存储**: SQLite (元数据), 本地文件系统 (CSV 文件)
**测试**: Vitest
**目标平台**: Web 浏览器 (现代)
**项目类型**: Monorepo (前端 + 后端)
**性能目标**: 解析/渲染 1MB CSV < 2秒
**约束**: 文件大小限制 5MB
**规模/范围**: MVP, 单实例

## 宪章检查

*门禁: 必须在阶段 0 研究前通过。在阶段 1 设计后重新检查。*

- [x] **前端**: Vue 3 + TypeScript (合规)
- [x] **后端**: Node.js + TypeScript (合规)
- [x] **TDD**: 需要 Vitest 设置 (合规)
- [x] **分层**: Service/Controller 架构 (合规)
- [x] **语言**: 代码/文档使用中文 (合规)

## 项目结构

### 文档 (本功能)

```text
specs/002-csv-visualization/
├── plan.md              # 本文件
├── research.md          # 阶段 0 输出
├── data-model.md        # 阶段 1 输出
├── quickstart.md        # 阶段 1 输出
├── contracts/           # 阶段 1 输出
│   └── api.yaml
└── tasks.md             # 阶段 2 输出
```

### 源代码 (仓库根目录)

```text
apps/backend/
├── src/
│   ├── config/          # 环境配置
│   ├── controllers/     # 请求处理程序
│   ├── middlewares/     # 上传
│   ├── models/          # Prisma 客户端
│   ├── routes/          # API 路由
│   ├── services/        # 业务逻辑
│   ├── types/           # 共享类型
│   ├── utils/           # 辅助工具
│   └── app.ts           # 应用入口
├── prisma/
│   └── schema.prisma    # 数据库模式
└── tests/               # 后端测试

apps/frontend/
├── src/
│   ├── api/             # Axios 实例
│   ├── components/      # 可复用 UI
│   ├── views/           # 页面组件
│   ├── stores/          # Pinia 状态存储
│   ├── types/           # 共享类型
│   └── utils/           # 图表辅助工具
└── tests/               # 前端测试
```

**结构决策**: 包含独立前端 (Vue) 和后端 (Express) 应用的 Monorepo。

## 复杂度跟踪

> **仅在宪章检查有必须辩解的违规时填写**

不适用
