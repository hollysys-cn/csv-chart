<template>
  <div class="upload-container">
    <el-upload
      class="upload-demo"
      drag
      action="#"
      :auto-upload="false"
      :on-change="handleFileChange"
      :limit="1"
      :show-file-list="false"
      accept=".csv"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">
        将 CSV 文件拖到此处，或<em>点击上传</em>
      </div>
      <template #tip>
        <div class="el-upload__tip">
          只能上传 CSV 文件，且不超过 5MB
        </div>
      </template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { UploadFilled } from '@element-plus/icons-vue';
import type { UploadFile } from 'element-plus';

const emit = defineEmits<{
  (e: 'file-selected', file: File): void;
}>();

const handleFileChange = (uploadFile: UploadFile) => {
  if (uploadFile.raw) {
    emit('file-selected', uploadFile.raw);
  }
};
</script>

<style scoped>
.upload-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}
</style>
