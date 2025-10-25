<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>内容审核队列</strong>
        <el-select v-model="status" placeholder="筛选" clearable @change="load">
          <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="targetId" label="对象ID" width="200" />
      <el-table-column prop="targetType" label="类型" width="120" />
      <el-table-column prop="reason" label="原因" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="260">
        <template #default="{ row }">
          <el-button size="small" type="success" @click="decide(row, 'APPROVED')">通过</el-button>
          <el-button size="small" type="danger" @click="decide(row, 'REJECTED')">拒绝</el-button>
          <el-button size="small" @click="decide(row, 'HIDDEN')">屏蔽</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchModerationTasks, decideModeration } from '../../services/content';

const statuses = ['PENDING', 'APPROVED', 'REJECTED', 'HIDDEN'];
const status = ref('');
const rows = ref([]);
const loading = ref(false);

const load = async () => {
  loading.value = true;
  try {
    rows.value = await fetchModerationTasks(status.value || undefined);
  } finally {
    loading.value = false;
  }
};

const decide = async (row, s) => {
  await decideModeration({ taskId: row.id, status: s, decisionNote: s === 'HIDDEN' ? '站方屏蔽' : '人工审核结论' });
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
