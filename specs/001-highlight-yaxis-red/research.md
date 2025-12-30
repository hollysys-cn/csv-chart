# Research: ECharts Axis Label Color & Element Plus Integration

**Feature**: Highlight Y-Axis Labels > 100
**Date**: 2025-12-30

## 1. ECharts `axisLabel.color` Callback

### Findings
*   **Documentation**: The `axisLabel.color` option in ECharts supports a callback function.
*   **Signature**: `(value: string | number, index: number) => string`
    *   `value`: The text content of the label (for category axis) or the value (for value axis). For a `value` type y-axis, this will be the number.
    *   `index`: The index of the label.
*   **Applicability**: It works for `type: 'value'` axes.
*   **Return Value**: Must return a valid color string (Hex, RGB, RGBA, or color name).

### Code Snippet Example
```typescript
yAxis: {
  type: 'value',
  axisLabel: {
    color: (value: number, index: number) => {
      return value > 100 ? '#F56C6C' : '#333';
    }
  }
}
```

## 2. Element Plus Danger Color

### Findings
*   **Standard Hex Code**: `#F56C6C` (Default Element Plus Danger Color).
*   **CSS Variable**: `--el-color-danger`.
*   **Importing in TypeScript**: Element Plus does not export these color constants as simple JS variables from the main package. They are defined in the CSS/SCSS.

### ECharts & CSS Variables
*   **Canvas Renderer (Default)**: Does **not** support CSS variables (e.g., `color: 'var(--el-color-danger)'`) directly because the Canvas API's `fillStyle` does not resolve them.
*   **SVG Renderer**: Supports CSS variables, but switching renderers might have other side effects.
*   **Resolution**: To use CSS variables with the Canvas renderer, the value must be resolved using `getComputedStyle(document.documentElement).getPropertyValue('--el-color-danger')` at runtime.

### Recommendation
**Decision**: Use the Hex code `#F56C6C`.

**Rationale**:
1.  **Simplicity**: Avoids the complexity of runtime CSS variable resolution or forcing the SVG renderer.
2.  **Reliability**: Works immediately without waiting for DOM/CSS to load.
3.  **Consistency**: `#F56C6C` is the standard default. Unless the project has a custom theme system already set up that overrides this, hardcoding the standard hex is the safest path for this specific feature.

**Alternatives Considered**:
*   *Runtime Resolution*: `getComputedStyle(...)`. Rejected because it adds unnecessary complexity for a likely static value.
*   *SVG Renderer*: Rejected to avoid changing the global chart rendering behavior for a minor color change.

## Summary of Implementation Plan
Update `ChartDisplay.vue` to include the `axisLabel.color` callback in the `yAxis` configuration, using `#F56C6C` for values > 100.
