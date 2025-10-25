<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>仲裁中心</strong>
        <el-select v-model="status" placeholder="筛选状态" clearable @change="load">
          <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="orderId" label="订单ID" width="200" />
      <el-table-column prop="type" label="类型" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column prop="description" label="问题描述" />
      <el-table-column label="操作" width="240">
        <template #default="{ row }">
          <el-button size="small" type="success" @click="decide(row, 'RESOLVED')">判定完成</el-button>
          <el-button size="small" type="danger" @click="decide(row, 'REJECTED')">驳回</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchDisputes, decideDispute } from '../../services/orders';

const statuses = ['OPEN', 'PROCESSING', 'RESOLVED', 'REJECTED'];
const status = ref('');
const rows = ref([]);
const loading = ref(false);

const load = async () => {
  loading.value = true;
  try {
    rows.value = await fetchDisputes(status.value || undefined);
  } finally {
    loading.value = false;
  }
};

const decide = async (row, s) => {
  await decideDispute({ disputeId: row.id, status: s, resolution: s === 'RESOLVED' ? '已退款/仲裁完成' : '缺乏证据' });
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
