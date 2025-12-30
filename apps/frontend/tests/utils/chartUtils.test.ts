import { describe, it, expect } from 'vitest';
import { transformDataForChart, isNumericColumn } from '../../src/utils/chartUtils';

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
});
