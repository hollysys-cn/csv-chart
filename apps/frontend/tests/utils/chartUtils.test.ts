import { describe, it, expect } from 'vitest';
import { transformDataForChart, isNumericColumn, transformSeriesDataWithHighlight } from '../../src/utils/chartUtils';

describe('chartUtils', () => {
  const data = [
    { name: 'A', value: '10', category: 'X' },
    { name: 'B', value: '20', category: 'Y' },
    { name: 'C', value: '30', category: 'Z' },
  ];

  const mixedData = [
    { name: 'A', value: '10' },
    { name: 'B', value: 'invalid' },
  ];

  describe('isNumericColumn', () => {
    it('should return true for numeric column', () => {
      expect(isNumericColumn(data, 'value')).toBe(true);
    });

    it('should return false for non-numeric column', () => {
      expect(isNumericColumn(data, 'name')).toBe(false);
    });

    it('should return false if column has mixed/invalid numbers', () => {
      expect(isNumericColumn(mixedData, 'value')).toBe(false);
    });
  });

  describe('transformDataForChart', () => {
    it('should transform data correctly', () => {
      const result = transformDataForChart(data, 'name', 'value');
      expect(result.xAxisData).toEqual(['A', 'B', 'C']);
      expect(result.seriesData).toEqual([10, 20, 30]);
    });
  });

  describe('transformSeriesDataWithHighlight', () => {
    it('should return number for values <= 100', () => {
      const input = [50, 100, 0, -10];
      const result = transformSeriesDataWithHighlight(input);
      expect(result).toEqual([50, 100, 0, -10]);
    });

    it('should return object with red itemStyle for values > 100', () => {
      const input = [101, 150, 200];
      const result = transformSeriesDataWithHighlight(input);
      expect(result).toEqual([
        { value: 101, itemStyle: { color: 'red' } },
        { value: 150, itemStyle: { color: 'red' } },
        { value: 200, itemStyle: { color: 'red' } },
      ]);
    });

    it('should handle mixed values correctly', () => {
      const input = [50, 150, 100, 101];
      const result = transformSeriesDataWithHighlight(input);
      expect(result).toEqual([
        50,
        { value: 150, itemStyle: { color: 'red' } },
        100,
        { value: 101, itemStyle: { color: 'red' } },
      ]);
    });

    it('should handle empty array', () => {
      const input: number[] = [];
      const result = transformSeriesDataWithHighlight(input);
      expect(result).toEqual([]);
    });
  });
});

