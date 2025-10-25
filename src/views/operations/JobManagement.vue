<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>任务池监管</strong>
        <el-input v-model="city" placeholder="按城市过滤" clearable style="width: 200px" @change="load" />
      </div>
    </template>
    <el-table :data="jobs" :loading="loading">
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="city" label="城市" width="100" />
      <el-table-column prop="price" label="价格" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="240">
        <template #default="{ row }">
          <el-select v-model="row._pendingStatus" placeholder="更新状态" @change="(val) => update(row, val)" style="width: 150px">
            <el-option v-for="item in statusOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </template>
      </el-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchJobs, updateJobStatus } from '../../services/orders';

const jobs = ref([]);
const loading = ref(false);
const city = ref('');
const statusOptions = ['OPEN', 'RESERVED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

const load = async () => {
  loading.value = true;
  try {
    jobs.value = await fetchJobs(city.value);
  } finally {
    loading.value = false;
  }
};

const update = async (row, status) => {
  await updateJobStatus(row.id, status);
  row.status = status;
};

load();
</script>

<style scoped>
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
