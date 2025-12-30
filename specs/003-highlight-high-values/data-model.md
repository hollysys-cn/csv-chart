# 数据模型：高亮显示高数值

**功能**: 高亮显示高数值
**状态**: 稳定

## 概述

此功能不引入新的持久化数据实体。它对用于图表可视化的现有 `seriesData` 数组进行操作。

## 数据结构

### 转换后的系列数据（仅前端）

`seriesData` 属性（数字数组）被转换为兼容 ECharts 的数据数组。

```typescript
type EChartsData = number | {
  value: number;
  itemStyle: {
    color: string;
  };
};

// 示例
const data: EChartsData[] = [
  90,
  { value: 120, itemStyle: { color: 'red' } },
  85
];
```
