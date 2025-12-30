import { describe, it, expect } from 'vitest';
import { getChartOption } from '../../src/utils/chartUtils';

describe('chartUtils', () => {
  describe('getChartOption', () => {
    it('should return an option object with yAxis.axisLabel.color callback', () => {
      const option = getChartOption([], [], 'bar', 'X', 'Y');
      expect(option.yAxis).toBeDefined();
      expect(option.yAxis.axisLabel).toBeDefined();
      expect(typeof option.yAxis.axisLabel.color).toBe('function');
    });

    it('should return danger color #F56C6C for values > 100', () => {
      const option = getChartOption([], [], 'bar', 'X', 'Y');
      const colorCallback = option.yAxis.axisLabel.color as (value: number) => string;
      
      expect(colorCallback(101)).toBe('#F56C6C');
      expect(colorCallback(150)).toBe('#F56C6C');
      expect(colorCallback(100.1)).toBe('#F56C6C');
    });

    it('should return default color #333 for values <= 100', () => {
      const option = getChartOption([], [], 'bar', 'X', 'Y');
      const colorCallback = option.yAxis.axisLabel.color as (value: number) => string;
      
      expect(colorCallback(100)).toBe('#333');
      expect(colorCallback(99)).toBe('#333');
      expect(colorCallback(0)).toBe('#333');
      expect(colorCallback(-10)).toBe('#333');
    });
  });
});
