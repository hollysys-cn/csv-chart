# Implementation Plan: 图表Y轴大于100高亮

**Branch**: `001-highlight-yaxis-red` | **Date**: 2025-12-30 | **Spec**: [specs/001-highlight-yaxis-red/spec.md](specs/001-highlight-yaxis-red/spec.md)
**Input**: Feature specification from `/specs/001-highlight-yaxis-red/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

本功能旨在提升图表数据的可读性，通过修改 ECharts 配置，自动检测 Y 轴刻度值。当刻度值大于 100 时，将其标签颜色设置为红色（Element Plus Danger Color），从而直观地提示用户注意异常或高值数据。该功能仅涉及前端 `ChartDisplay.vue` 组件的 ECharts 配置更新。

## Technical Context

**Language/Version**: TypeScript ~5.9.3, Vue 3.5.24
**Primary Dependencies**: ECharts ^6.0.0, Element Plus ^2.13.0
**Storage**: N/A (纯前端展示逻辑)
**Testing**: Vitest (单元测试), 手动验证 (UI效果)
**Target Platform**: Modern Web Browsers
**Project Type**: Web Application (Frontend in Monorepo)
**Performance Goals**: 渲染无明显延迟，高亮逻辑不影响图表交互流畅度。
**Constraints**: 必须使用 ECharts 原生 `axisLabel.color` 回调函数；颜色必须匹配 Element Plus `danger` 语义色。
**Scale/Scope**: 仅影响 `ChartDisplay.vue` 组件，适用于所有使用该组件的图表。

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **前端采用 Vue 3 + TypeScript**: 使用 `<script setup lang="ts">`。
- [x] **后端采用 Node.js + TypeScript**: 本次不涉及后端。
- [x] **测试驱动开发（TDD）**: 需编写针对 ECharts 配置生成的单元测试。
- [x] **代码分层与接口规范**: 逻辑封装在组件内部或工具函数中。
- [x] **版本管理与可观测性**: 遵循语义化版本。

## Project Structure

### Documentation (this feature)

```text
specs/001-highlight-yaxis-red/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (N/A for this feature, but file will exist)
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
apps/frontend/
├── src/
│   ├── components/
│   │   └── ChartDisplay.vue  # 主要修改文件
│   └── utils/
│       └── chartUtils.ts     # 可能涉及配置生成逻辑提取
└── tests/
    └── components/           # 新增组件测试
```

**Structure Decision**: 修改现有的 `ChartDisplay.vue` 组件，直接在 ECharts `option` 配置中实现高亮逻辑。

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | | |
