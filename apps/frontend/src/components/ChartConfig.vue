<template>
  <div class="chart-config">
    <el-form :inline="true">
      <el-form-item label="X 轴">
        <el-select v-model="config.xAxisColumn" placeholder="选择列" @change="emitChange">
          <el-option v-for="col in columns" :key="col" :label="col" :value="col" />
        </el-select>
      </el-form-item>
      
      <el-form-item label="Y 轴">
        <el-select v-model="config.yAxisColumn" placeholder="选择数值列" @change="emitChange">
          <el-option 
            v-for="col in numericColumns" 
            :key="col" 
            :label="col" 
            :value="col" 
          />
        </el-select>
      </el-form-item>

      <el-form-item label="图表类型">
        <el-select v-model="config.chartType" placeholder="选择类型" @change="emitChange">
          <el-option label="柱状图" value="bar" />
          <el-option label="折线图" value="line" />
        </el-select>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, watch } from 'vue';
import { isNumericColumn } from '../utils/chartUtils';

interface ChartConfigLocal {
  xAxisColumn: string;
  yAxisColumn: string;
  chartType: 'bar' | 'line';
}

const props = defineProps<{
  columns: string[];
  data: any[];
}>();

const emit = defineEmits<{
  (e: 'config-changed', config: ChartConfigLocal): void;
}>();

const config = reactive<ChartConfigLocal>({
  xAxisColumn: '',
  yAxisColumn: '',
  chartType: 'bar',
});

const numericColumns = computed(() => {
  return props.columns.filter(col => isNumericColumn(props.data, col));
});

const emitChange = () => {
  if (config.xAxisColumn && config.yAxisColumn) {
    emit('config-changed', { ...config });
  }
};

// Reset config when columns change
watch(() => props.columns, () => {
  config.xAxisColumn = '';
  config.yAxisColumn = '';
});
</script>

<style scoped>
.chart-config {
  margin: 20px 0;
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 4px;
}
</style>
