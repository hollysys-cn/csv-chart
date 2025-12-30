<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getFiles, type FileMetadata } from '../api/file';
import { ElMessage } from 'element-plus';

const files = ref<FileMetadata[]>([]);
const loading = ref(false);

const emit = defineEmits<{
  (e: 'select-file', file: FileMetadata): void;
}>();

const fetchFiles = async () => {
  loading.value = true;
  try {
    files.value = await getFiles();
  } catch (error) {
    console.error('Failed to fetch files:', error);
    ElMessage.error('Failed to load file list');
  } finally {
    loading.value = false;
  }
};

const handleSelect = (file: FileMetadata) => {
  emit('select-file', file);
};

onMounted(() => {
  fetchFiles();
});

defineExpose({
  refresh: fetchFiles
});
</script>

<template>
  <div class="file-list">
    <div class="header">
      <h3>File Library</h3>
      <el-button size="small" @click="fetchFiles" :loading="loading">Refresh</el-button>
    </div>
    
    <el-table :data="files" style="width: 100%" v-loading="loading" empty-text="No files uploaded yet">
      <el-table-column prop="originalName" label="Name" />
      <el-table-column prop="createdAt" label="Date" width="180">
        <template #default="scope">
          {{ new Date(scope.row.createdAt).toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column label="Action" width="100">
        <template #default="scope">
          <el-button type="primary" link @click="handleSelect(scope.row)">Load</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<style scoped>
.file-list {
  margin-top: 20px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  padding: 16px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
</style>
