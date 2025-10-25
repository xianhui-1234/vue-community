<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>举报处理</strong>
        <el-select v-model="status" placeholder="筛选" clearable @change="load">
          <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="targetType" label="类型" width="120" />
      <el-table-column prop="referenceId" label="对象ID" width="200" />
      <el-table-column prop="reason" label="原因" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="240">
        <template #default="{ row }">
          <el-button size="small" type="success" @click="handle(row, 'RESOLVED')">已处理</el-button>
          <el-button size="small" type="warning" @click="handle(row, 'REVIEWING')">跟进中</el-button>
          <el-button size="small" type="danger" @click="handle(row, 'DISMISSED')">驳回</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchReports, decideReport } from '../../services/content';

const statuses = ['PENDING', 'REVIEWING', 'RESOLVED', 'DISMISSED'];
const status = ref('');
const rows = ref([]);
const loading = ref(false);

const load = async () => {
  loading.value = true;
  try {
    rows.value = await fetchReports(status.value || undefined);
  } finally {
    loading.value = false;
  }
};

const handle = async (row, s) => {
  await decideReport({ reportId: row.id, status: s, resolution: s === 'RESOLVED' ? '已下架内容' : '记录备注' });
  await load();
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
