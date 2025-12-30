# 研究：高亮显示高数值

**功能**: 高亮显示高数值
**状态**: 完成

## 决策：数据数组转换

我们将在将 `seriesData` 数组传递给 ECharts 之前对其进行转换。我们将传递一个对象（或数字）数组，其中值 > 100 的项是带有 `itemStyle` 的对象，而不是简单的数字数组。

### 理由

1.  **精确性**：允许针对特定数据点（标记）而不影响连接它们的线段。`visualMap` 有时会影响线段，或者需要复杂的配置才能仅影响符号。
2.  **简单性**：逻辑直观：`if (value > 100) return { value, itemStyle: { color: 'red' } } else return value`。
3.  **性能**：对于此应用中的典型数据集大小（CSV 可视化），此转换的成本可以忽略不计。

### 考虑的替代方案

1.  **`visualMap` (分段)**:
    *   *优点*: ECharts 内置的基于范围的着色功能。
    *   *缺点*: 通常会给点之间的线段着色。将其配置为*仅*给符号着色而保持线条统一需要特定的设置（如 `visualMap.dimension` 针对值但仅应用于 `itemStyle`，这可能很棘手）。
2.  **`series.itemStyle.color` 回调**:
    *   *优点*: 动态。
    *   *缺点*: 在某些 ECharts 版本或渲染器中，这可能适用于整个系列或线段，具体取决于解释方式。数据级 itemStyle 是为单个点设置样式的最明确方式。

## 实现细节

- **输入**: `seriesData: number[]`
- **转换**:
  ```typescript
  const transformedData = props.seriesData.map(value => {
    if (value > 100) {
      return {
        value,
        itemStyle: { color: 'red' }
      };
    }
    return value;
  });
  ```
- **ECharts 选项**:
  ```typescript
  series: [{
    type: props.chartType,
    data: transformedData,
    // ... 其他设置
  }]
  ```
