import { describe, it, expect } from 'vitest';
import { parseCSV } from '../../src/utils/csvParser';

describe('csvParser', () => {
  it('should parse valid CSV file', async () => {
    const csvContent = 'name,age\nAlice,30\nBob,25';
    const file = new File([csvContent], 'test.csv', { type: 'text/csv' });
    
    const result = await parseCSV(file);
    
    expect(result.meta.fields).toEqual(['name', 'age']);
    expect(result.data).toHaveLength(2);
    expect(result.data[0]).toEqual({ name: 'Alice', age: '30' });
  });
});
