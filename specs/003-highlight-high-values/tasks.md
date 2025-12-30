# 任务：高亮显示高数值

**功能分支**: `003-highlight-high-values`
**规格**: [spec.md](spec.md)

## 阶段 1：设置

- [x] T001 初始化功能分支并验证环境

## 阶段 2：基础

*此功能不需要基础任务。*

## 阶段 3：用户故事 1 - 识别高数值 (P1)

**目标**: 将 > 100 的数据点高亮显示为红色。
**独立测试**: 转换逻辑的单元测试；图表的视觉验证。

### 测试
- [x] T002 [US1] 在 `apps/frontend/tests/utils/chartUtils.test.ts` 中为 `transformSeriesDataWithHighlight` 添加单元测试

### 实现
- [x] T003 [US1] 在 `apps/frontend/src/utils/chartUtils.ts` 中实现 `transformSeriesDataWithHighlight` 函数
- [x] T004 [US1] 更新 `apps/frontend/src/components/ChartDisplay.vue` 以使用转换逻辑

## 阶段 4：打磨

- [x] T005 验证大数据集下的图表渲染和性能
- [x] T006 确保调整大小和其他图表交互保持功能正常

## 依赖

- US1 是独立的。

## 实现策略

1.  **TDD**: 首先编写数据转换的测试。
2.  **工具**: 实现纯函数以通过测试。
3.  **组件**: 在 Vue 组件中进行连接。
