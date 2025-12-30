
<!--
Sync Impact Report
------------------
版本变更：模板 → 1.0.0
新增原则：
	- 前端采用 Vue 3 + TypeScript
	- 后端采用 Node.js + TypeScript
	- 测试驱动开发（TDD）
	- 代码分层与接口规范
	- 版本管理与可观测性
新增 section：技术栈约束、开发流程
模板同步检查：
	- plan-template.md ✅
	- spec-template.md ✅
	- tasks-template.md ✅
后续 TODO：如需补充 RATIFICATION_DATE，请补全
-- END REPORT --

# CSV Chart 项目宪章

## 核心原则

- 所有内容均为强制性要求，违背即为不合规。

### 一、前端采用 Vue 3 + TypeScript
- 前端开发必须使用 Vue 3（Composition API）与 TypeScript。
- 组件风格统一，禁止使用 Options API。
- UI 框架优先选用 Element Plus。
- 代码、注释、界面均使用简体中文。
- 代码需通过 ESLint/Prettier 检查。
- 理由：保障一致性、可维护性与现代开发体验。

### 二、后端采用 Node.js + TypeScript
- 后端开发必须基于 Node.js（版本 ≥ 18）与 TypeScript。
- 框架推荐 Express/Koa，需模块化设计。
- 严禁使用 any 类型，接口需有明确类型定义。
- 理由：提升类型安全、易于维护与扩展。

### 三、测试驱动开发（TDD）
- 所有新功能、修复必须先编写测试用例。
- 单元测试与集成测试覆盖率需达 80% 以上。
- 测试未通过禁止合并主分支。
- 理由：保障质量、降低回归风险。

### 四、代码分层与接口规范
- 前后端均需严格分层（如 Service、Controller、View）。
- 所有接口需有类型定义与注释，禁止隐式 any。
- API 设计需遵循 RESTful 或 GraphQL 规范。
- 理由：提升可读性、可扩展性与团队协作效率。

### 五、版本管理与可观测性
- 采用语义化版本（MAJOR.MINOR.PATCH）。
- 重大变更需升级 MAJOR，兼容性增强升 MINOR，修复升 PATCH。
- 需实现结构化日志与错误追踪。
- 理由：便于追溯、回滚与持续交付。

## 技术栈约束

- 前端：Vue 3、TypeScript、Element Plus、Echarts、Axios、Vite
- 后端：Node.js、TypeScript、Express/Koa、Prisma、SQLite/PostgreSQL
- 工具链：Biome (或 ESLint/Prettier)、Vitest、pnpm
- 依赖需优先选用 MIT/Apache 协议，国内镜像源优先
- 代码、文档、界面均使用简体中文

## 开发流程与质量门槛

- 所有需求需先有规范的 spec.md 与 plan.md
- 代码提交前必须通过自动化测试与格式检查
- 代码评审需至少一人通过，重点关注类型、分层、测试
- 重大变更需更新宪章与相关模板
- 任务拆分需按用户故事独立可测

## 治理规则

- 本宪章高于一切开发惯例，修订需文档化并全员知晓
- 修订流程：提出 → 评审 → 通过 → 版本升级 → 通知
- 所有 PR/评审需验证合规性，复杂性需有充分理由
- 版本号按语义化递增，修订需记录修订日期
- 合规性检查点见 plan-template.md、spec-template.md、tasks-template.md
- 如有运行时开发指引，需同步更新

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): 首次具体化 | **Last Amended**: 2025-12-30
