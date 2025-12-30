export interface FileMetadata {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

export interface ChartConfig {
  xAxisColumn: string;
  yAxisColumn: string;
  chartType: 'bar' | 'line';
}
