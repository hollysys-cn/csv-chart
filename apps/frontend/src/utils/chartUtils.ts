export const isNumericColumn = (data: any[], column: string): boolean => {
  if (!data || data.length === 0) return false;

  // Check first few rows (e.g. 10) to guess type
  const sampleSize = Math.min(data.length, 10);
  for (let i = 0; i < sampleSize; i++) {
    const val = data[i][column];
    if (val === null || val === undefined || val === '') continue;
    if (isNaN(Number(val))) return false;
  }
  return true;
};

export const transformDataForChart = (data: any[], xAxis: string, yAxis: string) => {
  const xAxisData = data.map((item) => item[xAxis]);
  const seriesData = data.map((item) => {
    const val = Number(item[yAxis]);
    return isNaN(val) ? 0 : val;
  });

  return {
    xAxisData,
    seriesData,
  };
};

export const getChartOption = (
  xAxisData: any[],
  seriesData: number[],
  chartType: 'bar' | 'line',
  xAxisLabel: string,
  yAxisLabel: string
) => {
  return {
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      name: xAxisLabel,
      nameLocation: 'middle',
      nameGap: 30,
    },
    yAxis: {
      type: 'value',
      name: yAxisLabel,
      axisLabel: {
        color: (value: number) => {
          return value > 100 ? '#F56C6C' : '#333';
        },
      },
    },
    series: [
      {
        data: seriesData,
        type: chartType,
      },
    ],
  };
};
