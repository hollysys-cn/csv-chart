<template>
  <div class="data-preview">
    <el-table :data="previewData" style="width: 100%" height="400">
      <el-table-column
        v-for="header in headers"
        :key="header"
        :prop="header"
        :label="header"
        min-width="120"
      />
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  data: any[];
  headers: string[];
}>();

const previewData = computed(() => {
  return props.data.slice(0, 100); // Show only first 100 rows for preview
});
</script>

<style scoped>
.data-preview {
  margin-top: 20px;
  border: 1px solid #ebeef5;
}
</style>
