# 任务列表：CSV 可视化

**功能分支**: `002-csv-visualization`
**状态**: 完成

## 依赖关系图

```mermaid
graph TD
    Setup[Phase 1: Setup] --> Foundational[Phase 2: Foundational]
    Foundational --> US1[Phase 3: US1 Upload & Preview]
    US1 --> US2[Phase 4: US2 Render Chart]
    US2 --> US3[Phase 5: US3 Switch Chart Type]
    Foundational --> US4[Phase 6: US4 File Library]
    US3 --> Polish[Phase 7: Polish]
    US4 --> Polish
```

## 实施策略

我们将采用 MVP 优先的策略。首先构建核心的上传和预览功能（US1），然后是图表渲染（US2）。文件库功能（US4）虽然重要，但可以在核心可视化流程工作后并行开发。所有代码和文档均使用中文。

## Phase 1: Setup (Project Initialization)

**目标**: 准备开发环境和依赖项。

- [x] T001 安装后端依赖 (multer, prisma) 到 `apps/backend/package.json`
- [x] T002 安装前端依赖 (echarts, papaparse, element-plus) 到 `apps/frontend/package.json`
- [x] T003 初始化 Prisma Schema 并配置 SQLite 连接在 `apps/backend/prisma/schema.prisma`
- [x] T004 配置 Multer 上传目录和中间件在 `apps/backend/src/middlewares/upload.ts`

## Phase 2: Foundational (Blocking Prerequisites)

**目标**: 建立数据模型和基础 API 结构。

- [x] T005 定义 File 数据模型在 `apps/backend/prisma/schema.prisma`
- [x] T006 [P] 生成 Prisma Client (`npx prisma generate`)
- [x] T007 [P] 创建数据库迁移 (`npx prisma migrate dev`)
- [x] T008 定义共享 TypeScript 接口 (FileMetadata, ChartConfig) 在 `apps/backend/src/types/shared.ts` (前端手动同步以保持简单)
- [x] T009 创建基础 API 路由结构在 `apps/backend/src/routes/fileRoutes.ts`

## Phase 3: User Story 1 - Upload & Preview Data (P1)

**目标**: 用户可以上传 CSV 并查看表格数据。
**独立测试**: 上传 CSV 后，前端控制台或页面应显示解析后的 JSON 数据。

- [x] T010 [US1] 编写后端文件上传 Service 单元测试 `apps/backend/tests/services/fileService.test.ts`
- [x] T011 [US1] 实现文件上传 Service 逻辑 `apps/backend/src/services/fileService.ts`
- [x] T012 [US1] 实现文件上传 Controller 逻辑 `apps/backend/src/controllers/fileController.ts`
- [x] T013 [US1] 将上传路由 `/upload` 注册到 `apps/backend/src/routes/fileRoutes.ts`
- [x] T014 [P] [US1] 编写前端 CSV 解析工具测试 `apps/frontend/tests/utils/csvParser.test.ts`
- [x] T015 [P] [US1] 实现前端 CSV 解析逻辑 (Papaparse) 在 `apps/frontend/src/utils/csvParser.ts`
- [x] T016 [P] [US1] 创建前端 API 服务用于文件上传在 `apps/frontend/src/api/file.ts`
- [x] T017 [P] [US1] 创建文件上传组件 `FileUpload.vue` 在 `apps/frontend/src/components/`
- [x] T018 [US1] 创建数据预览表格组件 `DataPreview.vue` 在 `apps/frontend/src/components/`
- [x] T019 [US1] 集成上传和预览组件到主视图 `apps/frontend/src/views/HomeView.vue`

## Phase 4: User Story 2 - Configure & Render Chart (P1)

**目标**: 用户可以选择列并生成图表。
**独立测试**: 选择 X/Y 轴后，Echarts 实例应渲染在页面上。

- [x] T020 [P] [US2] 编写图表数据转换工具测试 `apps/frontend/tests/utils/chartUtils.test.ts`
- [x] T021 [P] [US2] 实现数据转换逻辑 (CSV 到 Echarts 格式) 并包含非数值验证 `apps/frontend/src/utils/chartUtils.ts`
- [x] T022 [P] [US2] 创建图表配置组件 (轴选择器) `ChartConfig.vue` 在 `apps/frontend/src/components/`
- [x] T023 [P] [US2] 创建 Echarts 包装组件 `ChartDisplay.vue` 在 `apps/frontend/src/components/`
- [x] T024 [US2] 在 `HomeView.vue` 中集成配置和图表组件，实现响应式更新

## Phase 5: User Story 3 - Switch Chart Type (P2)

**目标**: 支持柱状图和折线图切换。
**独立测试**: 更改下拉菜单选项，图表类型应即时变更。

- [x] T025 [US3] 更新 `ChartConfig.vue` 添加图表类型选择器
- [x] T026 [US3] 更新 `ChartDisplay.vue` 支持动态切换 `series.type`
- [x] T027 [US3] 更新 `chartUtils.ts` 适配不同图表类型的数据格式要求

## Phase 6: User Story 4 - File Library (P2)

**目标**: 查看历史上传文件并重新加载。
**独立测试**: 访问文件库页面，应列出数据库中的所有文件记录。

- [x] T028 [US4] 编写后端文件列表 Service 单元测试 `apps/backend/tests/services/fileService.test.ts`
- [x] T029 [US4] 实现获取文件列表和内容 Service 逻辑 `apps/backend/src/services/fileService.ts`
- [x] T030 [US4] 实现获取文件列表和内容 Controller 逻辑 `apps/backend/src/controllers/fileController.ts`
- [x] T031 [US4] 注册 `/files` 和 `/files/:id/content` 路由到 `apps/backend/src/routes/fileRoutes.ts`
- [x] T032 [P] [US4] 更新前端 API 服务添加获取列表和内容的方法在 `apps/frontend/src/api/file.ts`
- [x] T033 [P] [US4] 创建文件列表组件 `FileList.vue` 在 `apps/frontend/src/components/`
- [x] T034 [US4] 实现点击文件加载数据到预览/图表的逻辑在 `apps/frontend/src/views/HomeView.vue`

## Phase 7: Polish & Cross-Cutting Concerns

**目标**: 错误处理和 UI 优化。

- [x] T035 添加全局错误处理 (如上传失败提示) 在 `apps/frontend/src/utils/errorHandler.ts`
- [x] T036 优化大文件上传时的加载状态显示
- [ ] T037 验证并清理后端临时文件 (可选)
