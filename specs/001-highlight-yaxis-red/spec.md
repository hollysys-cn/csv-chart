
# Feature Specification: 图表Y轴大于100高亮

**Feature Branch**: `001-highlight-yaxis-red`
**Created**: 2025-12-30
**Status**: Draft
**Input**: User description: "将图表中，Y轴数值大于100的红色醒目显示。"


## User Scenarios & Testing *(mandatory)*

### User Story 1 - Y轴高亮显示 (Priority: P1)

作为一名普通用户，当我查看图表时，Y轴上数值大于100的部分会以红色醒目显示，帮助我快速识别超出阈值的数据。

**Why this priority**: 该功能直接提升了数据可视化的可读性和异常识别效率，是最核心的用户价值。

**Independent Test**: 只需上传或展示包含Y轴大于100的数据，观察Y轴高亮效果是否正确。

**Acceptance Scenarios**:

1. **Given** 图表Y轴包含大于100的数值，**When** 图表渲染，**Then** Y轴大于100的刻度标签以红色醒目显示。
2. **Given** 图表Y轴所有数值均小于等于100，**When** 图表渲染，**Then** Y轴无红色高亮。

---

## Functional Requirements *(mandatory)*

1. 图表组件应支持根据Y轴数值动态判断，自动将大于100的**Y轴刻度标签 (Axis Labels)**以红色高亮显示。
2. 高亮样式需明显区别于普通Y轴颜色，确保用户一眼可辨。**颜色必须使用 Element Plus 的 Danger Color (如 `var(--el-color-danger)` 或 `#F56C6C`) 以保持一致性。**
3. 高亮逻辑应适用于所有支持Y轴的图表类型（如折线图、柱状图等）。
4. 若Y轴最大值≤100，则不显示高亮。
5. 高亮仅影响Y轴视觉表现，不影响数据本身。
6. **阈值配置**: 高亮阈值固定为 **100** (Hardcoded)，无需提供用户配置界面。
7. **实现方式**: 必须使用 ECharts 原生 `axisLabel.color` 回调函数实现，以确保性能和兼容性。
8. **图例 (Legend)**: 高亮功能不应影响图例显示，无需添加额外说明项。

## Clarifications

### Session 2025-12-30
- Q: How should the Y-axis highlight be visualized? → A: **Axis Labels Only**: Only the numeric text on the Y-axis greater than 100 turns red.
- Q: How should the threshold (100) be configured? → A: **Hardcoded (Fixed)**: The threshold (100) is defined as a constant in the code.
- Q: What specific red color should be used? → A: **Element Plus Danger Color**: Use the theme's danger color (typically `#F56C6C`).
- Q: How should this be implemented in ECharts? → A: **ECharts `axisLabel.color` Callback**: Use the native `yAxis.axisLabel.color` function.
- Q: Should a legend entry be added for the highlight? → A: **No**: Do not add any legend entry for the highlighting.

## Success Criteria *(mandatory)*

- 95%以上用户可在3秒内识别Y轴大于100的高亮区域。
- Y轴大于100的部分始终以红色高亮显示，且与普通区域有明显区分。
- 不存在误高亮或漏高亮的情况。
- 功能上线后，用户关于Y轴异常识别的相关反馈减少。

## Key Entities (if data involved)

- 图表组件
- Y轴刻度
- 高亮阈值（100）
- 高亮样式（红色）

## Assumptions

- 图表使用的可视化库支持自定义Y轴样式。
- 用户主要关注Y轴大于100的异常数据。
- 红色为高亮的唯一颜色，无需用户自定义。
