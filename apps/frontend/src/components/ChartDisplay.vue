<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from 'vue';
import * as echarts from 'echarts';
import { transformSeriesDataWithHighlight } from '../utils/chartUtils';

const props = defineProps<{
  xAxisData: any[];
  seriesData: number[];
  chartType: 'bar' | 'line';
  xAxisLabel: string;
  yAxisLabel: string;
}>();

const chartRef = ref<HTMLElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

const initChart = () => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value);
    updateChart();
  }
};

const updateChart = () => {
  if (!chartInstance) return;

  const option = {
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: props.xAxisData,
      name: props.xAxisLabel,
      nameLocation: 'middle',
      nameGap: 30,
    },
    yAxis: {
      type: 'value',
      name: props.yAxisLabel,
    },
    series: [
      {
        data: transformSeriesDataWithHighlight(props.seriesData),
        type: props.chartType,
      },
    ],
  };

  chartInstance.setOption(option);
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  window.removeEventListener('resize', handleResize);
});

const handleResize = () => {
  chartInstance?.resize();
};

watch(() => [props.xAxisData, props.seriesData, props.chartType], () => {
  updateChart();
});
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 500px;
}
</style>
