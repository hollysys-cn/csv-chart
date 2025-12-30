<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';

// biome-ignore lint/correctness/noUnusedVariables: used in template
const counter = useCounterStore();
</script>

<template>
  <div class="app-container">
    <h1>Hello Vue 3 + Element Plus</h1>
    <el-button type="primary" @click="counter.increment">
      Count is: {{ counter.count }}
    </el-button>
  </div>
</template>

<style scoped>
.app-container {
  text-align: center;
  margin-top: 60px;
}
</style>
