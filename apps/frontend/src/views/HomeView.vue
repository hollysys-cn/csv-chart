<template>
  <div class="home">
    <h1>CSV 可视化</h1>
    
    <div class="upload-section">
      <FileUpload @file-selected="handleFileSelected" />
    </div>

    <FileList ref="fileListRef" @select-file="handleFileLoad" />
    
    <div v-if="loading" class="loading">
      <el-progress v-if="uploadProgress > 0" :percentage="uploadProgress" />
      <el-skeleton v-else :rows="5" animated />
    </div>

    <div v-if="parsedData.length > 0" class="content-section">
      <el-tabs v-model="activeTab">
        <el-tab-pane label="数据预览" name="preview">
          <DataPreview :data="parsedData" :headers="headers" />
        </el-tab-pane>
        <el-tab-pane label="图表可视化" name="chart">
          <ChartConfig 
            :columns="headers" 
            :data="parsedData" 
            @config-changed="handleConfigChanged" 
          />
          
          <div v-if="chartData" class="chart-wrapper">
            <ChartDisplay 
              :x-axis-data="chartData.xAxisData"
              :series-data="chartData.seriesData"
              :chart-type="currentConfig.chartType"
              :x-axis-label="currentConfig.xAxisColumn"
              :y-axis-label="currentConfig.yAxisColumn"
            />
          </div>
          <div v-else class="empty-chart">
            <el-empty description="请配置 X 轴和 Y 轴以生成图表" />
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import FileUpload from '../components/FileUpload.vue';
import FileList from '../components/FileList.vue';
import DataPreview from '../components/DataPreview.vue';
import ChartConfig from '../components/ChartConfig.vue';
import ChartDisplay from '../components/ChartDisplay.vue';
import { parseCSV } from '../utils/csvParser';
import { transformDataForChart } from '../utils/chartUtils';
import { uploadFile, getFileContent, type FileMetadata } from '../api/file';
import { handleError } from '../utils/errorHandler';

const parsedData = ref<any[]>([]);
const headers = ref<string[]>([]);
const loading = ref(false);
const uploadProgress = ref(0);
const activeTab = ref('preview');
const fileListRef = ref<InstanceType<typeof FileList> | null>(null);

const currentConfig = reactive({
  xAxisColumn: '',
  yAxisColumn: '',
  chartType: 'bar' as 'bar' | 'line',
});

const chartData = ref<{ xAxisData: any[]; seriesData: number[] } | null>(null);

const handleFileSelected = async (file: File) => {
  loading.value = true;
  uploadProgress.value = 0;
  parsedData.value = [];
  headers.value = [];
  chartData.value = null;
  activeTab.value = 'preview';

  try {
    const result = await parseCSV(file);
    if (result.meta.fields) {
      headers.value = result.meta.fields;
      parsedData.value = result.data;
    }

    await uploadFile(file, (progress) => {
      uploadProgress.value = progress;
    });
    ElMessage.success('文件上传成功');
    fileListRef.value?.refresh();
  } catch (error) {
    handleError(error, '处理文件时出错');
  } finally {
    loading.value = false;
    uploadProgress.value = 0;
  }
};

const handleFileLoad = async (fileMeta: FileMetadata) => {
  loading.value = true;
  parsedData.value = [];
  headers.value = [];
  chartData.value = null;
  activeTab.value = 'preview';

  try {
    const content = await getFileContent(fileMeta.id);
    const file = new File([content], fileMeta.originalName, { type: fileMeta.mimeType });
    
    const result = await parseCSV(file);
    if (result.meta.fields) {
      headers.value = result.meta.fields;
      parsedData.value = result.data;
    }
    ElMessage.success('文件加载成功');
  } catch (error) {
    handleError(error, '加载文件失败');
  } finally {
    loading.value = false;
  }
};

const handleConfigChanged = (config: any) => {
  currentConfig.xAxisColumn = config.xAxisColumn;
  currentConfig.yAxisColumn = config.yAxisColumn;
  currentConfig.chartType = config.chartType;

  const transformed = transformDataForChart(
    parsedData.value,
    config.xAxisColumn,
    config.yAxisColumn
  );
  
  chartData.value = transformed;
};
</script>

<style scoped>
.home {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.content-section {
  margin-top: 40px;
}

.loading {
  margin-top: 20px;
}

.chart-wrapper {
  margin-top: 20px;
}

.empty-chart {
  margin-top: 40px;
}
</style>
